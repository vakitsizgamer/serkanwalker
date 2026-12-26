using System.Collections.Generic;
using System.IO;
using System.Linq;
using NUnit.Framework;
using SonKayit.Core;

namespace SonKayit.Tests
{
    /// <summary>Plays Chapter 1 through the same model Unity uses. If the chapter cannot be finished, these fail.</summary>
    public class ChapterOnePlaythroughTests
    {
        private GameModel _g;
        private readonly List<string> _scenes = new List<string>();
        private List<string> _said;

        [SetUp]
        public void Start() { _scenes.Clear(); _said = new List<string>(); _g = NewGame(); }

        private GameModel NewGame()
        {
            var g = new GameModel(TestWorld.Content, QualityProfile.PcHigh(), 11);
            g.SceneDue += s =>
            {
                _scenes.Add(s.Id);
                // Same rule as the Unity director: test each step only when its turn comes.
                for (int i = 0; i < s.Steps.Count; i++)
                {
                    if (!Condition.Parse(s.Steps[i].When).Test(g.Story)) continue;
                    if (s.Steps[i].Text.Length > 0) _said.Add(s.Steps[i].Text);
                    if (s.Steps[i].Talk.Length > 0) { Conversation c = g.Talk(s.Steps[i].Talk); _said.Add(c.Begin().FullText); c.End(); }
                    g.ApplyStep(s.Steps[i]);
                }
            };
            return g;
        }

        private void Wait(float seconds) { for (float t = 0; t < seconds; t += 0.5f) _g.Tick(0.5f); }
        private void Go(string place) { _g.World.PlayerPlace = place; Wait(2f); }
        private InteractionResult Use(string id)
        {
            InteractionResult r = _g.Use(id);
            Assert.AreEqual(InteractionOutcome.Done, r.Outcome, id);
            Wait(1f);
            return r;
        }

        private string Objective => _g.Missions.Current?.Id;

        private void MeetHasan()
        {
            Go(_g.World.Mind("hasan").Place);
            Conversation c = _g.Talk("hasan");
            c.Begin();
            c.End();
            Wait(1f);
        }

        private void FinishFrom(string objective)
        {
            if (objective == "b1_oda") { Use("kapi_oda"); objective = Objective; }
            Assert.AreEqual("b1_ses", objective);
            MeetHasan();
            Assert.AreEqual("b1_kod", Objective);
            Go("b1_koridor");
            Assert.AreEqual(InteractionOutcome.NeedsCode, _g.Use("klinik_tuslari").Outcome);
            Assert.AreEqual(CodeLock.Result.Open, _g.EnterCode("klinik_tuslari", ChapterOne.ClinicCode));
            Wait(1f);
            Assert.AreEqual("b1_sigorta", Objective);
            Go("b1_asansor");
            Assert.AreEqual(InteractionOutcome.Blocked, _g.Use("asansor_panosu").Outcome);
            Go("b1_klinik");
            Use("sigorta_dolabi");
            Go("b1_asansor");
            Use("asansor_panosu");
            Assert.IsFalse(_g.Inventory.Has("sigorta"));
            Assert.AreEqual("b1_in", Objective);
            Use("asansor_kabini");
            Assert.IsTrue(_g.Story.Flag("b1_bitti"));
        }

        [Test]
        public void TheChapterOpensWithTheFirstRead()
        {
            Wait(1f);
            Assert.AreEqual("acilis", _scenes.Single());
            Assert.AreEqual(EngramStatus.Read, _g.Story.Engram(1).Status);
            Assert.AreEqual("Merhaba. Ben De…", _said[0], "İlk ipucu ilk replik olmalı");
            Assert.AreEqual("b1_oda", Objective);
            Assert.IsTrue(_g.World.Mind("yanki").Memory.Recall(new MemoryQuery { Kind = EventKind.ReadEngram, Limit = 1 }, _g.World.Now, false).Any());
        }

        [Test]
        public void ShortestRouteReachesTheEndWithoutReadingAnything()
        {
            Wait(1f);
            FinishFrom(Objective);
            Assert.AreEqual(1, _g.Story.ReadCount, "Birinci kayıt dışında okuma zorunlu olmamalı");
            Assert.IsTrue(_said.Any(s => s.StartsWith("Bunu dinliyorsan yine uyanmışsın")));
            var book = new AchievementBook(TestWorld.Content.Achievements, new[] { "uyandin" });
            var earned = new List<string>();
            book.Earned += a => earned.Add(a.Id);
            book.Refresh(_g.Story);
            book.Refresh(_g.Story);
            CollectionAssert.AreEquivalent(new[] { "vardiya", "ilk_denemede" }, earned);
        }

        [Test]
        public void CuriousRouteFindsTheTapeTheCrystalAndHasansSalt()
        {
            Wait(1f);
            Assert.IsFalse(_g.IsAvailable("kaset_yatak"), "Kaset ipucu dosyadan önce görünmemeli");
            Use("dosya_ayakucu");
            Assert.AreEqual("kaset_1", Use("kaset_yatak").Item.Id);
            Assert.IsFalse(_g.Story.Knows("kendi_sesim"), "Kaset dinlenmeden bir şey öğretmemeli");
            _g.Listen("kaset_1");
            Assert.IsTrue(_g.Story.Knows("kendi_sesim"));
            Use("kapi_oda");
            Go("b1_koridor");
            Use("telsiz_kutusu");
            Assert.Contains("telsiz_ilk", _scenes);
            Assert.IsTrue(_g.CanTalk("elif"));
            MeetHasan();
            Go("b1_koridor");
            _g.EnterCode("klinik_tuslari", ChapterOne.ClinicCode);
            Go("b1_klinik");
            Assert.IsFalse(_g.IsAvailable("kristal_2"));
            Use("kristal_2_bak");
            Assert.Contains("kristal_uyarisi", _scenes);
            Use("kristal_2");
            Assert.AreEqual(2, _g.Story.ReadCount);
            Assert.IsFalse(_g.Story.YankiKnows(2));
            Go("b1_hasan");
            Use("gizli_bolme");
            Go(_g.World.Mind("hasan").Place);
            float before = _g.World.Mind("hasan").ToPlayer.Trust;
            Conversation c = _g.Talk("hasan");
            Utterance u = c.Begin();
            PlayerReply give = u.Replies.FirstOrDefault(r => r.Topic == "tuz");
            u = give != null ? c.Choose(give) : c.Say("Bunu duvarda buldum. Tanıyor musun?");
            c.End();
            Assert.AreEqual("hasan.tuz.verildi", u.LineId);
            Assert.IsFalse(_g.Inventory.Has("tuz_parcasi"));
            Assert.Greater(_g.World.Mind("hasan").ToPlayer.Trust, before + 0.05f);
            Go("b1_klinik"); Use("sigorta_dolabi"); Go("b1_asansor"); Use("asansor_panosu"); Use("asansor_kabini");
            Assert.IsTrue(_said.Any(s => s.StartsWith("İkinci kaset")), "Birinci kaseti dinleyen ikincisini duymalı");
        }

        [Test]
        public void SavingInTheMiddleAndLoadingKeepsTheChapterFinishable()
        {
            Wait(1f);
            Use("kapi_oda");
            Use("telsiz_kutusu");
            var saves = new SaveSystem(new FileSaveStorage(Path.Combine(Path.GetTempPath(), "sonkayit_test_" + TestContext.CurrentContext.Test.ID)));
            saves.Save("a", _g.Export(new PlayerSnapshot { Scene = "Bolum1", X = 1f }));
            int played = _scenes.Count;
            _g = NewGame();
            (LoadStatus status, SaveGame game) = saves.Load("a");
            Assert.AreEqual(LoadStatus.Ok, status);
            _g.Import(game);
            Wait(2f);
            Assert.AreEqual(played, _scenes.Count, "Oynanan sahne yüklemeden sonra yinelenmemeli");
            Assert.IsTrue(_g.Inventory.Has("telsiz"));
            Assert.IsFalse(_g.World.IsLinkOpen("b1_asansor", "b2_koridor"));
            FinishFrom(Objective);
        }

        [Test]
        public void NobodyComesUpWhileTheLiftIsDead()
        {
            Use("kapi_oda");
            // A whole story day.
            for (int i = 0; i < 48; i++)
            {
                _g.World.Advance(30);
                foreach (NpcMind m in _g.World.Minds.Where(m => m.Id != "hasan" && !m.Profile.Omnipresent))
                    Assert.IsFalse(m.Place.StartsWith("b1_"), m.Id + " asansör çalışmadan yukarı çıktı: " + m.Place);
            }
            _g.Inventory.Add("sigorta");
            _g.Use("asansor_panosu");
            bool visited = false;
            for (int i = 0; i < 48 && !visited; i++) { _g.World.Advance(30); visited = _g.World.Minds.Any(m => m.Id == "elif" && m.Place.StartsWith("b1_")); }
            Assert.IsTrue(visited, "Asansör çalışınca Elif bir gün içinde Hasan'a uğramalı");
        }

        [Test]
        public void WrongCodesOpenElifsHint()
        {
            Wait(1f);
            Use("kapi_oda"); Use("telsiz_kutusu");
            _g.EnterCode("klinik_tuslari", "1111");
            _g.EnterCode("klinik_tuslari", "2222");
            Conversation c = _g.Talk("elif");
            c.Begin();
            Utterance u = c.Say("Kapının kodunu bulamıyorum");
            Assert.AreEqual("elif.kod.ipucu", u.LineId);
        }
    }

    public class SpeechAndPerformanceTests
    {
        [Test]
        public void SyllablesFollowVowels()
        {
            Assert.AreEqual(3, SpeechTiming.Syllables("Merhaba"));
            Assert.AreEqual(5, SpeechTiming.Syllables("Benim adım De…"));
            Assert.Greater(SpeechTiming.Duration("Kurumuş deniz. Tat."), SpeechTiming.Duration("Kurumuş deniz tat"));
        }

        [Test]
        public void MouthClosesOnBilabialsAndStretchesToTheRecording()
        {
            VisemeTrack t = VisemeTrack.Build("Baba", 1.2f);
            Assert.AreEqual(Viseme.Closed, t.Keys[0].Shape);
            Assert.AreEqual(1.2f, t.Keys[t.Keys.Count - 1].Time, 0.001f);
            var w = new float[System.Enum.GetValues(typeof(Viseme)).Length];
            for (float s = -0.1f; s < 1.4f; s += 0.01f) { t.Sample(s, w); Assert.LessOrEqual(w.Sum(), 1.01f); }
            t.Sample(1.3f, w);
            Assert.AreEqual(0f, w.Sum(), "Söz bitince ağız kapanmalı");
        }

        [TestCase('I', Viseme.Spread), TestCase('İ', Viseme.Spread), TestCase('ğ', Viseme.Back), TestCase('Ö', Viseme.Round)]
        public void TurkishLettersHaveTheirOwnShapes(char c, Viseme expected) => Assert.AreEqual(expected, VisemeTrack.ShapeOf(c).Item1);

        [Test]
        public void GovernorLowersUnderLoadAndRecoversSlowly()
        {
            var g = new PerformanceGovernor(30f);
            for (int i = 0; i < 300; i++) g.Tick(50f, 0.05f);
            float low = g.Scale;
            Assert.AreEqual(g.MinScale, low, 0.001f);
            int changes = 0;
            for (int i = 0; i < 40; i++) if (g.Tick(16f, 0.05f)) changes++;
            Assert.LessOrEqual(changes, 1, "İki saniyede en fazla bir yükseltme");
        }

        [Test]
        public void GovernorHoldsStillNearTheTargetAndBacksOffWhenHot()
        {
            var g = new PerformanceGovernor(30f);
            for (int i = 0; i < 400; i++) Assert.IsFalse(g.Tick(33f + i % 3, 0.033f));
            g.Heat = 1f;
            for (int i = 0; i < 400; i++) g.Tick(20f, 0.033f);
            Assert.LessOrEqual(g.Scale, 0.76f);
        }
    }
}
