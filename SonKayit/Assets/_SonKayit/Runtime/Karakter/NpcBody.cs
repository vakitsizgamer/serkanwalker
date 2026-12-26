using System.Collections.Generic;
using SonKayit.Core;
using UnityEngine;
using UnityEngine.AI;

namespace SonKayit
{
    /// <summary>
    /// The body of one mind. The mind decides what and where; the body finds a spot, walks there, takes the pose and reports
    /// back when it has really arrived. Nothing here decides anything about the story.
    /// </summary>
    [RequireComponent(typeof(NavMeshAgent), typeof(CharacterPerformer))]
    public sealed class NpcBody : MonoBehaviour
    {
        public static readonly List<NpcBody> All = new List<NpcBody>();
        private static readonly int SpeedId = Animator.StringToHash("Speed"), PoseId = Animator.StringToHash("Pose");

        [SerializeField] private string _mindId = "";
        [SerializeField] private float _walkSpeed = 0.8f;

        private NavMeshAgent _agent;
        private Animator _animator;
        private NpcMind _mind;
        private ActivitySpot _spot;
        private string _handledAction = "", _handledPlace = "";
        private bool _settled;
        private float _stuck, _stepDistance, _nextGlance, _stay;
        private Transform _player;

        public string MindId => _mindId;
        public NpcMind Mind => _mind;
        public CharacterPerformer Performer { get; private set; }
        public Transform Head => Performer.Head;
        public bool InTalk { get; private set; }

        public void Configure(string mindId, float walkSpeed) { _mindId = mindId; _walkSpeed = walkSpeed; }

        private void Awake()
        {
            _agent = GetComponent<NavMeshAgent>();
            _animator = GetComponent<Animator>();
            Performer = GetComponent<CharacterPerformer>();
            _agent.speed = _walkSpeed;
            _agent.angularSpeed = 220f;
            _agent.acceleration = 3f;
        }

        private void OnEnable() => All.Add(this);
        private void OnDisable() { All.Remove(this); Release(); }

        public void Begin(GameModel model, Transform player)
        {
            _player = player;
            _mind = model.World.Mind(_mindId);
            Performer.Bind(_mind.Emotions);
            // Start where the mind already is, so nobody walks in from nowhere after loading.
            ActivitySpot s = ActivitySpot.Best(this, _mind.Place, Activity(_mind.Intent));
            Vector3 at = s != null ? s.Approach : PlaceVolume.Find(_mind.Place)?.transform.position ?? transform.position;
            if (NavMesh.SamplePosition(at, out NavMeshHit hit, 3f, NavMesh.AllAreas)) _agent.Warp(hit.position);
        }

        public static bool SceneHas(string place) => PlaceVolume.Find(place) != null;

        private void Update()
        {
            if (_mind == null) return;
            float dt = Time.deltaTime;
            _animator.SetFloat(SpeedId, _agent.enabled ? _agent.velocity.magnitude : 0f, 0.15f, dt);
            Steps(dt);
            ReportPlace();
            if (InTalk) { FacePlayer(dt); return; }
            NpcIntent intent = _mind.Intent;
            if (intent != null && (Activity(intent) != _handledAction || intent.Place != _handledPlace)) Follow(intent);
            if (!_settled) Travel(dt);
            else Idle(dt);
        }

        /// <summary>Every routine shares the action "rutin", so what the character does there is told by its description.</summary>
        private static string Activity(NpcIntent intent) => intent == null ? "rutin" : intent.ActionId == "rutin" ? intent.Description : intent.ActionId;

        private void Follow(NpcIntent intent)
        {
            _handledAction = Activity(intent);
            _handledPlace = intent.Place;
            StandUp();
            string place = SceneHas(intent.Place) ? intent.Place : _mind.Place;
            if (intent.ActionId == "oyuncuya_yaklas" || intent.ActionId == "gozunu_ayirma")
            {
                // Stop at a polite distance on the near side of the player.
                Vector3 away = (transform.position - _player.position).normalized;
                Go(_player.position + away * 1.5f);
                return;
            }
            _spot = ActivitySpot.Best(this, place, _handledAction);
            if (_spot != null) { _spot.User = this; Go(_spot.Approach); }
            else if (PlaceVolume.Find(place) is PlaceVolume v) Go(v.transform.position);
        }

        private void Go(Vector3 to)
        {
            _settled = false;
            _stuck = 0f;
            if (!_agent.enabled) _agent.enabled = true;
            if (NavMesh.SamplePosition(to, out NavMeshHit hit, 2.5f, NavMesh.AllAreas)) _agent.SetDestination(hit.position);
            else Settle();
        }

        private void Travel(float dt)
        {
            if (_agent.pathPending) return;
            if (_agent.remainingDistance <= _agent.stoppingDistance + 0.12f) { Settle(); return; }
            _stuck = _agent.velocity.sqrMagnitude < 0.01f ? _stuck + dt : 0f;
            if (_stuck > 4f) { Settle(); _mind.Reconsider(); }
        }

        private void Settle()
        {
            _settled = true;
            _stay = Random.Range(7f, 16f);
            if (_spot == null) return;
            if (_spot.Pose != BodyPose.Stand)
            {
                _agent.enabled = false;
                transform.SetPositionAndRotation(_spot.transform.position, _spot.transform.rotation);
                _animator.SetInteger(PoseId, (int)_spot.Pose);
            }
        }

        private void StandUp()
        {
            Release();
            _animator.SetInteger(PoseId, 0);
            if (_agent.enabled) return;
            _agent.enabled = true;
            if (NavMesh.SamplePosition(transform.position, out NavMeshHit hit, 2f, NavMesh.AllAreas)) _agent.Warp(hit.position);
        }

        private void Release() { if (_spot != null && _spot.User == this) _spot.User = null; _spot = null; }

        /// <summary>Idle life: face the task, look at whoever comes near, look up when talking to the ceiling.</summary>
        private void Idle(float dt)
        {
            if (_spot != null && _spot.Pose == BodyPose.Stand) TurnTo(_spot.transform.rotation, dt);
            string animation = _mind.Intent?.Animation ?? "";
            float distance = Vector3.Distance(_player.position, transform.position);
            if (_spot != null && _spot.Pose == BodyPose.Lie) { Performer.LookAhead(); return; }
            // Pacing: when an activity has several spots, move on to the next one after a while.
            if (_spot != null && _spot.Pose == BodyPose.Stand && (_stay -= dt) <= 0f)
            {
                ActivitySpot next = ActivitySpot.Next(_spot, this, _handledAction);
                if (next != null) { Release(); _spot = next; next.User = this; Go(next.Approach); return; }
                _stay = 30f;
            }
            if (distance < 3.2f && _mind.Place == GameApp.Instance.Model.World.PlayerPlace) Performer.LookAt(_player.position + Vector3.up * 1.6f);
            else Performer.LookAhead();
            _nextGlance -= dt;
            if (_nextGlance > 0f) return;
            _nextGlance = Random.Range(4f, 9f);
            if (animation == "yukari_bak" || animation == "bas_eg") Performer.Gesture(animation);
        }

        /// <summary>The mind's place follows the feet, not the plan.</summary>
        private void ReportPlace()
        {
            PlaceVolume v = PlaceVolume.At(transform.position + Vector3.up);
            if (v != null && v.PlaceId != _mind.Place) GameApp.Instance.Model.World.Move(_mind, v.PlaceId);
        }

        private void Steps(float dt)
        {
            float speed = _agent.enabled ? _agent.velocity.magnitude : 0f;
            _stepDistance += speed * dt;
            if (_stepDistance < 0.55f) return;
            _stepDistance = 0f;
            GameApp.Instance.Audio.Footstep("terlik", transform.position, 0.4f);
        }

        public void StartTalk()
        {
            InTalk = true;
            if (_agent.enabled) _agent.ResetPath();
        }

        public void EndTalk()
        {
            InTalk = false;
            Performer.StopSpeaking();
            _handledAction = "";
        }

        private void FacePlayer(float dt)
        {
            if (_animator.GetInteger(PoseId) != 0) return;
            Vector3 to = Vector3.ProjectOnPlane(_player.position - transform.position, Vector3.up);
            if (to.sqrMagnitude > 0.01f && Vector3.Angle(transform.forward, to) > 12f) TurnTo(Quaternion.LookRotation(to), dt);
        }

        private void TurnTo(Quaternion r, float dt) => transform.rotation = Quaternion.RotateTowards(transform.rotation, r, 140f * dt);
    }
}
