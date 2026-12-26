using System;
using System.Collections.Generic;
using SonKayit.Core;
using UnityEngine;

namespace SonKayit
{
    /// <summary>
    /// Drives the face through the 52 ARKit shape names. Mood, speech and blinks each write to a buffer that is mixed once per
    /// frame, so none of them fights the others over the same shape.
    /// </summary>
    public sealed class FaceShapes
    {
        private static readonly Dictionary<Viseme, (string shape, float weight)[]> Mouth = new Dictionary<Viseme, (string, float)[]>
        {
            [Viseme.Open] = new[] { ("jawOpen", 0.42f), ("mouthLowerDownLeft", 0.18f), ("mouthLowerDownRight", 0.18f) },
            [Viseme.Wide] = new[] { ("jawOpen", 0.24f), ("mouthStretchLeft", 0.25f), ("mouthStretchRight", 0.25f) },
            [Viseme.Spread] = new[] { ("jawOpen", 0.1f), ("mouthSmileLeft", 0.25f), ("mouthSmileRight", 0.25f), ("mouthStretchLeft", 0.15f), ("mouthStretchRight", 0.15f) },
            [Viseme.Round] = new[] { ("jawOpen", 0.26f), ("mouthFunnel", 0.55f) },
            [Viseme.Pucker] = new[] { ("jawOpen", 0.1f), ("mouthPucker", 0.65f), ("mouthFunnel", 0.2f) },
            [Viseme.Closed] = new[] { ("mouthPressLeft", 0.35f), ("mouthPressRight", 0.35f), ("mouthRollLower", 0.2f), ("mouthRollUpper", 0.2f) },
            [Viseme.Teeth] = new[] { ("mouthRollLower", 0.45f), ("mouthUpperUpLeft", 0.2f), ("mouthUpperUpRight", 0.2f), ("jawOpen", 0.05f) },
            [Viseme.Tongue] = new[] { ("jawOpen", 0.16f), ("mouthLowerDownLeft", 0.12f), ("mouthLowerDownRight", 0.12f) },
            [Viseme.Hiss] = new[] { ("jawOpen", 0.05f), ("mouthStretchLeft", 0.2f), ("mouthStretchRight", 0.2f), ("mouthShrugUpper", 0.15f) },
            [Viseme.Back] = new[] { ("jawOpen", 0.14f) }
        };

        private static readonly Dictionary<Emotion, (string shape, float weight)[]> Mood = new Dictionary<Emotion, (string, float)[]>
        {
            [Emotion.Fear] = new[] { ("eyeWideLeft", 0.6f), ("eyeWideRight", 0.6f), ("browInnerUp", 0.7f), ("mouthStretchLeft", 0.25f), ("mouthStretchRight", 0.25f) },
            [Emotion.Happiness] = new[] { ("mouthSmileLeft", 0.55f), ("mouthSmileRight", 0.5f), ("cheekSquintLeft", 0.45f), ("cheekSquintRight", 0.45f), ("eyeSquintLeft", 0.2f), ("eyeSquintRight", 0.2f) },
            [Emotion.Sadness] = new[] { ("browInnerUp", 0.65f), ("mouthFrownLeft", 0.45f), ("mouthFrownRight", 0.45f), ("eyeSquintLeft", 0.15f), ("eyeSquintRight", 0.15f) },
            [Emotion.Anger] = new[] { ("browDownLeft", 0.75f), ("browDownRight", 0.75f), ("noseSneerLeft", 0.25f), ("noseSneerRight", 0.25f), ("mouthPressLeft", 0.35f), ("mouthPressRight", 0.35f) },
            [Emotion.Curiosity] = new[] { ("browOuterUpLeft", 0.45f), ("browInnerUp", 0.2f), ("eyeWideLeft", 0.12f), ("eyeWideRight", 0.12f) },
            [Emotion.Suspicion] = new[] { ("eyeSquintLeft", 0.5f), ("eyeSquintRight", 0.5f), ("browDownLeft", 0.35f), ("browOuterUpRight", 0.3f), ("mouthPressLeft", 0.2f) },
            [Emotion.Confusion] = new[] { ("browInnerUp", 0.35f), ("browDownRight", 0.3f), ("mouthLeft", 0.15f) },
            [Emotion.Trust] = new[] { ("mouthSmileLeft", 0.2f), ("mouthSmileRight", 0.2f), ("browInnerUp", 0.1f) },
            [Emotion.Distrust] = new[] { ("browDownLeft", 0.3f), ("browDownRight", 0.3f), ("mouthFrownLeft", 0.2f), ("mouthFrownRight", 0.2f) },
            [Emotion.Jealousy] = new[] { ("mouthPressLeft", 0.35f), ("mouthPressRight", 0.35f), ("browDownLeft", 0.25f) },
            [Emotion.Relief] = new[] { ("browInnerUp", 0.25f), ("mouthSmileLeft", 0.25f), ("mouthSmileRight", 0.25f), ("eyeBlinkLeft", 0.12f), ("eyeBlinkRight", 0.12f) },
            [Emotion.Anxiety] = new[] { ("browInnerUp", 0.5f), ("mouthPressLeft", 0.3f), ("mouthPressRight", 0.3f), ("eyeWideLeft", 0.2f), ("eyeWideRight", 0.2f) },
            [Emotion.Grief] = new[] { ("browInnerUp", 0.85f), ("mouthFrownLeft", 0.55f), ("mouthFrownRight", 0.55f), ("mouthShrugLower", 0.35f), ("eyeSquintLeft", 0.3f), ("eyeSquintRight", 0.3f) },
            [Emotion.Frustration] = new[] { ("browDownLeft", 0.45f), ("browDownRight", 0.45f), ("mouthPressLeft", 0.4f), ("mouthPressRight", 0.4f) },
            [Emotion.Compassion] = new[] { ("browInnerUp", 0.4f), ("mouthSmileLeft", 0.15f), ("mouthSmileRight", 0.15f) }
        };

        private readonly List<(SkinnedMeshRenderer mesh, int index, string name)> _targets = new List<(SkinnedMeshRenderer, int, string)>();
        private readonly Dictionary<string, float> _mix = new Dictionary<string, float>();
        private readonly float[] _visemes = new float[Enum.GetValues(typeof(Viseme)).Length];

        public bool Exists => _targets.Count > 0;

        public FaceShapes(GameObject body)
        {
            foreach (SkinnedMeshRenderer r in body.GetComponentsInChildren<SkinnedMeshRenderer>(true))
            {
                Mesh m = r.sharedMesh;
                if (m == null) continue;
                for (int i = 0; i < m.blendShapeCount; i++)
                {
                    // FBX prefixes shape names with the mesh name.
                    string n = m.GetBlendShapeName(i);
                    n = n.Substring(n.LastIndexOf('.') + 1);
                    _targets.Add((r, i, n));
                    _mix[n] = 0f;
                }
            }
        }

        public void Begin() { foreach ((_, _, string n) in _targets) _mix[n] = 0f; }

        private void Add(string shape, float w) { if (_mix.TryGetValue(shape, out float v)) _mix[shape] = v + w; }

        public void AddEmotions(EmotionModel e, float strength)
        {
            foreach (KeyValuePair<Emotion, (string, float)[]> m in Mood)
            {
                float excess = Mathf.Clamp01(e[m.Key] - e.Baseline(m.Key) * 0.6f);
                if (excess < 0.05f) continue;
                foreach ((string s, float w) in m.Value) Add(s, w * excess * strength);
            }
        }

        public void AddSpeech(VisemeTrack track, float time, float loudness)
        {
            track.Sample(time, _visemes);
            for (int i = 0; i < _visemes.Length; i++)
                if (_visemes[i] > 0.001f && Mouth.TryGetValue((Viseme)i, out (string, float)[] shapes))
                    foreach ((string s, float w) in shapes) Add(s, w * _visemes[i] * loudness);
        }

        public void AddBlink(float k) { Add("eyeBlinkLeft", k); Add("eyeBlinkRight", k); }

        /// <param name="look">x: right positive, y: up positive, each -1..1.</param>
        public void AddGaze(Vector2 look)
        {
            Add(look.x > 0f ? "eyeLookOutRight" : "eyeLookInRight", Mathf.Abs(look.x));
            Add(look.x > 0f ? "eyeLookInLeft" : "eyeLookOutLeft", Mathf.Abs(look.x));
            Add(look.y > 0f ? "eyeLookUpLeft" : "eyeLookDownLeft", Mathf.Abs(look.y));
            Add(look.y > 0f ? "eyeLookUpRight" : "eyeLookDownRight", Mathf.Abs(look.y));
        }

        public void Commit()
        {
            foreach ((SkinnedMeshRenderer mesh, int index, string name) in _targets) mesh.SetBlendShapeWeight(index, Mathf.Clamp01(_mix[name]) * 100f);
        }
    }
}
