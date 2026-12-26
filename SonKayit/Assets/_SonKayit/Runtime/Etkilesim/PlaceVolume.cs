using System.Collections.Generic;
using UnityEngine;

namespace SonKayit
{
    /// <summary>The space that belongs to one place of the world graph, and the spots where people do things in it.</summary>
    public sealed class PlaceVolume : MonoBehaviour
    {
        public static readonly List<PlaceVolume> All = new List<PlaceVolume>();

        [SerializeField] private string _placeId = "";
        [SerializeField] private Vector3 _size = Vector3.one;
        [SerializeField] private string _ambience = "";

        public string PlaceId => _placeId;
        public string Ambience => _ambience;
        public void Configure(string id, Vector3 size, string ambience) { _placeId = id; _size = size; _ambience = ambience; }

        private void OnEnable() => All.Add(this);
        private void OnDisable() => All.Remove(this);

        public bool Contains(Vector3 point)
        {
            Vector3 p = transform.InverseTransformPoint(point);
            return Mathf.Abs(p.x) <= _size.x * 0.5f && Mathf.Abs(p.y) <= _size.y * 0.5f && Mathf.Abs(p.z) <= _size.z * 0.5f;
        }

        public static PlaceVolume At(Vector3 point)
        {
            foreach (PlaceVolume v in All) if (v.Contains(point)) return v;
            return null;
        }

        public static PlaceVolume Find(string id)
        {
            foreach (PlaceVolume v in All) if (v._placeId == id) return v;
            return null;
        }

        private void OnDrawGizmosSelected()
        {
            Gizmos.matrix = transform.localToWorldMatrix;
            Gizmos.color = new Color(0.4f, 0.8f, 1f, 0.5f);
            Gizmos.DrawWireCube(Vector3.zero, _size);
        }
    }
}
