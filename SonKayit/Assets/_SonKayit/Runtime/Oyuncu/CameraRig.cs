using UnityEngine;

namespace SonKayit
{
    /// <summary>
    /// Third-person camera over the right shoulder. It moves in front of walls instead of through them, frames two people in
    /// conversation, and can be lent to a scene. Runs after the characters have moved.
    /// </summary>
    [DefaultExecutionOrder(100), RequireComponent(typeof(Camera))]
    public sealed class CameraRig : MonoBehaviour
    {
        private const float Distance = 2.15f, CrouchDistance = 1.7f, Shoulder = 0.42f, ProbeRadius = 0.16f;

        [SerializeField] private PlayerController _player;
        [SerializeField] private LayerMask _solid = ~0;

        private Camera _camera;
        private float _pitch = 8f, _distance = Distance, _fov = 55f, _shake, _nearSide = 1f;
        private Vector3 _pivot;
        private Transform _talkTo;
        private Transform _shot;

        public float Yaw { get; private set; }

        private void Awake()
        {
            _camera = GetComponent<Camera>();
            _player.Camera = this;
            _pivot = _player.Eyes;
        }

        public void Snap(float yaw) { Yaw = yaw; _pitch = 8f; _pivot = _player.Eyes; }
        /// <param name="head">Head of the person spoken to, or null to return to the player.</param>
        public void Frame(Transform head) => _talkTo = head;
        /// <summary>Holds the camera at a fixed place for a scene. Null gives it back.</summary>
        public void Hold(Transform shot) => _shot = shot;
        public void Shake(float amount) { if (!GameApp.Instance.Settings.ReducedMotion) _shake = Mathf.Max(_shake, amount); }

        private void LateUpdate()
        {
            float dt = Time.deltaTime;
            GameInput input = GameApp.Instance.Input;
            if (input.Enabled && dt > 0f)
            {
                Vector2 look = input.LookDegrees(dt);
                Yaw = Mathf.Repeat(Yaw + look.x, 360f);
                _pitch = Mathf.Clamp(_pitch - look.y, -55f, 65f);
            }

            if (_shot != null) { transform.SetPositionAndRotation(_shot.position, _shot.rotation); _camera.fieldOfView = 50f; return; }
            if (_talkTo != null) { FrameTalk(dt); return; }

            // The pivot trails slightly so steps and stops feel soft; vertical motion is damped more than horizontal.
            Vector3 eyes = _player.Eyes;
            _pivot.x = Mathf.Lerp(_pivot.x, eyes.x, 1f - Mathf.Exp(-16f * dt));
            _pivot.z = Mathf.Lerp(_pivot.z, eyes.z, 1f - Mathf.Exp(-16f * dt));
            _pivot.y = Mathf.Lerp(_pivot.y, eyes.y, 1f - Mathf.Exp(-8f * dt));
            Quaternion rotation = Quaternion.Euler(_pitch, Yaw, 0f);
            Vector3 shoulder = rotation * Vector3.right * Shoulder;
            Vector3 anchor = _pivot;
            if (Physics.SphereCast(_pivot, ProbeRadius, shoulder.normalized, out RaycastHit side, Shoulder, _solid, QueryTriggerInteraction.Ignore)) anchor += shoulder.normalized * Mathf.Max(0f, side.distance - 0.02f);
            else anchor += shoulder;
            float wanted = _player.Crouching ? CrouchDistance : Distance;
            if (Physics.SphereCast(anchor, ProbeRadius, rotation * Vector3.back, out RaycastHit hit, wanted, _solid, QueryTriggerInteraction.Ignore)) wanted = hit.distance;
            // Pull in at once, ease back out.
            _distance = wanted < _distance ? wanted : Mathf.MoveTowards(_distance, wanted, 2.5f * dt);
            Vector3 position = anchor + rotation * Vector3.back * _distance;
            if (_shake > 0.001f)
            {
                float t = Time.time * 23f;
                position += rotation * new Vector3(Mathf.PerlinNoise(t, 0f) - 0.5f, Mathf.PerlinNoise(0f, t) - 0.5f, 0f) * (_shake * 0.12f);
                _shake = Mathf.MoveTowards(_shake, 0f, dt * 0.6f);
            }
            transform.SetPositionAndRotation(position, rotation);
            bool running = _player.PlanarSpeed > 2.6f && !GameApp.Instance.Settings.ReducedMotion;
            _fov = Mathf.Lerp(_fov, running ? 60f : 55f, 1f - Mathf.Exp(-4f * dt));
            _camera.fieldOfView = _fov;
        }

        /// <summary>Over the player's shoulder toward the other face. Picks the side with more room.</summary>
        private void FrameTalk(float dt)
        {
            Vector3 from = _player.Eyes, to = _talkTo.position;
            Vector3 line = Vector3.ProjectOnPlane(to - from, Vector3.up);
            if (line.sqrMagnitude < 0.01f) return;
            Vector3 dir = line.normalized, right = Vector3.Cross(Vector3.up, dir);
            if (Physics.SphereCast(from, ProbeRadius, right * _nearSide, out RaycastHit wall, 0.6f, _solid, QueryTriggerInteraction.Ignore) && wall.distance < 0.35f) _nearSide = -_nearSide;
            Vector3 want = from - dir * 0.55f + right * (0.42f * _nearSide) + Vector3.up * 0.08f;
            Vector3 back = want - from;
            if (Physics.SphereCast(from, ProbeRadius, back.normalized, out RaycastHit hit, back.magnitude, _solid, QueryTriggerInteraction.Ignore)) want = from + back.normalized * hit.distance;
            float k = 1f - Mathf.Exp(-5f * dt);
            transform.position = Vector3.Lerp(transform.position, want, k);
            transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(Vector3.Lerp(to, from, 0.12f) + Vector3.down * 0.06f - transform.position), k);
            _camera.fieldOfView = Mathf.Lerp(_camera.fieldOfView, 42f, k);
            Yaw = Quaternion.LookRotation(dir).eulerAngles.y;
            _pivot = _player.Eyes;
            _distance = 0.6f;
        }
    }
}
