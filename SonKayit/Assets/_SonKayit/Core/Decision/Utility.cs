using System;
using System.Collections.Generic;

namespace SonKayit.Core
{
    public interface IDecisionContext
    {
        /// <summary>Normalised input, 0..1. Unknown names must throw so that data typos fail loudly in tests.</summary>
        float Read(string input);
    }

    public sealed class Consideration
    {
        public string Input = "";
        /// <summary>linear | inverse | quadratic | root | step | logistic</summary>
        public string Curve = "linear";
        public float Param = 0.5f;

        public float Score(IDecisionContext ctx)
        {
            float x = MathK.Clamp01(ctx.Read(Input));
            switch (Curve)
            {
                case "linear": return x;
                case "inverse": return 1f - x;
                case "quadratic": return x * x;
                case "root": return (float)Math.Sqrt(x);
                case "step": return x >= Param ? 1f : 0f;
                case "logistic": return 1f / (1f + (float)Math.Exp(-12f * (x - Param)));
                default: throw new ArgumentException("Bilinmeyen eğri: " + Curve);
            }
        }
    }

    /// <summary>One thing a character can choose to do. Authored in eylemler.json.</summary>
    public sealed class ActionDefinition
    {
        public string Id = "";
        /// <summary>Empty = everybody.</summary>
        public List<string> Who = new List<string>();
        public float BaseWeight = 1f;
        public List<Consideration> Considerations = new List<Consideration>();
        public float MinSeconds = 6f;
        public float MaxSeconds = 40f;
        public float CooldownSeconds = 20f;
        /// <summary>Emergencies interrupt whatever is running.</summary>
        public bool Urgent;
        /// <summary>World state the planner should reach before the action can be performed, e.g. "guvende".</summary>
        public Dictionary<string, bool> Goal = new Dictionary<string, bool>();
        /// <summary>Where it happens: empty = here, "rutin" = the current routine place, "en_guvenli" = safest known place, or a place id.</summary>
        public string Where = "";
        public string Animation = "";
        public string Description = "";
    }

    public struct ScoredAction
    {
        public ActionDefinition Action;
        public float Score;
    }

    public static class UtilitySelector
    {
        public static List<ScoredAction> Rank(IEnumerable<ActionDefinition> actions, string who, IDecisionContext ctx, AdaptationProfile adaptation)
        {
            var list = new List<ScoredAction>();
            foreach (ActionDefinition a in actions)
            {
                if (a.Who.Count > 0 && !a.Who.Contains(who)) continue;
                float score = 1f;
                foreach (Consideration c in a.Considerations)
                {
                    score *= c.Score(ctx);
                    if (score <= 0.0001f) break;
                }
                // Compensation: without it, actions with more considerations would always lose.
                if (a.Considerations.Count > 1)
                    score += (1f - score) * (1f - 1f / a.Considerations.Count) * score;
                score *= a.BaseWeight * adaptation.Weight(a.Id);
                if (score > 0.001f) list.Add(new ScoredAction { Action = a, Score = score });
            }
            list.Sort((x, y) => y.Score != x.Score ? y.Score.CompareTo(x.Score) : string.CompareOrdinal(x.Action.Id, y.Action.Id));
            return list;
        }

        /// <summary>
        /// Picks among the leading options instead of always the best one. Stress widens the choice, which is how
        /// frightened people end up making poor decisions.
        /// </summary>
        public static ScoredAction? Choose(List<ScoredAction> ranked, float stress, Rng rng)
        {
            if (ranked.Count == 0) return null;
            float window = MathK.Lerp(0.88f, 0.55f, stress);
            var weights = new List<float>();
            for (int i = 0; i < ranked.Count && i < 4; i++)
                weights.Add(ranked[i].Score >= ranked[0].Score * window ? ranked[i].Score * ranked[i].Score : 0f);
            return ranked[Math.Max(0, rng.WeightedIndex(weights))];
        }
    }
}
