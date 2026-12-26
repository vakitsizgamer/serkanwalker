using System;
using System.Collections.Generic;

namespace SonKayit.Core
{
    /// <summary>
    /// Learned gut feelings about people, places and things. This layer survives even when the event that caused it
    /// is forgotten: Hasan may lose the conversation, but he keeps the feeling it left.
    /// </summary>
    public sealed class EmotionalMemory
    {
        public sealed class Association
        {
            public string Cue = "";
            public Emotion Kind;
            public float Strength;
        }

        public List<Association> Items { get; private set; } = new List<Association>();

        public void Learn(string cue, Emotion kind, float intensity)
        {
            if (string.IsNullOrEmpty(cue) || intensity < 0.05f) return;
            Association a = Items.Find(x => x.Cue == cue && x.Kind == kind);
            if (a == null) Items.Add(a = new Association { Cue = cue, Kind = kind });
            a.Strength = MathK.Clamp01(a.Strength + (intensity - a.Strength * 0.3f) * 0.35f);
        }

        public float Strength(string cue, Emotion kind) => Items.Find(x => x.Cue == cue && x.Kind == kind)?.Strength ?? 0f;

        /// <summary>Meeting the cue again re-awakens part of the feeling, and exposure without consequence slowly weakens it.</summary>
        public void Encounter(string cue, EmotionModel emotions, float exposure = 1f)
        {
            foreach (Association a in Items)
            {
                if (a.Cue != cue) continue;
                emotions.Stimulate(a.Kind, a.Strength * 0.35f * exposure);
                a.Strength *= 1f - 0.03f * exposure;
            }
            Items.RemoveAll(a => a.Strength < 0.03f);
        }

        public void Import(List<Association> items) => Items = items ?? new List<Association>();
    }
}
