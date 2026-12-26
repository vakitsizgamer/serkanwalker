using System.Collections.Generic;
using UnityEngine;

namespace SonKayit
{
    /// <summary>
    /// A lamp fed by the facility. As the Matrix loses records its light becomes unsteady, which shows the price of reading long
    /// before anyone explains it. With "reduced flashes" on, the lamp dims smoothly instead of flickering.
    /// </summary>
    public sealed class FacilityLight : MonoBehaviour
    {
        public static readonly List<FacilityLight> All = new List<FacilityLight>();

        [SerializeField] private Light _light;
        [Range(0f, 1f), SerializeField] private float _nerves = 0.5f;

        private float _full, _seed, _burst;

        public void Configure(Light light, float nerves) { _light = light; _nerves = nerves; }

        private void Awake() { if (_light != null) _full = _light.intensity; _seed = Random.value * 100f; }
        private void OnEnable() => All.Add(this);
        private void OnDisable() => All.Remove(this);

        public static void FlickerNear(Vector3 point, float radius, float seconds)
        {
            foreach (FacilityLight l in All) if ((l.transform.position - point).sqrMagnitude < radius * radius) l._burst = seconds;
        }

        private void Update()
        {
            if (_light == null || GameApp.Instance.Model == null) return;
            float weakness = (1f - GameApp.Instance.Model.Story.Integrity) * _nerves;
            if (_burst > 0f) { _burst -= Time.deltaTime; weakness = Mathf.Max(weakness, 0.8f); }
            if (GameApp.Instance.Settings.ReducedFlashes) { _light.intensity = _full * (1f - 0.35f * weakness); return; }
            float slow = Mathf.PerlinNoise(_seed, Time.time * 0.7f), fast = Mathf.PerlinNoise(_seed + 7f, Time.time * 14f);
            float drop = slow < weakness * 0.75f ? fast : 1f;
            _light.intensity = _full * Mathf.Lerp(1f, Mathf.Clamp01(0.25f + drop), Mathf.Clamp01(weakness * 1.6f));
        }
    }
}
