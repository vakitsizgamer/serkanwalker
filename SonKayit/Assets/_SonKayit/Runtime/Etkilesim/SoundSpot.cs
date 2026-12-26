using System.Collections.Generic;
using UnityEngine;

namespace SonKayit
{
    /// <summary>A place sound comes from: a ceiling speaker for YANKI, or a scene prop such as the lift.</summary>
    public sealed class SoundSpot : MonoBehaviour
    {
        public static readonly List<SoundSpot> All = new List<SoundSpot>();
        [SerializeField] private string _id = "hoparlor";
        public string Id => _id;
        public void Configure(string id) => _id = id;
        private void OnEnable() => All.Add(this);
        private void OnDisable() => All.Remove(this);

        public static Transform Nearest(string id, Vector3 point)
        {
            Transform best = null;
            float d = float.MaxValue;
            foreach (SoundSpot s in All)
            {
                if (s._id != id) continue;
                float q = (s.transform.position - point).sqrMagnitude;
                if (q < d) { d = q; best = s.transform; }
            }
            return best;
        }
    }
}
