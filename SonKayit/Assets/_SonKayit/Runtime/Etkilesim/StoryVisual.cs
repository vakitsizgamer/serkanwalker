using SonKayit.Core;
using UnityEngine;

namespace SonKayit
{
    public enum VisualMode { Show, Hide, Turn, Slide, Light, Bleach }

    /// <summary>
    /// Shows story state in the room: an opened door, a lamp that came on, a crystal that lost its colour. The look is derived
    /// from the state each time it changes, so a loaded game always looks right without replaying events.
    /// </summary>
    public sealed class StoryVisual : MonoBehaviour
    {
        private static readonly int BaseColor = Shader.PropertyToID("_BaseColor"), Emission = Shader.PropertyToID("_EmissionColor");

        [SerializeField] private string _when = "";
        [SerializeField] private VisualMode _mode;
        [Tooltip("Turn: degrees around the local axis. Slide: metres along it.")]
        [SerializeField] private Vector3 _amount;
        [SerializeField] private float _seconds = 1.2f;
        [SerializeField] private string _sound = "";

        private Condition _condition;
        private GameModel _model;
        private float _value, _target = -1f, _lightFull;
        private Quaternion _rotation;
        private Vector3 _position;
        private Light _light;
        private Renderer[] _renderers;
        private Color _colour, _glow;
        private MaterialPropertyBlock _block;
        private Collider[] _colliders;
        private UnityEngine.AI.NavMeshObstacle _obstacle;

        public void Configure(string when, VisualMode mode, Vector3 amount, float seconds, string sound)
        {
            _when = when; _mode = mode; _amount = amount; _seconds = seconds; _sound = sound;
        }

        private void Start()
        {
            _model = GameApp.Instance.ModelForScene();
            _condition = Condition.Parse(_when);
            _rotation = transform.localRotation;
            _position = transform.localPosition;
            _light = GetComponentInChildren<Light>(true);
            if (_light != null) _lightFull = _light.intensity;
            _renderers = GetComponentsInChildren<Renderer>(true);
            _colliders = GetComponentsInChildren<Collider>(true);
            _obstacle = GetComponentInChildren<UnityEngine.AI.NavMeshObstacle>(true);
            _block = new MaterialPropertyBlock();
            if (_renderers.Length > 0 && _renderers[0].sharedMaterial != null)
            {
                Material m = _renderers[0].sharedMaterial;
                _colour = m.HasProperty(BaseColor) ? m.GetColor(BaseColor) : Color.white;
                _glow = m.HasProperty(Emission) ? m.GetColor(Emission) : Color.black;
            }
            _model.Story.Changed += OnStoryChanged;
            Evaluate(instant: true);
        }

        private void OnDestroy() { if (_model != null) _model.Story.Changed -= OnStoryChanged; }
        private void OnStoryChanged(string _) => Evaluate(instant: false);

        private void Evaluate(bool instant)
        {
            float t = _condition.Test(_model.Story) ? 1f : 0f;
            if (Mathf.Approximately(t, _target)) return;
            _target = t;
            if (instant) { _value = t; Show(); enabled = false; return; }
            if (t > 0f && _sound.Length > 0) GameApp.Instance.Audio.PlayAt(_sound, transform.position);
            enabled = true;
        }

        private void Update()
        {
            _value = Mathf.MoveTowards(_value, _target, _seconds <= 0f ? 1f : Time.deltaTime / _seconds);
            Show();
            if (Mathf.Approximately(_value, _target)) enabled = false;
        }

        private void Show()
        {
            float k = _value * _value * (3f - 2f * _value);
            switch (_mode)
            {
                case VisualMode.Show: SetVisible(_target > 0.5f); break;
                case VisualMode.Hide: SetVisible(_target < 0.5f); break;
                case VisualMode.Turn: transform.localRotation = _rotation * Quaternion.Euler(_amount * k); OpenPassage(); break;
                case VisualMode.Slide: transform.localPosition = _position + _rotation * _amount * k; OpenPassage(); break;
                case VisualMode.Light:
                    if (_light != null) { _light.intensity = _lightFull * k; _light.enabled = k > 0.001f; }
                    Tint(Color.white, Color.Lerp(Color.black, _glow, k), false);
                    break;
                // Purple halite turns white and stops glowing when its record has been read.
                case VisualMode.Bleach: Tint(Color.Lerp(_colour, new Color(0.93f, 0.93f, 0.9f, _colour.a), k), _glow * (1f - k), true); break;
            }
        }

        private void OpenPassage() { if (_obstacle != null) _obstacle.enabled = _value < 0.5f; }

        private void SetVisible(bool on)
        {
            foreach (Renderer r in _renderers) r.enabled = on;
            foreach (Collider c in _colliders) c.enabled = on;
            if (_light != null) _light.enabled = on;
        }

        private void Tint(Color colour, Color glow, bool changeBase)
        {
            foreach (Renderer r in _renderers)
            {
                r.GetPropertyBlock(_block);
                if (changeBase) _block.SetColor(BaseColor, colour);
                _block.SetColor(Emission, glow);
                r.SetPropertyBlock(_block);
            }
        }
    }
}
