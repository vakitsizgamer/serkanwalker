using System;
using System.Collections.Generic;

namespace SonKayit.Core
{
    public enum Emotion
    {
        Fear, Happiness, Sadness, Anger, Curiosity, Suspicion, Confusion, Trust,
        Distrust, Jealousy, Relief, Anxiety, Grief, Frustration, Compassion
    }

    public struct EmotionImpulse
    {
        public Emotion Kind;
        public float Amount;
        public EmotionImpulse(Emotion kind, float amount) { Kind = kind; Amount = amount; }
    }

    public sealed class EmotionState
    {
        public float[] Current = new float[EmotionModel.Count];
        public float[] Target = new float[EmotionModel.Count];
    }

    /// <summary>
    /// Emotions have a felt value (Current) that chases a stimulated value (Target) at a limited speed, while
    /// Target itself decays to a personality baseline. An event therefore never flips a face from calm to rage in one frame.
    /// </summary>
    public sealed class EmotionModel
    {
        public static readonly int Count = Enum.GetValues(typeof(Emotion)).Length;

        // Half-life in seconds of the stimulated value. Shock fades in a minute, grief takes hours.
        private static readonly float[] HalfLives =
        {
            45f, 120f, 600f, 150f, 90f, 420f, 60f, 1800f, 1800f, 900f, 60f, 300f, 7200f, 180f, 240f
        };
        private static readonly float[] ValenceWeights =
        {
            -0.8f, 1f, -0.8f, -0.9f, 0.3f, -0.4f, -0.2f, 0.6f, -0.6f, -0.6f, 0.7f, -0.6f, -1f, -0.6f, 0.4f
        };
        private static readonly float[] ArousalWeights =
        {
            1f, 0.4f, -0.4f, 0.9f, 0.4f, 0.4f, 0.3f, -0.1f, 0.2f, 0.5f, -0.5f, 0.8f, -0.3f, 0.6f, 0.1f
        };
        // Stimulating the first emotion pulls the second one's target down.
        private static readonly (Emotion from, Emotion to, float strength)[] Opposition =
        {
            (Emotion.Relief, Emotion.Fear, 0.8f), (Emotion.Relief, Emotion.Anxiety, 0.8f),
            (Emotion.Trust, Emotion.Distrust, 0.6f), (Emotion.Distrust, Emotion.Trust, 0.7f),
            (Emotion.Trust, Emotion.Suspicion, 0.4f), (Emotion.Happiness, Emotion.Sadness, 0.5f),
            (Emotion.Fear, Emotion.Happiness, 0.6f), (Emotion.Grief, Emotion.Happiness, 0.8f),
            (Emotion.Compassion, Emotion.Anger, 0.5f), (Emotion.Anger, Emotion.Compassion, 0.4f)
        };

        private readonly float[] _current = new float[Count];
        private readonly float[] _target = new float[Count];
        private readonly float[] _baseline = new float[Count];
        private readonly float _speed;
        private readonly float _reactivity;

        public EmotionModel(Personality p)
        {
            _reactivity = MathK.Lerp(1.3f, 0.7f, p.Stability);
            _speed = MathK.Lerp(0.55f, 0.25f, p.Stability);
            _baseline[(int)Emotion.Curiosity] = 0.25f * p.Openness;
            _baseline[(int)Emotion.Suspicion] = 0.35f * p.Suspicion;
            _baseline[(int)Emotion.Anxiety] = 0.25f * (1f - p.Stability);
            _baseline[(int)Emotion.Compassion] = 0.2f * p.Agreeableness;
            _baseline[(int)Emotion.Trust] = 0.2f * p.Agreeableness;
            Array.Copy(_baseline, _current, Count);
            Array.Copy(_baseline, _target, Count);
        }

        public float this[Emotion e] => _current[(int)e];
        public float Baseline(Emotion e) => _baseline[(int)e];

        public float Valence => Weighted(ValenceWeights);
        public float Arousal => Weighted(ArousalWeights);
        /// <summary>0..1. High stress makes characters choose worse options and speak less fluently.</summary>
        public float Stress => MathK.Clamp01(this[Emotion.Fear] * 0.6f + this[Emotion.Anxiety] * 0.5f + this[Emotion.Anger] * 0.3f);

        public void Stimulate(Emotion kind, float amount)
        {
            int i = (int)kind;
            if (amount >= 0f) _target[i] = MathK.Combine01(_target[i], amount * _reactivity);
            else _target[i] = Math.Max(_baseline[i] * 0.5f, _target[i] + amount * _reactivity);
            if (amount <= 0f) return;
            foreach (var (from, to, strength) in Opposition)
                if (from == kind) _target[(int)to] *= 1f - MathK.Clamp01(amount * strength);
        }

        public void Stimulate(IEnumerable<EmotionImpulse> impulses)
        {
            foreach (EmotionImpulse i in impulses) Stimulate(i.Kind, i.Amount);
        }

        public void Tick(float seconds)
        {
            if (seconds <= 0f) return;
            // Long skips (chapter breaks, off-screen time) are integrated in slices so rise and decay stay balanced.
            int steps = Math.Min(64, Math.Max(1, (int)Math.Ceiling(seconds / 0.5f)));
            float dt = seconds / steps;
            for (int s = 0; s < steps; s++)
                for (int i = 0; i < Count; i++)
                {
                    _target[i] = _baseline[i] + (_target[i] - _baseline[i]) * MathK.HalfLife(dt, HalfLives[i]);
                    _current[i] = MathK.MoveTowards(_current[i], _target[i], _speed * dt);
                }
        }

        /// <summary>Strongest emotion above its own baseline, or null when the character is calm.</summary>
        public Emotion? Dominant(float threshold = 0.18f)
        {
            int best = -1;
            float bestValue = threshold;
            for (int i = 0; i < Count; i++)
            {
                float v = _current[i] - _baseline[i];
                if (v > bestValue) { bestValue = v; best = i; }
            }
            return best < 0 ? (Emotion?)null : (Emotion)best;
        }

        public EmotionState Export()
        {
            var s = new EmotionState();
            Array.Copy(_current, s.Current, Count);
            Array.Copy(_target, s.Target, Count);
            return s;
        }

        public void Import(EmotionState s)
        {
            if (s?.Current == null || s.Target == null || s.Current.Length != Count || s.Target.Length != Count) return;
            for (int i = 0; i < Count; i++)
            {
                _current[i] = MathK.Clamp01(s.Current[i]);
                _target[i] = MathK.Clamp01(s.Target[i]);
            }
        }

        private float Weighted(float[] weights)
        {
            float sum = 0f;
            for (int i = 0; i < Count; i++) sum += _current[i] * weights[i];
            return MathK.Clamp(sum, -1f, 1f);
        }
    }
}
