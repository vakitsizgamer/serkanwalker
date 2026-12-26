using System;
using System.Collections.Generic;
using System.Linq;
using NUnit.Framework;
using SonKayit.Core;

namespace SonKayit.Tests
{
    public class EmotionAndAppraisalTests
    {
        private static EmotionModel Model(float stability = 0.5f) => new EmotionModel(new Personality { Stability = stability });

        [Test]
        public void EmotionRisesGraduallyInsteadOfJumping()
        {
            EmotionModel m = Model();
            float before = m[Emotion.Anger];
            m.Stimulate(Emotion.Anger, 0.9f);
            Assert.AreEqual(before, m[Emotion.Anger], 1e-6f, "Uyarı anında yüz değişmemeli");
            m.Tick(0.1f);
            Assert.Less(m[Emotion.Anger], 0.1f);
            m.Tick(2f);
            Assert.Greater(m[Emotion.Anger], 0.5f);
        }

        [Test]
        public void ShockFadesFasterThanGrief()
        {
            EmotionModel m = Model();
            m.Stimulate(Emotion.Fear, 0.9f);
            m.Stimulate(Emotion.Grief, 0.9f);
            m.Tick(600f);
            Assert.Less(m[Emotion.Fear], 0.1f);
            Assert.Greater(m[Emotion.Grief], 0.6f);
        }

        [Test]
        public void StablePeopleReactLess()
        {
            EmotionModel calm = Model(1f), nervous = Model(0f);
            foreach (EmotionModel m in new[] { calm, nervous }) { m.Stimulate(Emotion.Fear, 0.5f); m.Tick(1f); }
            Assert.Less(calm[Emotion.Fear], nervous[Emotion.Fear]);
        }

        [Test]
        public void ReliefDrivesOutFear()
        {
            EmotionModel m = Model();
            m.Stimulate(Emotion.Fear, 0.8f);
            m.Tick(3f);
            float scared = m[Emotion.Fear];
            m.Stimulate(Emotion.Relief, 0.8f);
            m.Tick(3f);
            Assert.Less(m[Emotion.Fear], scared * 0.6f);
        }

        [Test]
        public void ValuesStayInRangeUnderHeavyStimulation()
        {
            EmotionModel m = Model(0f);
            for (int i = 0; i < 500; i++)
            {
                foreach (Emotion e in Enum.GetValues(typeof(Emotion))) m.Stimulate(e, i % 3 == 0 ? -1f : 1f);
                m.Tick(0.3f);
                foreach (Emotion e in Enum.GetValues(typeof(Emotion))) Assert.That(m[e], Is.InRange(0f, 1f));
            }
        }

        [Test]
        public void SameEventMeansDifferentThingsToDifferentPeople()
        {
            var w = new TestWorld();
            WorldEvent Offer(string who) => new WorldEvent(EventKind.Helped, NpcMind.Player, who, 0.6f) { Ambiguity = 0.6f, Time = w.World.Now };
            AppraisalResult hasan = AppraisalEngine.Appraise(w.Hasan.Profile, w.World.Social, Offer("hasan"));
            AppraisalResult tarik = AppraisalEngine.Appraise(w.Tarik.Profile, w.World.Social, Offer("tarik"));
            Assert.AreEqual(Interpretation.Kindness, hasan.Interpretation);
            Assert.AreEqual(Interpretation.Manipulation, tarik.Interpretation, "Tarık aynı yardımı tuzak sanmalı");
            Assert.Greater(hasan.TrustDelta, 0f);
            Assert.LessOrEqual(tarik.TrustDelta, 0f);
        }

        [Test]
        public void WaterFrightensElifMoreThanTarik()
        {
            var w = new TestWorld();
            var flood = new WorldEvent(EventKind.WaterRising, "", "", 0.7f, "su") { Time = w.World.Now };
            float Fear(NpcMind m) => AppraisalEngine.Appraise(m.Profile, w.World.Social, flood).Emotions
                .Where(e => e.Kind == Emotion.Fear).Sum(e => e.Amount);
            Assert.Greater(Fear(w.Elif), Fear(w.Tarik) * 1.5f);
        }

        [Test]
        public void EveryCharacterReactsInTheirOwnWay()
        {
            var w = new TestWorld();
            var signatures = new HashSet<string>();
            foreach (NpcMind m in w.World.Minds)
            {
                AppraisalResult a = AppraisalEngine.Appraise(m.Profile, w.World.Social,
                    new WorldEvent(EventKind.ReadEngram, NpcMind.Player, "yanki", 0.7f, "okuma", "kayit") { Time = w.World.Now });
                signatures.Add(string.Join(",", a.Emotions.OrderBy(e => e.Kind).Select(e => $"{e.Kind}:{e.Amount:0.00}")) + a.TrustDelta.ToString("0.000"));
            }
            Assert.AreEqual(w.World.Minds.Count, signatures.Count, "İki karakter birebir aynı tepkiyi vermemeli");
        }

        [Test]
        public void TrustIsLostFasterThanItIsEarned()
        {
            var w = new TestWorld();
            float start = w.Elif.ToPlayer.Trust;
            w.World.Raise(w.Event(EventKind.PromiseKept, "elif"));
            float gained = w.Elif.ToPlayer.Trust - start;
            float peak = w.Elif.ToPlayer.Trust;
            w.World.Raise(w.Event(EventKind.PromiseBroken, "elif"));
            float lost = peak - w.Elif.ToPlayer.Trust;
            Assert.Greater(gained, 0.02f);
            Assert.Greater(lost, gained * 1.5f);
        }
    }
}
