using System;
using System.Collections.Generic;

namespace SonKayit.Core
{
    /// <summary>Mouth shapes that can be told apart on a face. Turkish spelling is phonetic, so letters map to shapes directly.</summary>
    public enum Viseme { Rest, Open, Wide, Spread, Round, Pucker, Closed, Teeth, Tongue, Hiss, Back }

    public readonly struct VisemeKey
    {
        public readonly float Time;
        public readonly Viseme Shape;
        public readonly float Weight;
        public VisemeKey(float time, Viseme shape, float weight) { Time = time; Shape = shape; Weight = weight; }
    }

    /// <summary>Lip-sync track built from the written line and stretched to the length of the recording.</summary>
    public sealed class VisemeTrack
    {
        public IReadOnlyList<VisemeKey> Keys { get; }
        public float Length { get; }

        private VisemeTrack(List<VisemeKey> keys, float length) { Keys = keys; Length = length; }

        public static VisemeTrack Build(string text, float length)
        {
            var raw = new List<VisemeKey>();
            float t = 0f;
            foreach (char c in text)
            {
                float pause = SpeechTiming.PauseAfter(c);
                if (pause > 0f) { raw.Add(new VisemeKey(t, Viseme.Rest, 0f)); t += pause; continue; }
                if (!char.IsLetter(c)) continue;
                (Viseme shape, float weight) = ShapeOf(c);
                raw.Add(new VisemeKey(t, shape, weight));
                t += SpeechTiming.IsVowel(c) ? 0.11f : 0.045f;
            }
            raw.Add(new VisemeKey(t, Viseme.Rest, 0f));
            float scale = t > 0f ? length / t : 1f;
            return new VisemeTrack(raw.ConvertAll(k => new VisemeKey(k.Time * scale, k.Shape, k.Weight)), length);
        }

        public static (Viseme, float) ShapeOf(char letter)
        {
            switch (letter == 'I' ? 'ı' : letter == 'İ' ? 'i' : char.ToLowerInvariant(letter))
            {
                case 'a': case 'â': return (Viseme.Open, 0.85f);
                case 'e': return (Viseme.Wide, 0.7f);
                case 'ı': return (Viseme.Spread, 0.45f);
                case 'i': case 'î': return (Viseme.Spread, 0.75f);
                case 'o': case 'ö': return (Viseme.Round, 0.8f);
                case 'u': case 'ü': case 'û': return (Viseme.Pucker, 0.85f);
                case 'm': case 'b': case 'p': return (Viseme.Closed, 1f);
                case 'f': case 'v': return (Viseme.Teeth, 0.8f);
                case 'l': case 'n': case 't': case 'd': case 'r': return (Viseme.Tongue, 0.5f);
                case 's': case 'z': case 'ş': case 'ç': case 'c': case 'j': return (Viseme.Hiss, 0.6f);
                default: return (Viseme.Back, 0.35f);
            }
        }

        /// <summary>Blends the current key into the next one, so the mouth never snaps.</summary>
        public void Sample(float time, float[] weights)
        {
            Array.Clear(weights, 0, weights.Length);
            if (time < 0f || time >= Length || Keys.Count == 0) return;
            int lo = 0, hi = Keys.Count - 1;
            while (lo < hi)
            {
                int mid = (lo + hi + 1) / 2;
                if (Keys[mid].Time <= time) lo = mid; else hi = mid - 1;
            }
            VisemeKey a = Keys[lo], b = Keys[Math.Min(lo + 1, Keys.Count - 1)];
            float span = b.Time - a.Time, k = span <= 0f ? 1f : MathK.Clamp01((time - a.Time) / span);
            k = k * k * (3f - 2f * k);
            weights[(int)a.Shape] += a.Weight * (1f - k);
            weights[(int)b.Shape] += b.Weight * k;
        }
    }
}
