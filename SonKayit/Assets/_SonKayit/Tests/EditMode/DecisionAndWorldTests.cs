using System;
using System.Collections.Generic;
using System.Linq;
using Newtonsoft.Json;
using NUnit.Framework;
using SonKayit.Core;

namespace SonKayit.Tests
{
    public class DecisionAndWorldTests
    {
        [Test]
        public void EveryActionInputExists()
        {
            var w = new TestWorld();
            foreach (NpcMind m in w.World.Minds)
                foreach (Consideration c in w.World.Actions.SelectMany(a => a.Considerations))
                    Assert.That(m.Read(c.Input), Is.InRange(0f, 1f), c.Input);
        }

        [Test]
        public void CharactersLiveADayWithoutThePlayer()
        {
            var w = new TestWorld();
            var places = w.World.Minds.ToDictionary(m => m.Id, _ => new HashSet<string>());
            var actions = w.World.Minds.ToDictionary(m => m.Id, _ => new HashSet<string>());
            for (int i = 0; i < 24 * 12; i++)
            {
                w.World.Advance(5);
                foreach (NpcMind m in w.World.Minds)
                {
                    places[m.Id].Add(m.Place);
                    if (m.Intent != null) actions[m.Id].Add(m.Intent.ActionId);
                }
            }
            foreach (string id in new[] { "hasan", "elif", "tarik", "nermin", "kerem" })
            {
                Assert.GreaterOrEqual(places[id].Count, 2, id + " hiç yerinden kıpırdamadı");
                Assert.GreaterOrEqual(actions[id].Count, 3, id + " tek bir iş yaptı");
                Assert.Contains("uyu", actions[id].ToList(), id + " hiç uyumadı");
            }
            Assert.Contains("bakim_penceresi", actions["yanki"].ToList(), "YANKI'nin uykusu ipucu olduğu için görünmeli");
        }

        [Test]
        public void SimulationIsDeterministic()
        {
            string Run(ulong seed)
            {
                var w = new TestWorld(seed);
                var log = new List<string>();
                w.World.Log += log.Add;
                w.World.Advance(600);
                return string.Join("\n", log);
            }
            Assert.AreEqual(Run(11), Run(11));
            Assert.AreNotEqual(Run(11), Run(12));
        }

        [Test]
        public void NewsAboutThePlayerTravelsOnItsOwn()
        {
            var w = new TestWorld();
            w.World.Raise(w.Event(EventKind.Helped, "hasan", 0.9f));
            w.World.Advance(2 * GameTime.MinutesPerDay);
            bool heard = w.World.Minds.Where(m => m.Id != "hasan" && m.Id != "yanki")
                .Any(m => m.Memory.Records.Any(r => r.Source == MemorySource.Told && r.Actor == NpcMind.Player));
            Assert.IsTrue(heard, "İki günde kimse kimseye oyuncudan söz etmedi");
        }

        [Test]
        public void FrightMakesElifHideButNotTarik()
        {
            var w = new TestWorld();
            foreach (NpcMind m in new[] { w.Elif, w.Tarik })
                m.Perceive(new WorldEvent(EventKind.WaterRising, "", "", 1f, "su") { Place = m.Place, Time = w.World.Now });
            for (int i = 0; i < 8; i++) w.World.Tick(0.5f);
            Assert.AreEqual("saklan", w.Elif.Intent?.ActionId);
            Assert.AreNotEqual("saklan", w.Tarik.Intent?.ActionId);
        }

        [Test]
        public void DangerousPlacesAreAvoidedAfterwards()
        {
            var data = new WorldData
            {
                Places = JsonConvert.DeserializeObject<List<PlaceDefinition>>(
                    "[{id:'a',links:['kisa','uzun1']},{id:'kisa',links:['a','b']},{id:'uzun1',links:['a','uzun2']},{id:'uzun2',links:['uzun1','b']},{id:'b',links:['kisa','uzun2']}]"),
                Actions = TestWorld.Content.World.Actions
            };
            var world = new WorldSimulation(data, TestWorld.Content.Characters, QualityProfile.PcHigh(), 3);
            NpcMind elif = world.Mind("elif");
            elif.Place = "a";
            Assert.AreEqual("kisa", world.NextStep(elif, "b"));
            elif.Perceive(new WorldEvent(EventKind.Danger, "", "elif", 0.9f) { Place = "kisa", Time = world.Now });
            Assert.AreEqual("uzun1", world.NextStep(elif, "b"));
            Assert.AreEqual("kisa", world.NextStep(Placed(world.Mind("tarik"), "a"), "b"), "Bilmeyen kişi kısa yolu kullanır");
        }

        private static NpcMind Placed(NpcMind m, string place) { m.Place = place; return m; }

        [Test]
        public void AdaptationIsBoundedAndNeverTouchesPersonality()
        {
            var w = new TestWorld();
            string before = JsonConvert.SerializeObject(w.Elif.Profile.Personality);
            for (int i = 0; i < 1000; i++) w.Elif.Adaptation.Reinforce("sesi_arastir", -1f, i);
            for (int i = 0; i < 1000; i++) w.Elif.Adaptation.Reinforce("saklan", 1f, i);
            Assert.AreEqual(1f - AdaptationProfile.MaxDrift, w.Elif.Adaptation.Weight("sesi_arastir"), 1e-4f);
            Assert.AreEqual(1f + AdaptationProfile.MaxDrift, w.Elif.Adaptation.Weight("saklan"), 1e-4f);
            Assert.LessOrEqual(w.Elif.Adaptation.Audit.Count, 60);
            Assert.AreEqual(before, JsonConvert.SerializeObject(w.Elif.Profile.Personality));
            w.Elif.Adaptation.Relax(24 * 30);
            Assert.AreEqual(1f, w.Elif.Adaptation.Weight("saklan"), 0.01f, "Pekiştirilmeyen alışkanlık yazılı karaktere dönmeli");
        }

        [Test]
        public void PlannerFindsCheapestRouteAndRespectsForbiddenSteps()
        {
            var steps = new List<PlanStep>
            {
                Step("anahtari_al", "", "anahtar", 1), Step("kapiyi_ac", "anahtar", "kapi", 1),
                Step("kapiyi_kir", "", "kapi", 5), Step("gec", "kapi", "iceride", 1)
            };
            var goal = new Dictionary<string, bool> { ["iceride"] = true };
            List<PlanStep> plan = Planner.Plan(new Dictionary<string, bool>(), goal, steps, s => s.Cost, 100);
            CollectionAssert.AreEqual(new[] { "anahtari_al", "kapiyi_ac", "gec" }, plan.Select(p => p.Id));
            plan = Planner.Plan(new Dictionary<string, bool>(), goal, steps, s => s.Id == "anahtari_al" ? float.PositiveInfinity : s.Cost, 100);
            CollectionAssert.AreEqual(new[] { "kapiyi_kir", "gec" }, plan.Select(p => p.Id));
            Assert.IsNull(Planner.Plan(new Dictionary<string, bool>(), new Dictionary<string, bool> { ["olmaz"] = true }, steps, s => s.Cost, 100));
        }

        private static PlanStep Step(string id, string needs, string gives, float cost)
        {
            var s = new PlanStep { Id = id, Cost = cost };
            if (needs.Length > 0) s.Needs[needs] = true;
            s.Gives[gives] = true;
            return s;
        }

        [Test]
        public void BehaviourTreeTimeoutPreventsGettingStuck()
        {
            var stuck = new BtTimeout(2f, new BtAction(_ => BtStatus.Running));
            bool fallback = false;
            var tree = new BtSelector(stuck, new BtAction(_ => { fallback = true; return BtStatus.Success; }));
            BtStatus s = BtStatus.Running;
            for (int i = 0; i < 30 && s == BtStatus.Running; i++) s = tree.Tick(0.1f);
            Assert.IsTrue(fallback);
        }

        [Test]
        public void AndroidProfileDoesLessWorkPerTick()
        {
            Assert.Less(QualityProfile.Android().MaxMindsPerTick, QualityProfile.PcHigh().MaxMindsPerTick);
            var w = new TestWorld(quality: QualityProfile.Android());
            w.World.Advance(GameTime.MinutesPerDay);
            Assert.IsTrue(w.World.Minds.All(m => m.Intent != null), "Kısıtlı profilde de herkes karar verebilmeli");
        }
    }
}
