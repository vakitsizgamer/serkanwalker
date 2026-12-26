using System.Collections.Generic;

namespace SonKayit.Core
{
    public enum EventKind
    {
        SmallTalk, Question, Helped, Harmed, Gift, Comforted, Insulted, Threatened, Apologized,
        Joked, SharedSecret, Lied, LieDiscovered, ToldTruth, PromiseMade, PromiseKept, PromiseBroken,
        ReadEngram, ToldMemory, WroteBack, LoudNoise, StrangeSound, Danger, Death, LightsOut, LightsRestored,
        WaterRising, FoundEvidence, Disappeared, Returned, CoreShutDown
    }

    /// <summary>Something that happened. It carries no verdict: each witness appraises it with their own personality.</summary>
    public sealed class WorldEvent
    {
        public EventKind Kind;
        public string Actor = "";
        public string Target = "";
        public string Place = "";
        public List<string> Tags = new List<string>();
        /// <summary>How big it is, 0..1.</summary>
        public float Magnitude = 0.5f;
        /// <summary>Face-value effect on the target, -1 (harm) .. 1 (benefit).</summary>
        public float Valence;
        /// <summary>0 = obvious, 1 = could mean anything. Ambiguous events are filled in with trust and suspicion.</summary>
        public float Ambiguity = 0.2f;
        public double Time;
        /// <summary>Plain Turkish description, used by logs, the AI Lab and optional language models.</summary>
        public string Summary = "";
        /// <summary>Story-critical memories are never forgotten or pruned.</summary>
        public bool Pinned;

        public WorldEvent() { }

        public WorldEvent(EventKind kind, string actor, string target, float magnitude, params string[] tags)
        {
            Kind = kind;
            Actor = actor;
            Target = target;
            Magnitude = magnitude;
            Tags.AddRange(tags);
            Valence = DefaultValence(kind);
        }

        public static float DefaultValence(EventKind kind)
        {
            switch (kind)
            {
                case EventKind.Helped: case EventKind.PromiseKept: case EventKind.Comforted: return 0.8f;
                case EventKind.Gift: case EventKind.ToldTruth: case EventKind.SharedSecret: case EventKind.ToldMemory: return 0.6f;
                case EventKind.Apologized: case EventKind.LightsRestored: case EventKind.Returned: case EventKind.WroteBack: return 0.5f;
                case EventKind.Joked: case EventKind.PromiseMade: return 0.3f;
                case EventKind.SmallTalk: return 0.1f;
                case EventKind.StrangeSound: case EventKind.LoudNoise: case EventKind.LightsOut: case EventKind.Disappeared: return -0.3f;
                case EventKind.Lied: case EventKind.Insulted: case EventKind.ReadEngram: return -0.5f;
                case EventKind.PromiseBroken: case EventKind.LieDiscovered: case EventKind.Threatened: case EventKind.WaterRising: return -0.7f;
                case EventKind.Harmed: case EventKind.Danger: case EventKind.CoreShutDown: return -0.9f;
                case EventKind.Death: return -1f;
                default: return 0f;
            }
        }
    }
}
