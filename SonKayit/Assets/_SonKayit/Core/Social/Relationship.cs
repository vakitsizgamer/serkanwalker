using System;
using System.Collections.Generic;

namespace SonKayit.Core
{
    public enum RelationshipStage { Hostile, Wary, Distant, Acquainted, Close, Confidant }

    public sealed class RelationshipChange
    {
        public double Time;
        public string Reason = "";
        public float TrustDelta;
        public float TrustAfter;
    }

    /// <summary>One-directional: how <see cref="From"/> feels about <see cref="To"/>. 0.5 is neutral for the first three.</summary>
    public sealed class Relationship
    {
        public const int HistoryLimit = 24;

        public string From = "";
        public string To = "";
        public float Trust = 0.5f;
        public float Affection = 0.5f;
        public float Respect = 0.5f;
        public float Fear;
        public float Suspicion;
        public List<RelationshipChange> History = new List<RelationshipChange>();

        public RelationshipStage Stage
        {
            get
            {
                float score = Trust * 0.5f + Affection * 0.35f + Respect * 0.15f - Suspicion * 0.25f - Fear * 0.15f;
                if (score < 0.12f) return RelationshipStage.Hostile;
                if (score < 0.28f) return RelationshipStage.Wary;
                if (score < 0.45f) return RelationshipStage.Distant;
                if (score < 0.60f) return RelationshipStage.Acquainted;
                return score < 0.75f ? RelationshipStage.Close : RelationshipStage.Confidant;
            }
        }

        public void Apply(AppraisalResult a, Personality p, string reason, double time)
        {
            float before = Trust;
            Trust = Shift(Trust, a.TrustDelta, p);
            Affection = Shift(Affection, a.AffectionDelta, p);
            Respect = Shift(Respect, a.RespectDelta, p);
            Fear = MathK.Clamp01(Fear + a.FearDelta);
            Suspicion = MathK.Clamp01(Suspicion + a.SuspicionDelta);
            Record(reason, Trust - before, time);
        }

        public void AdjustTrust(float delta, Personality p, string reason, double time)
        {
            float before = Trust;
            Trust = Shift(Trust, delta, p);
            Record(reason, Trust - before, time);
        }

        /// <summary>Trust is lost faster than it is earned, less so for forgiving people, and it is hard to reach the extremes.</summary>
        private static float Shift(float value, float delta, Personality p)
        {
            if (delta < 0f) return MathK.Clamp01(value + delta * MathK.Lerp(2.0f, 1.1f, p.Forgiveness) * (0.35f + 0.65f * value));
            return MathK.Clamp01(value + delta * (0.35f + 0.65f * (1f - value)));
        }

        private void Record(string reason, float delta, double time)
        {
            if (Math.Abs(delta) < 0.01f) return;
            History.Add(new RelationshipChange { Time = time, Reason = reason, TrustDelta = delta, TrustAfter = Trust });
            if (History.Count > HistoryLimit) History.RemoveAt(0);
        }
    }

    /// <summary>All directed relationships in the facility, including NPC to NPC.</summary>
    public sealed class SocialGraph
    {
        private readonly Dictionary<string, Relationship> _edges = new Dictionary<string, Relationship>();

        public IEnumerable<Relationship> All => _edges.Values;

        public Relationship Get(string from, string to)
        {
            string key = from + ">" + to;
            if (!_edges.TryGetValue(key, out Relationship r))
                _edges[key] = r = new Relationship { From = from, To = to };
            return r;
        }

        public void Seed(CharacterProfile c)
        {
            foreach (RelationshipSeed s in c.Relationships)
            {
                Relationship r = Get(c.Id, s.With);
                r.Trust = s.Trust;
                r.Affection = s.Affection;
                r.Respect = s.Respect;
                r.Fear = s.Fear;
                r.Suspicion = s.Suspicion;
            }
        }

        public void Import(IEnumerable<Relationship> items)
        {
            _edges.Clear();
            foreach (Relationship r in items) _edges[r.From + ">" + r.To] = r;
        }
    }
}
