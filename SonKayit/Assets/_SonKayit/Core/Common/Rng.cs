using System;
using System.Collections.Generic;

namespace SonKayit.Core
{
    /// <summary>Deterministic, serialisable random source (xorshift64*). Same seed and state give the same run.</summary>
    public sealed class Rng
    {
        public ulong State { get; set; }

        public Rng(ulong seed) => State = seed == 0 ? 0x9E3779B97F4A7C15UL : seed;

        public ulong NextULong()
        {
            ulong x = State;
            x ^= x >> 12;
            x ^= x << 25;
            x ^= x >> 27;
            State = x;
            return x * 0x2545F4914F6CDD1DUL;
        }

        /// <summary>0 inclusive, 1 exclusive.</summary>
        public float Value() => (NextULong() >> 40) / 16777216f;
        public float Range(float min, float max) => min + (max - min) * Value();
        public int Range(int minInclusive, int maxExclusive)
        {
            if (maxExclusive <= minInclusive) return minInclusive;
            return minInclusive + (int)(NextULong() % (ulong)(maxExclusive - minInclusive));
        }
        public bool Chance(float probability) => Value() < probability;

        public int WeightedIndex(IReadOnlyList<float> weights)
        {
            float total = 0f;
            for (int i = 0; i < weights.Count; i++) total += Math.Max(0f, weights[i]);
            if (total <= 0f) return -1;
            float roll = Value() * total;
            for (int i = 0; i < weights.Count; i++)
            {
                roll -= Math.Max(0f, weights[i]);
                if (roll < 0f) return i;
            }
            return weights.Count - 1;
        }

        /// <summary>Stable FNV-1a hash. string.GetHashCode is randomised per process and must not seed saves.</summary>
        public static ulong Hash(string text)
        {
            ulong h = 14695981039346656037UL;
            foreach (char c in text) { h ^= c; h *= 1099511628211UL; }
            return h;
        }
    }
}
