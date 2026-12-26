using System.Linq;
using NUnit.Framework;
using SonKayit.Core;

namespace SonKayit.Tests
{
    public class MemoryTests
    {
        [Test]
        public void SmallTalkFadesButBetrayalStays()
        {
            var w = new TestWorld();
            w.Elif.Perceive(w.Event(EventKind.SmallTalk, "elif", 0.15f));
            w.Elif.Perceive(w.Event(EventKind.PromiseBroken, "elif", 0.8f));
            double later = w.World.Now + 3 * GameTime.MinutesPerDay;
            for (int day = 1; day <= 3; day++) w.Elif.Sleep(w.World.Now + day * GameTime.MinutesPerDay);
            Assert.IsFalse(w.Elif.Memory.Records.Any(r => r.Kind == EventKind.SmallTalk));
            MemoryRecord betrayal = w.Elif.Memory.Recall(new MemoryQuery { Kind = EventKind.PromiseBroken, Actor = NpcMind.Player }, later).Single();
            Assert.IsTrue(betrayal.LongTerm);
        }

        [Test]
        public void RecallStrengthensAMemory()
        {
            var a = new MemoryRecord { Time = 0, LastRecall = 0, Importance = 0.4f };
            var b = new MemoryRecord { Time = 0, LastRecall = 0, Importance = 0.4f, Recalls = 4 };
            Assert.Greater(b.Retention(600, 0f), a.Retention(600, 0f));
        }

        [Test]
        public void HasanForgetsTheEventButKeepsTheFeeling()
        {
            var w = new TestWorld();
            for (int i = 0; i < 3; i++) w.Hasan.Perceive(w.Event(EventKind.Threatened, "hasan", 0.6f));
            float feeling = w.Hasan.Memory.Emotional.Strength("kisi:" + NpcMind.Player, Emotion.Fear);
            Assert.Greater(feeling, 0.1f);
            double tomorrow = w.World.Now + 2 * GameTime.MinutesPerDay;
            w.Hasan.Sleep(tomorrow);
            Assert.IsEmpty(w.Hasan.Memory.Recall(new MemoryQuery { Kind = EventKind.Threatened, Actor = NpcMind.Player }, tomorrow));
            Assert.AreEqual(feeling, w.Hasan.Memory.Emotional.Strength("kisi:" + NpcMind.Player, Emotion.Fear), 1e-4f);

            // Elif, with a healthy memory, still has the same event.
            for (int i = 0; i < 3; i++) w.Elif.Perceive(w.Event(EventKind.Threatened, "elif", 0.6f));
            w.Elif.Sleep(tomorrow);
            Assert.IsNotEmpty(w.Elif.Memory.Recall(new MemoryQuery { Kind = EventKind.Threatened, Actor = NpcMind.Player }, tomorrow));
        }

        [Test]
        public void HasanNeverForgetsHisDaughter()
        {
            var w = new TestWorld();
            double muchLater = w.World.Now + 60 * GameTime.MinutesPerDay;
            w.Hasan.Sleep(muchLater);
            Assert.IsNotEmpty(w.Hasan.Memory.Recall(new MemoryQuery { Tags = { "deniz" } }, muchLater));
        }

        [Test]
        public void HearsayIsWeakerAndRemembersItsSource()
        {
            var w = new TestWorld();
            w.Tarik.Perceive(w.Event(EventKind.Threatened, "tarik", 0.8f));
            MemoryRecord original = w.Tarik.Memory.Records.Last();
            MemoryRecord heard = w.World.ShareNews(w.Tarik, w.Elif);
            Assert.AreEqual(MemorySource.Told, heard.Source);
            Assert.AreEqual("tarik", heard.ToldBy);
            Assert.Less(heard.Confidence, original.Confidence);
            Assert.Less(heard.Importance, original.Importance);
        }

        [Test]
        public void GossipChangesWhatOthersThinkOfThePlayer()
        {
            var w = new TestWorld();
            float before = w.Elif.ToPlayer.Trust;
            w.Tarik.Perceive(w.Event(EventKind.Threatened, "tarik", 0.9f));
            w.World.ShareNews(w.Tarik, w.Elif);
            Assert.Less(w.Elif.ToPlayer.Trust, before);
        }

        [Test]
        public void SecretsAreNotGossip()
        {
            var w = new TestWorld();
            WorldEvent e = w.Event(EventKind.SharedSecret, "nermin", 0.9f, "sir");
            w.World.Mind("nermin").Perceive(e);
            Assert.IsNull(w.World.ShareNews(w.World.Mind("nermin"), w.World.Mind("kerem")));
        }

        [Test]
        public void RepeatedExperienceBecomesABelief()
        {
            var w = new TestWorld();
            for (int i = 0; i < 4; i++) w.Elif.Perceive(w.Event(EventKind.Helped, "elif", 0.5f));
            w.Elif.Sleep(w.World.Now + 60);
            Assert.Greater(w.Elif.Beliefs.Probability("oyuncu.guvenilir"), 0.6f);
        }

        [Test]
        public void CapacityHoldsAndPinnedMemoriesSurvive()
        {
            var w = new TestWorld(quality: QualityProfile.Android());
            int backstory = w.Elif.Memory.Records.Count(r => r.Pinned);
            for (int i = 0; i < 500; i++)
            {
                WorldEvent e = w.Event(EventKind.SmallTalk, "elif", 0.2f);
                e.Time += i;
                w.Elif.Perceive(e);
            }
            Assert.LessOrEqual(w.Elif.Memory.Records.Count(r => !r.LongTerm), QualityProfile.Android().EpisodicCapacity);
            Assert.AreEqual(backstory, w.Elif.Memory.Records.Count(r => r.Pinned));
        }

        [Test]
        public void WorkingMemoryIsSmallAndFades()
        {
            var m = new WorkingMemory(5);
            for (int i = 0; i < 9; i++) m.Attend("k" + i, "x", 0.5f + i * 0.05f);
            Assert.AreEqual(5, m.Items.Count);
            Assert.IsTrue(m.Contains("k8"));
            m.Tick(300f);
            Assert.IsEmpty(m.Items);
        }

        [Test]
        public void MoodColoursRecall()
        {
            var w = new TestWorld();
            w.Elif.Perceive(w.Event(EventKind.Helped, "elif", 0.6f));
            w.Elif.Perceive(w.Event(EventKind.Insulted, "elif", 0.85f));
            MemoryRecord First(float mood) => w.Elif.Memory.Recall(new MemoryQuery { Actor = NpcMind.Player, Mood = mood, Limit = 1 }, w.World.Now + 5, false)[0];
            Assert.AreEqual(EventKind.Insulted, First(-1f).Kind);
            Assert.AreEqual(EventKind.Helped, First(1f).Kind);
        }

        [Test]
        public void LiesAreExposedWhenTheTruthArrives()
        {
            var w = new TestWorld();
            Assert.AreEqual(BeliefStore.ClaimVerdict.Accepted, w.Elif.Beliefs.HearClaim("kayit.1.okundu", false, NpcMind.Player, w.World.Now, 0.6f));
            float before = w.Elif.ToPlayer.Trust;
            Assert.AreEqual(1, w.Elif.LearnFact("kayit.1.okundu", true, w.World.Now + 60).Count);
            Assert.Less(w.Elif.ToPlayer.Trust, before);
            Assert.IsEmpty(w.Elif.LearnFact("kayit.1.okundu", true, w.World.Now + 90), "Aynı yalan iki kez ortaya çıkmamalı");
        }

        [Test]
        public void BrokenDeadlineCountsAsBrokenPromise()
        {
            var w = new TestWorld();
            w.World.Promises.Make("ilac", NpcMind.Player, "hasan", "İlacını getireceğine söz verdi", w.World.Now, w.World.Now + 30);
            float before = w.Hasan.ToPlayer.Trust;
            w.World.Advance(60);
            Assert.AreEqual(PromiseState.Broken, w.World.Promises.Items.Single().State);
            Assert.Less(w.Hasan.ToPlayer.Trust, before);
        }
    }
}
