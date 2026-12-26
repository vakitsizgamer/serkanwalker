namespace SonKayit.Core
{
    /// <summary>AI budget per hardware tier. The behaviour rules are the same on every tier; only depth and frequency change.</summary>
    public sealed class QualityProfile
    {
        public string Id = "pc_yuksek";
        public int WorkingMemoryCapacity = 7;
        public int EpisodicCapacity = 400;
        public int LongTermCapacity = 300;
        public float DecisionIntervalSeconds = 0.5f;
        public float OffscreenDecisionIntervalSeconds = 5f;
        public int PlannerNodeLimit = 600;
        public int MaxMindsPerTick = 8;
        public bool AllowRemoteDialogue = true;

        public static QualityProfile PcHigh() => new QualityProfile();

        public static QualityProfile Android() => new QualityProfile
        {
            Id = "android",
            WorkingMemoryCapacity = 5,
            EpisodicCapacity = 120,
            LongTermCapacity = 150,
            DecisionIntervalSeconds = 1f,
            OffscreenDecisionIntervalSeconds = 15f,
            PlannerNodeLimit = 150,
            MaxMindsPerTick = 2,
            AllowRemoteDialogue = false
        };
    }
}
