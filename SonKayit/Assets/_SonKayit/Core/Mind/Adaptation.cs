using System;
using System.Collections.Generic;
using System.Linq;

namespace SonKayit.Core
{
    /// <summary>
    /// Behavioural adaptation. This is not machine learning and trains no model: it nudges a small set of utility
    /// multipliers from experience, inside hard limits, and keeps an audit trail. Personality is never touched.
    /// </summary>
    public sealed class AdaptationProfile
    {
        public const float MaxDrift = 0.35f;
        private const float LearningRate = 0.12f;
        private const int AuditLimit = 60;

        public sealed class Entry
        {
            public double Time;
            public string Action = "";
            public float Reward;
            public float WeightAfter;
        }

        public Dictionary<string, float> Weights { get; private set; } = new Dictionary<string, float>();
        public List<Entry> Audit { get; private set; } = new List<Entry>();

        public float Weight(string action) => Weights.TryGetValue(action, out float w) ? w : 1f;

        /// <param name="reward">-1 (went badly) .. 1 (went well).</param>
        public void Reinforce(string action, float reward, double now)
        {
            float w = MathK.Clamp(Weight(action) + LearningRate * MathK.Clamp(reward, -1f, 1f), 1f - MaxDrift, 1f + MaxDrift);
            Weights[action] = w;
            Audit.Add(new Entry { Time = now, Action = action, Reward = reward, WeightAfter = w });
            if (Audit.Count > AuditLimit) Audit.RemoveAt(0);
        }

        /// <summary>Habits relax toward the authored character when nothing reinforces them.</summary>
        public void Relax(float hours)
        {
            float k = MathK.HalfLife(hours, 72f);
            foreach (string key in Weights.Keys.ToList()) Weights[key] = 1f + (Weights[key] - 1f) * k;
        }

        public void Import(Dictionary<string, float> weights, List<Entry> audit)
        {
            Weights = new Dictionary<string, float>();
            if (weights != null)
                foreach (KeyValuePair<string, float> w in weights)
                    Weights[w.Key] = float.IsNaN(w.Value) ? 1f : MathK.Clamp(w.Value, 1f - MaxDrift, 1f + MaxDrift);
            Audit = audit ?? new List<Entry>();
        }
    }

    /// <summary>Decaying counts of how the player tends to act. Read by the Wardens and by wary characters.</summary>
    public sealed class PlayerModel
    {
        private const float HalfLifeMinutes = 90f;
        public Dictionary<string, float> Counts { get; private set; } = new Dictionary<string, float>();

        public void Record(string group, string choice, float amount = 1f)
        {
            string key = group + ":" + choice;
            Counts.TryGetValue(key, out float c);
            Counts[key] = c + amount;
        }

        /// <summary>Share of this choice within its group, smoothed so that one observation proves little.</summary>
        public float Share(string group, string choice, int optionCount = 3)
        {
            float total = 0f;
            string prefix = group + ":";
            foreach (KeyValuePair<string, float> c in Counts)
                if (c.Key.StartsWith(prefix, StringComparison.Ordinal)) total += c.Value;
            Counts.TryGetValue(prefix + choice, out float mine);
            return (mine + 1f) / (total + optionCount);
        }

        public void Decay(float minutes)
        {
            float k = MathK.HalfLife(minutes, HalfLifeMinutes);
            foreach (string key in Counts.Keys.ToList()) Counts[key] *= k;
        }

        public void Import(Dictionary<string, float> counts) => Counts = counts ?? new Dictionary<string, float>();
    }
}
