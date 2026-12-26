using System;
using SonKayit.Core;
using UnityEngine;

namespace SonKayit
{
    /// <summary>Finds what the player means to use: near enough, roughly where the camera looks, and not behind a wall.</summary>
    public sealed class Interactor : MonoBehaviour
    {
        [SerializeField] private PlayerController _player;
        [SerializeField] private LayerMask _solid = ~0;

        private float _nextScan, _held;
        private bool _needsRelease;

        public Interactable Target { get; private set; }
        public InteractionDefinition Offer { get; private set; }
        public NpcBody Person { get; private set; }
        /// <summary>0..1 while the button is held.</summary>
        public float Progress { get; private set; }

        public event Action<Interactable, InteractionDefinition> Used;
        public event Action<NpcBody> TalkRequested;

        private void Update()
        {
            GameApp app = GameApp.Instance;
            if (!app.Input.Enabled) { Clear(); _needsRelease = true; return; }
            if (Time.time >= _nextScan) { _nextScan = Time.time + 0.08f; Scan(app.ModelForScene()); }

            bool pressed = app.Input.InteractHeld;
            if (!pressed) { _needsRelease = false; _held = 0f; Progress = 0f; return; }
            if (_needsRelease) return;
            if (Person != null) { _needsRelease = true; TalkRequested?.Invoke(Person); return; }
            if (Offer == null) return;
            float need = app.Settings.PressInsteadOfHold ? 0f : Offer.Hold;
            _held += Time.deltaTime;
            Progress = need <= 0f ? 1f : Mathf.Clamp01(_held / need);
            if (Progress < 1f) return;
            _needsRelease = true;
            _held = 0f;
            Progress = 0f;
            Interactable used = Target;
            InteractionDefinition offer = Offer;
            Clear();
            _nextScan = Time.time + 0.2f;
            Used?.Invoke(used, offer);
        }

        private void Clear() { Target = null; Offer = null; Person = null; Progress = 0f; }

        private void Scan(GameModel model)
        {
            Interactable before = Target;
            Clear();
            Vector3 chest = _player.Chest;
            Vector3 look = Quaternion.Euler(0f, _player.Camera != null ? _player.Camera.Yaw : transform.eulerAngles.y, 0f) * Vector3.forward;
            float best = float.MaxValue;
            foreach (Interactable i in Interactable.All)
            {
                float s = Score(i.Focus, i.Reach);
                if (s >= best) continue;
                InteractionDefinition offer = i.Offer(model);
                if (offer == null || !Visible(chest, i.Focus, i.transform)) continue;
                best = s; Target = i; Offer = offer;
            }
            foreach (NpcBody n in NpcBody.All)
            {
                float s = Score(n.Head.position, 2.1f) - 0.3f;
                if (s >= best || !model.CanTalk(n.MindId) || !Visible(chest, n.Head.position, n.transform)) continue;
                best = s; Person = n; Target = null; Offer = null;
            }
            if (Target != before) _held = 0f;

            float Score(Vector3 point, float reach)
            {
                Vector3 to = point - chest;
                float height = Mathf.Abs(to.y);
                to.y = 0f;
                float distance = to.magnitude;
                if (distance > reach || height > 1.5f) return float.MaxValue;
                float angle = distance < 0.3f ? 0f : Vector3.Angle(look, to);
                return angle > 75f ? float.MaxValue : distance + angle * 0.018f;
            }
        }

        private bool Visible(Vector3 from, Vector3 to, Transform target)
        {
            if (!Physics.Linecast(from, to, out RaycastHit hit, _solid, QueryTriggerInteraction.Ignore)) return true;
            // Things mounted in walls sit at the surface, so a hit right next to them still counts as seen.
            return hit.transform.IsChildOf(target) || target.IsChildOf(hit.transform) || (hit.point - to).sqrMagnitude < 0.09f;
        }
    }
}
