using System;

namespace SonKayit.Core
{
    /// <summary>Small math helpers so the core does not depend on UnityEngine.</summary>
    public static class MathK
    {
        public static float Clamp(float v, float min, float max) => v < min ? min : v > max ? max : v;
        public static float Clamp01(float v) => Clamp(v, 0f, 1f);
        public static float Lerp(float a, float b, float t) => a + (b - a) * Clamp01(t);

        public static float MoveTowards(float current, float target, float maxDelta)
        {
            if (Math.Abs(target - current) <= maxDelta) return target;
            return current + Math.Sign(target - current) * maxDelta;
        }

        /// <summary>Fraction that remains after <paramref name="elapsed"/> given a half-life.</summary>
        public static float HalfLife(float elapsed, float halfLife) =>
            halfLife <= 0f ? 0f : (float)Math.Pow(0.5, elapsed / halfLife);

        /// <summary>Probabilistic OR: combines two 0..1 intensities without ever passing 1.</summary>
        public static float Combine01(float a, float b) => 1f - (1f - Clamp01(a)) * (1f - Clamp01(b));
    }
}
