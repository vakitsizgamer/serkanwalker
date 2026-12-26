using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using NUnit.Framework;
using SonKayit.Core;

namespace SonKayit.Tests
{
    public class StoryTests
    {
        [Test]
        public void ReadingTakesTheMemoryFromYanki()
        {
            var s = new StoryState();
            Assert.IsTrue(s.YankiKnows(3));
            float before = s.Integrity;
            Assert.IsTrue(s.ReadEngram(3, 0));
            Assert.IsFalse(s.ReadEngram(3, 0), "Ağarmış kristal ikinci kez okunamaz");
            Assert.IsFalse(s.YankiKnows(3));
            Assert.Less(s.Integrity, before);
        }

        [Test]
        public void OnlyReadMemoriesCanBeToldOrWrittenBack()
        {
            var s = new StoryState();
            Assert.IsFalse(s.TellEngram(2));
            Assert.IsFalse(s.WriteBack(2));
            s.ReadEngram(2, 0);
            Assert.IsTrue(s.TellEngram(2));
            Assert.IsTrue(s.YankiKnows(2));
            Assert.IsTrue(s.WriteBack(2));
        }

        private static (StoryState, SocialGraph) Friendly()
        {
            var s = new StoryState();
            var g = new SocialGraph();
            foreach (string id in new[] { "elif", "tarik", "hasan" }) g.Get(id, NpcMind.Player).Trust = 0.7f;
            s.Learn("yanki_insan");
            return (s, g);
        }

        [Test]
        public void TheTellingEndingNeedsEveryoneAndThreeStories()
        {
            (StoryState s, SocialGraph g) = Friendly();
            for (int i = 1; i <= 3; i++) { s.ReadEngram(i, 0); s.TellEngram(i); }
            CollectionAssert.Contains(EndingEvaluator.Available(s, g), EndingId.Telling);
            g.Get("tarik", NpcMind.Player).Trust = 0.4f;
            CollectionAssert.DoesNotContain(EndingEvaluator.Available(s, g), EndingId.Telling);
            g.Get("tarik", NpcMind.Player).Trust = 0.7f;
            s.ShutDownCore("hava");
            CollectionAssert.DoesNotContain(EndingEvaluator.Available(s, g), EndingId.Telling);
            s.RestartCore("hava");
            CollectionAssert.Contains(EndingEvaluator.Available(s, g), EndingId.Telling);
        }

        [Test]
        public void EveryEndingIsReachable()
        {
            var reached = new HashSet<EndingId>();
            void Try(Action<StoryState, SocialGraph> play)
            {
                (StoryState s, SocialGraph g) = Friendly();
                play(s, g);
                reached.UnionWith(EndingEvaluator.Available(s, g));
            }
            Try((s, g) => { for (int i = 1; i <= 3; i++) { s.ReadEngram(i, 0); s.TellEngram(i); } });
            Try((s, g) => { for (int i = 1; i <= 7; i++) s.ReadEngram(i, 0); });
            Try((s, g) => { s.Data.Knowledge.Clear(); foreach (string c in StoryState.Cores) s.ShutDownCore(c); });
            Try((s, g) => s.Set("kereme_teslim"));
            Try((s, g) => { s.Set("cem_gercegi_saklandi"); g.Get("tarik", NpcMind.Player).Trust = 0.05f; });
            CollectionAssert.AreEquivalent(Enum.GetValues(typeof(EndingId)).Cast<EndingId>().Where(e => e != EndingId.None), reached);
        }

        [Test]
        public void ChapterOneCanBePlayedToTheEndInOrder()
        {
            var s = new StoryState();
            var log = new MissionLog(TestWorld.Content.Missions, s);
            var done = new List<string>();
            log.ObjectiveChanged += (o, st) => { if (st == ObjectiveState.Done) done.Add(o.Id); };
            void Expect(string id) { log.Refresh(); Assert.AreEqual(id, log.Current?.Id); }
            s.ReadEngram(1, 0); Expect("b1_oda");
            s.Set("odadan_cikti"); Expect("b1_ses");
            s.Set("hasan_tanisti"); Expect("b1_kod");
            s.Set("klinik_kapisi_acik"); Expect("b1_sigorta");
            s.Set("asansor_calisiyor"); Expect("b1_in");
            s.Set("b1_bitti"); log.Refresh();
            Assert.IsNull(log.Current);
            CollectionAssert.AreEqual(new[] { "b1_oda", "b1_ses", "b1_kod", "b1_sigorta", "b1_in" }, done);
        }

        [Test]
        public void KeypadLocksBrieflyAfterGuessing()
        {
            var k = new CodeLock("2321");
            for (int i = 0; i < 3; i++) Assert.AreEqual(CodeLock.Result.Wrong, k.Enter("0000", 0));
            Assert.AreEqual(CodeLock.Result.Wrong, k.Enter("1111", 0));
            Assert.AreEqual(CodeLock.Result.LockedOut, k.Enter("2321", 1));
            Assert.AreEqual(CodeLock.Result.Open, k.Enter("2321", 10));
        }

        [Test]
        public void ConditionsRespectPrecedenceAndRejectTypos()
        {
            var s = new StoryState();
            s.Set("a");
            Assert.IsTrue(Condition.Parse("bayrak.a || bayrak.b && bayrak.c").Test(s));
            Assert.IsFalse(Condition.Parse("(bayrak.a || bayrak.b) && bayrak.c").Test(s));
            Assert.IsTrue(Condition.Parse("!bayrak.b && okunan + 1 >= 1").Test(s));
            Assert.Throws<FormatException>(() => Condition.Parse("bayrak.a &&"));
            Assert.Throws<KeyNotFoundException>(() => Condition.Parse("bayrka.a").Test(s));
        }
    }

    public class SaveTests
    {
        private string _dir;

        [SetUp] public void Create() => _dir = Path.Combine(Path.GetTempPath(), "sonkayit_" + Guid.NewGuid().ToString("N"));
        [TearDown] public void Remove() { if (Directory.Exists(_dir)) Directory.Delete(_dir, true); }

        private static SaveGame Snapshot(TestWorld w) => new SaveGame { World = w.World.Export(), Story = w.Story.Data, PlaySeconds = 12 };

        [Test]
        public void MindsSurviveSaveAndLoad()
        {
            var w = new TestWorld();
            w.Story.ReadEngram(1, w.World.Now);
            Conversation c = w.Talk("elif");
            c.Begin();
            c.Say("Seni pişman ederim");
            c.End();
            w.World.Advance(90);
            var saves = new SaveSystem(new FileSaveStorage(_dir));
            saves.Save("oto", Snapshot(w));

            (LoadStatus status, SaveGame g) = saves.Load("oto");
            Assert.AreEqual(LoadStatus.Ok, status);
            var again = new TestWorld(seed: 999);
            again.World.Import(g.World);
            again.Story.Import(g.Story);
            Assert.AreEqual(w.Elif.ToPlayer.Trust, again.Elif.ToPlayer.Trust, 1e-5f);
            Assert.AreEqual(w.Elif.Emotions[Emotion.Distrust], again.Elif.Emotions[Emotion.Distrust], 1e-5f);
            Assert.IsTrue(again.Elif.Memory.Records.Any(r => r.Kind == EventKind.Threatened));
            Assert.AreEqual(EngramStatus.Read, again.Story.Engram(1).Status);
            Assert.AreEqual(StoryState.EngramCount, again.Story.Data.Engrams.Count, "Yükleme listeyi ikiye katlamamalı");
            // Same future after loading: nothing that matters was left out of the save.
            w.World.Import(JsonConvert.DeserializeObject<WorldState>(JsonConvert.SerializeObject(g.World)));
            w.World.Advance(300);
            again.World.Advance(300);
            foreach (NpcMind m in w.World.Minds) Assert.AreEqual(m.Place, again.World.Mind(m.Id).Place, m.Id);
        }

        [Test]
        public void DamagedSaveFallsBackToTheBackup()
        {
            var w = new TestWorld();
            var saves = new SaveSystem(new FileSaveStorage(_dir));
            saves.Save("1", Snapshot(w));
            w.World.Advance(60);
            saves.Save("1", Snapshot(w));
            string file = Path.Combine(_dir, "1.kayit");
            File.WriteAllText(file, File.ReadAllText(file).Substring(0, 900));
            (LoadStatus status, SaveGame g) = saves.Load("1");
            Assert.AreEqual(LoadStatus.RecoveredFromBackup, status);
            Assert.AreEqual(GameTime.StoryStart, g.World.Now, 0.01);
            // Saving over a damaged file must not replace the good backup with rubbish.
            saves.Save("1", g);
            File.WriteAllText(file, "bozuk");
            Assert.AreEqual(LoadStatus.RecoveredFromBackup, saves.Load("1").status);
            File.WriteAllText(Path.Combine(_dir, "1.yedek"), "bozuk");
            Assert.AreEqual(LoadStatus.Corrupt, saves.Load("1").status);
            Assert.AreEqual(LoadStatus.NotFound, saves.Load("yok").status);
        }

        [Test]
        public void SavesFromANewerVersionAreRefusedNotDamaged()
        {
            var saves = new SaveSystem(new FileSaveStorage(_dir));
            SaveGame g = Snapshot(new TestWorld());
            g.Version = SaveGame.CurrentVersion + 1;
            saves.Save("1", g);
            Assert.AreEqual(LoadStatus.FromNewerVersion, saves.Load("1").status);
        }

        [Test]
        public void OldSavesAreMigrated()
        {
            SaveGame g = Snapshot(new TestWorld());
            g.Version = 0;
            var plain = new SaveSystem(new FileSaveStorage(_dir));
            plain.Save("1", g);
            Assert.AreEqual(LoadStatus.Corrupt, plain.Load("1").status, "Geçiş kuralı yoksa sessizce yüklenmemeli");
            var withRule = new SaveSystem(new FileSaveStorage(_dir), new Dictionary<int, Action<JObject>> { [0] = j => j["PlaceName"] = "tasindi" });
            (LoadStatus status, SaveGame loaded) = withRule.Load("1");
            Assert.AreEqual(LoadStatus.Ok, status);
            Assert.AreEqual("tasindi", loaded.PlaceName);
        }
    }

    public class WardenTests
    {
        private static readonly List<HidingSpot> Spots = new List<HidingSpot>
        {
            new HidingSpot { Id = "dolap1", Kind = "dolap", Area = "galeri" }, new HidingSpot { Id = "dolap2", Kind = "dolap", Area = "galeri" },
            new HidingSpot { Id = "golge1", Kind = "golge", Area = "galeri" }, new HidingSpot { Id = "alt1", Kind = "alt", Area = "galeri" }
        };

        private static WardenBrain Make(StoryState s, PlayerModel p = null, ulong seed = 4) =>
            new WardenBrain(new List<string> { "p1", "p2" }, Spots, p ?? new PlayerModel(), s, new Rng(seed));

        [Test]
        public void SeesChasesLosesAndSearches()
        {
            WardenBrain b = Make(new StoryState());
            for (int i = 0; i < 60 && b.State != WardenState.Chase; i++) b.Tick(0.1f, new WardenSenses { Visibility = 1f, PlayerSpot = "p1" }, "galeri");
            Assert.AreEqual(WardenState.Chase, b.State);
            for (int i = 0; i < 40 && b.State == WardenState.Chase; i++) b.Tick(0.1f, new WardenSenses(), "galeri");
            Assert.AreEqual(WardenState.Search, b.State);
            Assert.IsNotNull(b.Checking);
            for (int i = 0; i < 600 && b.State == WardenState.Search; i++) b.Tick(0.1f, new WardenSenses { Reached = true }, "galeri");
            Assert.AreEqual(WardenState.Patrol, b.State);
        }

        [Test]
        public void GlimpseIsNotEnoughToStartAChase()
        {
            WardenBrain b = Make(new StoryState());
            for (int i = 0; i < 4; i++) b.Tick(0.1f, new WardenSenses { Visibility = 0.6f, PlayerSpot = "p1" }, "galeri");
            for (int i = 0; i < 50; i++) b.Tick(0.1f, new WardenSenses(), "galeri");
            Assert.AreEqual(WardenState.Patrol, b.State);
            Assert.AreEqual(0f, b.Awareness);
        }

        [Test]
        public void LearnsWhereThePlayerLikesToHide()
        {
            float FirstIsLocker(PlayerModel p)
            {
                int n = 0;
                for (ulong seed = 1; seed <= 200; seed++) if (Make(new StoryState(), p, seed).RankSpots("galeri")[0].Kind == "dolap") n++;
                return n / 200f;
            }
            var habits = new PlayerModel();
            float before = FirstIsLocker(habits);
            for (int i = 0; i < 6; i++) habits.Record("saklanma", "dolap");
            Assert.Greater(FirstIsLocker(habits), 0.95f);
            Assert.Less(before, 0.75f);
        }

        [Test]
        public void LullabyWorksOnlyWhileYankiRemembersIt()
        {
            var s = new StoryState();
            WardenBrain b = Make(s);
            b.Tick(0.1f, new WardenSenses { LullabyPlaying = true }, "galeri");
            Assert.AreEqual(WardenState.Soothed, b.State);
            Assert.AreEqual(0f, b.Speed);
            s.ReadEngram(3, 0);
            b = Make(s);
            b.Tick(0.1f, new WardenSenses { LullabyPlaying = true }, "galeri");
            Assert.AreEqual(WardenState.Patrol, b.State);
            s.TellEngram(3);
            b.Tick(0.1f, new WardenSenses { LullabyPlaying = true }, "galeri");
            Assert.AreEqual(WardenState.Soothed, b.State, "Ninni anlatıldıysa yeniden işe yaramalı");
        }

        [Test]
        public void NeverMovesAgainstHasan()
        {
            WardenBrain b = Make(new StoryState());
            for (int i = 0; i < 100; i++) b.Tick(0.1f, new WardenSenses { Visibility = 1f, PlayerSpot = "p1", HasanNear = true }, "galeri");
            Assert.AreEqual(WardenState.Soothed, b.State);
        }

        [Test]
        public void EachMemoryTakenMakesThemHarsher()
        {
            var s = new StoryState();
            WardenBrain b = Make(s);
            float last = b.Aggression;
            foreach (int n in new[] { 1, 2, 4, 6 }) { s.ReadEngram(n, 0); Assert.Greater(b.Aggression, last); last = b.Aggression; }
        }
    }
}
