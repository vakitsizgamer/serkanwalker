using System;

namespace SonKayit.Core
{
    /// <summary>
    /// Keeps the frame rate steady by changing render scale slowly, and backs off further when a phone gets hot.
    /// Raising is slower than lowering, and a dead band stops the image from pulsing between two sizes.
    /// </summary>
    public sealed class PerformanceGovernor
    {
        public float MinScale = 0.6f, MaxScale = 1f;
        public float TargetFrameMs = 33.3f;
        public float Scale { get; private set; } = 1f;
        /// <summary>0 cool, 1 throttling. Supplied by the platform layer.</summary>
        public float Heat { get; set; }
        private float _average, _sinceChange;

        public PerformanceGovernor(float targetFps) => TargetFrameMs = 1000f / targetFps;

        /// <returns>True when Scale changed and must be applied.</returns>
        public bool Tick(float frameMs, float dt)
        {
            // Loading hitches say nothing about rendering load.
            if (frameMs > TargetFrameMs * 6f) return false;
            _average = _average <= 0f ? frameMs : MathK.Lerp(_average, frameMs, MathK.Clamp01(dt * 1.5f));
            _sinceChange += dt;
            float ceiling = MathK.Lerp(MaxScale, Math.Max(MinScale, MaxScale * 0.75f), MathK.Clamp01((Heat - 0.5f) * 2f));
            float next = Scale;
            if (Scale > ceiling) next = Math.Max(ceiling, Scale - 0.05f);
            else if (_average > TargetFrameMs * 1.12f && _sinceChange > 1f) next = Scale - 0.05f;
            else if (_average < TargetFrameMs * 0.8f && _sinceChange > 6f) next = Scale + 0.05f;
            next = MathK.Clamp(next, MinScale, Math.Max(MinScale, ceiling));
            if (Math.Abs(next - Scale) < 0.001f || Scale > ceiling && _sinceChange < 1f) return false;
            Scale = next;
            _sinceChange = 0f;
            return true;
        }
    }
}
