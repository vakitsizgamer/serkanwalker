using System.Collections.Generic;
using UnityEngine;

namespace SonKayit
{
    public enum BodyPose { Stand = 0, Sit = 1, Lie = 2 }

    /// <summary>Where a character stands, sits or lies for an activity. Characters pick the best free one in their place.</summary>
    public sealed class ActivitySpot : MonoBehaviour
    {
        public static readonly List<ActivitySpot> All = new List<ActivitySpot>();

        [SerializeField] private string _placeId = "";
        [SerializeField] private string _owner = "";
        [Tooltip("Action ids this spot suits, for example \"uyu\". Empty = anything.")]
        [SerializeField] private string[] _actions = System.Array.Empty<string>();
        [SerializeField] private BodyPose _pose;
        [Tooltip("Point on the walkable floor from which the character enters the pose.")]
        [SerializeField] private Vector3 _approach;

        public string PlaceId => _placeId;
        public BodyPose Pose => _pose;
        public Vector3 Approach => transform.TransformPoint(_approach);
        public NpcBody User { get; set; }

        public void Configure(string place, string owner, string[] actions, BodyPose pose, Vector3 approach)
        {
            _placeId = place; _owner = owner; _actions = actions; _pose = pose; _approach = approach;
        }

        private void OnEnable() => All.Add(this);
        private void OnDisable() => All.Remove(this);

        /// <summary>Negative = not usable.</summary>
        private float Fit(NpcBody who, string action)
        {
            if (User != null && User != who) return -1f;
            if (_owner.Length > 0 && _owner != who.MindId) return -1f;
            bool named = System.Array.IndexOf(_actions, action) >= 0;
            if (_actions.Length > 0 && !named) return -1f;
            return (named ? 2f : 0.5f) + (_owner.Length > 0 ? 1f : 0f);
        }

        /// <summary>The next spot in the scene for the same activity, or null if this is the only one.</summary>
        public static ActivitySpot Next(ActivitySpot now, NpcBody who, string action)
        {
            int from = All.IndexOf(now);
            for (int i = 1; i < All.Count; i++)
            {
                ActivitySpot s = All[(from + i) % All.Count];
                if (s._placeId == now._placeId && System.Array.IndexOf(s._actions, action) >= 0 && s.Fit(who, action) > 0f) return s;
            }
            return null;
        }

        public static ActivitySpot Best(NpcBody who, string place, string action)
        {
            ActivitySpot best = null;
            float score = -0.5f;
            foreach (ActivitySpot s in All)
            {
                if (s._placeId != place) continue;
                float f = s.Fit(who, action);
                if (f > score) { best = s; score = f; }
            }
            return best;
        }
    }
}
