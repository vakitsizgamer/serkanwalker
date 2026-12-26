using System.Collections.Generic;

namespace SonKayit.Core
{
    public enum MemorySource { Witnessed, Told, Inferred }

    public sealed class MemoryRecord
    {
        public int Id;
        public EventKind Kind;
        public string Actor = "";
        public string Target = "";
        public string Place = "";
        public List<string> Tags = new List<string>();
        public string Summary = "";
        public double Time;
        public float Importance;
        public float Valence;
        public Interpretation Interpretation;
        public Emotion? Feeling;
        public float FeelingIntensity;
        public MemorySource Source = MemorySource.Witnessed;
        public string ToldBy = "";
        public float Confidence = 1f;
        public int Recalls;
        public double LastRecall;
        /// <summary>Last time the character mentioned this aloud. Keeps callbacks from repeating.</summary>
        public double LastMentioned = double.NegativeInfinity;
        public bool Pinned;
        public bool LongTerm;

        /// <summary>
        /// Forgetting curve. Stability grows with importance, emotional charge and every recall, so a betrayal
        /// survives for weeks while small talk is gone by the next morning.
        /// </summary>
        public float Retention(double now, float impairment)
        {
            if (Pinned) return 1f;
            double hours = System.Math.Max(0.0, now - System.Math.Max(Time, LastRecall)) / 60.0;
            double stability = 6.0 * (1.0 + 10.0 * Importance * Importance) * (1.0 + 0.8 * Recalls) * (1.0 + FeelingIntensity);
            if (LongTerm) stability *= 12.0;
            stability *= 1.0 - 0.9 * MathK.Clamp01(impairment);
            return (float)System.Math.Exp(-hours / stability);
        }
    }

    public sealed class MemoryQuery
    {
        public List<string> Tags = new List<string>();
        public string Actor = "";
        public string About = "";
        public string Place = "";
        public EventKind? Kind;
        public float MinImportance;
        public double OlderThanMinutes;
        public int Limit = 5;
        /// <summary>Current mood, -1..1. People in a bad mood recall bad things more easily.</summary>
        public float Mood;
    }
}
