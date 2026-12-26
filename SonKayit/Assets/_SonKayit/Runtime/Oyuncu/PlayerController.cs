using SonKayit.Core;
using UnityEngine;

namespace SonKayit
{
    /// <summary>Walking, running and crouching. Movement is relative to the camera and speeds up and slows down like a body with weight.</summary>
    [RequireComponent(typeof(CharacterController))]
    public sealed class PlayerController : MonoBehaviour
    {
        private const float WalkSpeed = 1.55f, RunSpeed = 3.6f, CrouchSpeed = 0.95f;
        private const float StandHeight = 1.72f, CrouchHeight = 1.15f;
        private static readonly int SpeedId = Animator.StringToHash("Speed"), CrouchId = Animator.StringToHash("Crouch"), PoseId = Animator.StringToHash("Pose");

        [SerializeField] private Animator _animator;
        [SerializeField] private LayerMask _solid = ~0;

        private CharacterController _body;
        private GameInput _input;
        private Vector3 _velocity;
        private float _fall, _stepDistance, _nextNoise;
        private bool _left;

        public CameraRig Camera { get; set; }
        public Animator Animator => _animator;
        public bool Crouching { get; private set; }
        public float PlanarSpeed => new Vector2(_velocity.x, _velocity.z).magnitude;
        public Vector3 Chest => transform.position + Vector3.up * (Crouching ? 0.8f : 1.25f);
        public Vector3 Eyes => transform.position + Vector3.up * (Crouching ? 1.05f : 1.6f);

        /// <summary>A place the body should turn toward, for example the person being talked to.</summary>
        public Transform Facing { get; set; }

        private void Awake()
        {
            _body = GetComponent<CharacterController>();
            _input = GameApp.Instance.Input;
        }

        private void Update()
        {
            float dt = Time.deltaTime;
            if (dt <= 0f) return;
            bool active = _input.Enabled;
            Vector2 stick = active ? _input.Move : Vector2.zero;
            if (active) UpdateCrouch();

            Quaternion yaw = Quaternion.Euler(0f, Camera != null ? Camera.Yaw : transform.eulerAngles.y, 0f);
            Vector3 wish = yaw * new Vector3(stick.x, 0f, stick.y);
            bool running = active && _input.RunHeld && !Crouching && stick.magnitude > 0.5f;
            float speed = Crouching ? CrouchSpeed : running ? RunSpeed : WalkSpeed;
            Vector3 target = wish * speed;
            Vector3 planar = Vector3.MoveTowards(new Vector3(_velocity.x, 0f, _velocity.z), target, (target.sqrMagnitude > 0.01f ? 7f : 10f) * dt);
            _fall = _body.isGrounded ? -2f : _fall - 18f * dt;
            _velocity = planar + Vector3.up * _fall;
            _body.Move(_velocity * dt);

            Vector3 look = planar.sqrMagnitude > 0.04f ? planar : Facing != null ? Vector3.ProjectOnPlane(Facing.position - transform.position, Vector3.up) : Vector3.zero;
            if (look.sqrMagnitude > 0.001f)
                transform.rotation = Quaternion.RotateTowards(transform.rotation, Quaternion.LookRotation(look), (running ? 540f : 400f) * dt);

            if (_animator != null)
            {
                _animator.SetFloat(SpeedId, planar.magnitude, 0.12f, dt);
                _animator.SetBool(CrouchId, Crouching);
            }
            Footsteps(planar.magnitude, running, dt);
        }

        private void UpdateCrouch()
        {
            bool want = _input.CrouchHeld;
            if (!want && Crouching && Physics.SphereCast(transform.position + Vector3.up * 0.4f, _body.radius * 0.9f, Vector3.up, out _, StandHeight - 0.4f - _body.radius, _solid, QueryTriggerInteraction.Ignore))
                want = true; // No headroom.
            if (want != Crouching) Crouching = want;
            _body.height = Mathf.MoveTowards(_body.height, Crouching ? CrouchHeight : StandHeight, 3.5f * Time.deltaTime);
            _body.center = Vector3.up * (_body.height * 0.5f + _body.skinWidth);
        }

        private void Footsteps(float speed, bool running, float dt)
        {
            if (!_body.isGrounded || speed < 0.2f) { _stepDistance = 0f; return; }
            _stepDistance += speed * dt;
            float stride = Crouching ? 0.6f : running ? 1.25f : 0.74f;
            if (_stepDistance < stride) return;
            _stepDistance -= stride;
            _left = !_left;
            string surface = "tuz";
            if (Physics.Raycast(transform.position + Vector3.up * 0.3f, Vector3.down, out RaycastHit hit, 0.8f, _solid, QueryTriggerInteraction.Ignore) && hit.collider.TryGetComponent(out SurfaceTag tag)) surface = tag.Surface;
            GameApp.Instance.Audio.Footstep(surface, transform.position, Crouching ? 0.25f : running ? 1f : 0.55f);

            WorldSimulation world = GameApp.Instance.Model?.World;
            if (!running || world == null || Time.time < _nextNoise) return;
            _nextNoise = Time.time + 5f;
            world.Raise(new WorldEvent(EventKind.StrangeSound, "", "", 0.2f) { Place = world.PlayerPlace, Time = world.Now, Ambiguity = 0.4f, Summary = "Koridorda biri koştu." });
        }

        public void SetPose(int pose) { if (_animator != null) _animator.SetInteger(PoseId, pose); }

        public void Teleport(Vector3 position, float yaw)
        {
            _body.enabled = false;
            transform.SetPositionAndRotation(position, Quaternion.Euler(0f, yaw, 0f));
            _body.enabled = true;
            _velocity = Vector3.zero;
            _fall = 0f;
            if (Camera != null) Camera.Snap(yaw);
        }

        public PlayerSnapshot Snapshot() => new PlayerSnapshot
        {
            Scene = gameObject.scene.name, X = transform.position.x, Y = transform.position.y, Z = transform.position.z, Yaw = transform.eulerAngles.y
        };
    }
}
