using System.Collections.Generic;
using UnityEngine;

namespace SonKayit
{
    /// <summary>
    /// All sound output. Clips are found by name under Resources/Ses, and a missing clip is reported once and then ignored,
    /// so the game stays playable while recordings are still being made.
    /// </summary>
    public sealed class AudioDirector : MonoBehaviour
    {
        private const int Voices = 14;
        private readonly List<AudioSource> _pool = new List<AudioSource>();
        private readonly Dictionary<string, AudioClip> _cache = new Dictionary<string, AudioClip>();
        private readonly HashSet<string> _missing = new HashSet<string>();
        private readonly Dictionary<string, int> _lastStep = new Dictionary<string, int>();
        private GameSettings _settings;
        private AudioSource _ambienceA, _ambienceB, _ui, _music, _speech;
        private string _ambience = "", _musicName = "";
        private float _duck = 1f;
        private int _next;

        /// <summary>True while someone speaks. Ambience steps back a little.</summary>
        public bool SpeechPlaying => _speech.isPlaying;
        public AudioSource Speech => _speech;

        public void Init(GameSettings settings)
        {
            _settings = settings;
            _ambienceA = Source("Ortam A", true);
            _ambienceB = Source("Ortam B", true);
            _music = Source("Müzik", true);
            _ui = Source("Arayüz", false);
            _speech = Source("Konuşma", false);
            for (int i = 0; i < Voices; i++) { AudioSource s = Source("Efekt " + i, false); Spatial(s, 1.2f, 18f); _pool.Add(s); }
            ApplyVolumes();
        }

        private AudioSource Source(string label, bool loop)
        {
            var go = new GameObject(label);
            go.transform.SetParent(transform, false);
            AudioSource s = go.AddComponent<AudioSource>();
            s.playOnAwake = false;
            s.loop = loop;
            return s;
        }

        private static void Spatial(AudioSource s, float min, float max)
        {
            s.spatialBlend = 1f;
            s.rolloffMode = AudioRolloffMode.Logarithmic;
            s.minDistance = min;
            s.maxDistance = max;
            s.dopplerLevel = 0f;
        }

        public void ApplyVolumes() { AudioListener.volume = _settings.Master; _speech.volume = _settings.Voice; _ui.volume = _settings.Effects; }

        public AudioClip Clip(string path, bool report = true)
        {
            if (_cache.TryGetValue(path, out AudioClip c)) return c;
            c = Resources.Load<AudioClip>("Ses/" + path);
            _cache[path] = c;
            if (c == null && report && _missing.Add(path)) Debug.LogWarning("Ses dosyası yok: Resources/Ses/" + path);
            return c;
        }

        public void PlayUI(string name) { AudioClip c = Clip("Arayuz/" + name); if (c != null) _ui.PlayOneShot(c); }

        public void PlayAt(string name, Vector3 position, float volume = 1f)
        {
            AudioClip c = Clip("Efekt/" + name);
            if (c == null) return;
            AudioSource s = _pool[_next++ % _pool.Count];
            s.transform.position = position;
            s.clip = c;
            s.volume = volume * _settings.Effects;
            s.pitch = Random.Range(0.96f, 1.04f);
            s.Play();
        }

        public void Footstep(string surface, Vector3 position, float volume)
        {
            // Four takes per surface, never the same one twice in a row.
            _lastStep.TryGetValue(surface, out int last);
            int take = (last + Random.Range(1, 4)) % 4;
            _lastStep[surface] = take;
            PlayAt("adim_" + surface + "_" + (take + 1), position, volume * 0.6f);
        }

        /// <summary>Speech from a point in the room, or straight to the ears for thoughts, memories and tapes.</summary>
        public float Say(string lineId, Vector3? at, bool filtered)
        {
            _speech.Stop();
            AudioClip c = Clip("Konusma/" + lineId.Replace('.', '_'), report: false);
            if (c == null) return 0f;
            if (at.HasValue) { Spatial(_speech, 2f, 25f); _speech.transform.position = at.Value; } else _speech.spatialBlend = 0f;
            var filter = _speech.GetComponent<AudioHighPassFilter>();
            if (filtered && filter == null) { filter = _speech.gameObject.AddComponent<AudioHighPassFilter>(); filter.cutoffFrequency = 320f; }
            if (filter != null) filter.enabled = filtered;
            _speech.clip = c;
            _speech.volume = _settings.Voice;
            _speech.Play();
            return c.length;
        }

        public void StopSpeech() => _speech.Stop();

        public void SetAmbience(string name)
        {
            if (name == _ambience) return;
            _ambience = name;
            (_ambienceA, _ambienceB) = (_ambienceB, _ambienceA);
            _ambienceA.clip = name.Length > 0 ? Clip("Ortam/" + name) : null;
            _ambienceA.volume = 0f;
            if (_ambienceA.clip != null) _ambienceA.Play();
        }

        public void SetMusic(string name)
        {
            if (name == _musicName) return;
            _musicName = name;
            _music.clip = name.Length > 0 ? Clip("Muzik/" + name) : null;
            _music.volume = 0f;
            if (_music.clip != null) _music.Play(); else _music.Stop();
        }

        private void Update()
        {
            float dt = Time.unscaledDeltaTime;
            _duck = Mathf.MoveTowards(_duck, _speech.isPlaying ? 0.55f : 1f, dt * 1.5f);
            float level = 0.7f * _settings.Effects * _duck;
            _ambienceA.volume = Mathf.MoveTowards(_ambienceA.volume, _ambienceA.clip != null ? level : 0f, dt * 0.5f);
            _ambienceB.volume = Mathf.MoveTowards(_ambienceB.volume, 0f, dt * 0.5f);
            if (_ambienceB.volume <= 0f && _ambienceB.isPlaying) _ambienceB.Stop();
            _music.volume = Mathf.MoveTowards(_music.volume, _music.clip != null ? 0.6f * _settings.Music * _duck : 0f, dt * 0.25f);
        }
    }
}
