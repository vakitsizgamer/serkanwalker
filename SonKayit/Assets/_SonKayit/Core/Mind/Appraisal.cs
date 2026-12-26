using System;
using System.Collections.Generic;

namespace SonKayit.Core
{
    public enum Interpretation { Neutral, Kindness, Threat, Manipulation, Betrayal, Loss, Accident }

    public sealed class AppraisalResult
    {
        public float Relevance;
        /// <summary>What the event means to this character, -1..1. Not the same as the event's face value.</summary>
        public float PerceivedValence;
        public float Importance;
        public Interpretation Interpretation;
        public readonly List<EmotionImpulse> Emotions = new List<EmotionImpulse>();
        public float TrustDelta, AffectionDelta, RespectDelta, FearDelta, SuspicionDelta;
    }

    /// <summary>
    /// Turns an event into a personal meaning, loosely after the OCC appraisal model: who did it, to whom, what do I want,
    /// what am I afraid of, and how much do I trust the person who did it.
    /// </summary>
    public static class AppraisalEngine
    {
        public static AppraisalResult Appraise(CharacterProfile self, SocialGraph social, WorldEvent e)
        {
            Personality p = self.Personality;
            var r = new AppraisalResult();
            bool isTarget = e.Target == self.Id;
            bool isActor = e.Actor == self.Id;
            bool hasActor = !string.IsNullOrEmpty(e.Actor) && !isActor;
            Relationship toActor = hasActor ? social.Get(self.Id, e.Actor) : null;
            Relationship toTarget = !string.IsNullOrEmpty(e.Target) && !isTarget ? social.Get(self.Id, e.Target) : null;

            // 1. Read the event. Ambiguity is filled with what I already believe about the actor.
            float reading = e.Valence;
            if (toActor != null)
            {
                float prior = (toActor.Trust - 0.5f) * 1.4f - toActor.Suspicion * 0.7f - (p.Suspicion - 0.5f) * 0.6f;
                reading = MathK.Clamp(e.Valence * (1f - e.Ambiguity) + prior * e.Ambiguity, -1f, 1f);
            }

            // 2. Whose life does it touch?
            float personal = isTarget ? 1f : toTarget != null ? (toTarget.Affection - 0.4f) * 1.5f : 0.35f;
            float desirability = reading * personal;

            // 3. Goals and fears.
            float goalEffect = 0f, goalWeight = 0f;
            foreach (Goal g in self.Goals)
            {
                if (Intersects(g.Supports, e.Tags)) { goalEffect += g.Priority; goalWeight = Math.Max(goalWeight, g.Priority); }
                if (Intersects(g.Threatens, e.Tags)) { goalEffect -= g.Priority; goalWeight = Math.Max(goalWeight, g.Priority); }
            }
            float fear = 0f;
            foreach (Fear f in self.Fears)
                if (e.Tags.Contains(f.Tag)) fear = Math.Max(fear, f.Severity);
            if (e.Kind == EventKind.Danger || e.Kind == EventKind.Threatened) fear = Math.Max(fear, 0.45f);

            float perceived = MathK.Clamp(desirability + goalEffect * 0.6f - fear * 0.35f, -1f, 1f);
            r.PerceivedValence = perceived;
            r.Relevance = MathK.Clamp01(Math.Max(Math.Max(Math.Abs(personal), goalWeight), fear));
            float force = e.Magnitude * r.Relevance;
            r.Importance = MathK.Clamp01(e.Magnitude * (0.25f + 0.55f * r.Relevance + 0.35f * Math.Abs(perceived)) + (e.Kind == EventKind.Death ? 0.4f : 0f));

            float good = Math.Max(0f, perceived) * e.Magnitude;
            float bad = Math.Max(0f, -perceived) * e.Magnitude;

            // 4. Emotions.
            if (fear > 0f)
            {
                float scared = fear * e.Magnitude * MathK.Lerp(1.2f, 0.5f, p.Courage);
                Add(r, Emotion.Fear, scared);
                Add(r, Emotion.Anxiety, scared * 0.6f);
            }
            if (good > 0.02f)
            {
                Add(r, Emotion.Happiness, good * 0.7f);
                if (fear > 0f || e.Kind == EventKind.LightsRestored || e.Kind == EventKind.Returned) Add(r, Emotion.Relief, good);
                if (hasActor) Add(r, Emotion.Trust, good * 0.5f);
            }
            if (bad > 0.02f)
            {
                if (hasActor)
                {
                    Add(r, Emotion.Anger, bad * MathK.Lerp(0.9f, 0.35f, p.Agreeableness));
                    Add(r, Emotion.Frustration, bad * 0.4f);
                }
                Add(r, Emotion.Sadness, bad * MathK.Lerp(0.3f, 0.6f, p.Agreeableness));
                Add(r, Emotion.Anxiety, bad * MathK.Lerp(0.5f, 0.15f, p.Stability));
            }
            // Someone I care about is hurt by someone or something else.
            if (toTarget != null && e.Valence < 0f && toTarget.Affection > 0.45f)
                Add(r, Emotion.Compassion, -e.Valence * e.Magnitude * toTarget.Affection * MathK.Lerp(0.5f, 1.1f, p.Agreeableness));

            switch (e.Kind)
            {
                case EventKind.Death:
                    Add(r, Emotion.Grief, e.Magnitude * (toTarget?.Affection ?? 0.4f));
                    break;
                case EventKind.StrangeSound:
                case EventKind.LoudNoise:
                    Add(r, Emotion.Curiosity, e.Magnitude * p.Openness * 0.8f);
                    Add(r, Emotion.Anxiety, e.Magnitude * (1f - p.Courage) * 0.5f);
                    break;
                case EventKind.FoundEvidence:
                case EventKind.Question:
                    Add(r, Emotion.Curiosity, e.Magnitude * (0.2f + p.Openness * 0.6f));
                    break;
                case EventKind.Lied:
                case EventKind.LieDiscovered:
                case EventKind.PromiseBroken:
                    Add(r, Emotion.Distrust, e.Magnitude * 0.8f);
                    Add(r, Emotion.Suspicion, e.Magnitude * MathK.Lerp(0.4f, 0.9f, p.Suspicion));
                    break;
                case EventKind.Joked:
                    if (perceived >= 0f) Add(r, Emotion.Happiness, e.Magnitude * p.Humor * 0.6f);
                    else Add(r, Emotion.Frustration, e.Magnitude * (1f - p.Humor) * 0.5f);
                    break;
                case EventKind.Disappeared:
                    Add(r, Emotion.Confusion, e.Magnitude * 0.5f);
                    Add(r, Emotion.Anxiety, e.Magnitude * 0.5f);
                    break;
            }
            // Praise or help given to a rival stings a little.
            if (toTarget != null && hasActor && reading > 0.3f && toTarget.Affection < 0.35f && toActor.Affection > 0.6f)
                Add(r, Emotion.Jealousy, reading * e.Magnitude * 0.6f);

            // 5. What it does to my relationship with the actor.
            if (toActor != null)
            {
                r.TrustDelta = perceived * force * 0.22f;
                r.AffectionDelta = perceived * force * 0.14f;
                switch (e.Kind)
                {
                    case EventKind.ToldTruth: r.TrustDelta += 0.05f * e.Magnitude; r.RespectDelta += 0.06f * e.Magnitude; break;
                    case EventKind.PromiseKept: r.TrustDelta += 0.12f * e.Magnitude; r.RespectDelta += 0.08f * e.Magnitude; break;
                    case EventKind.PromiseBroken: r.TrustDelta -= 0.16f * e.Magnitude; r.RespectDelta -= 0.10f * e.Magnitude; break;
                    case EventKind.Lied:
                    case EventKind.LieDiscovered: r.TrustDelta -= 0.14f * e.Magnitude; r.SuspicionDelta += 0.18f * e.Magnitude; break;
                    case EventKind.Threatened:
                    case EventKind.Harmed: r.FearDelta += 0.25f * e.Magnitude * (1.2f - p.Courage); break;
                    case EventKind.Apologized: r.AffectionDelta += 0.05f * p.Forgiveness; r.SuspicionDelta -= 0.05f * p.Forgiveness; break;
                }
                if (perceived < -0.15f && e.Ambiguity > 0.4f) r.SuspicionDelta += 0.08f * e.Magnitude * (0.5f + p.Suspicion);
                if (perceived > 0.2f) r.SuspicionDelta -= 0.05f * e.Magnitude;
            }

            r.Interpretation = Interpret(e, perceived, toActor, p);
            return r;
        }

        private static Interpretation Interpret(WorldEvent e, float perceived, Relationship toActor, Personality p)
        {
            if (e.Kind == EventKind.Death) return Interpretation.Loss;
            if (e.Kind == EventKind.PromiseBroken || e.Kind == EventKind.LieDiscovered)
                return toActor != null && toActor.Affection > 0.45f ? Interpretation.Betrayal : Interpretation.Manipulation;
            bool looksKind = e.Valence > 0.2f;
            if (looksKind && perceived <= 0.05f && toActor != null) return Interpretation.Manipulation;
            if (perceived > 0.15f) return Interpretation.Kindness;
            if (perceived < -0.15f)
                return toActor != null && toActor.Trust > 0.65f && p.Forgiveness > 0.5f && e.Ambiguity > 0.4f
                    ? Interpretation.Accident : Interpretation.Threat;
            return Interpretation.Neutral;
        }

        private static void Add(AppraisalResult r, Emotion kind, float amount)
        {
            if (amount > 0.01f) r.Emotions.Add(new EmotionImpulse(kind, MathK.Clamp01(amount)));
        }

        private static bool Intersects(List<string> a, List<string> b)
        {
            foreach (string s in a) if (b.Contains(s)) return true;
            return false;
        }
    }
}
