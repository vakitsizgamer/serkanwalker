using SonKayit.Core;
using UnityEngine;

namespace SonKayit
{
    /// <summary>
    /// Everything that makes a body look inhabited, layered on top of the animation clips: breathing, blinking, gaze with small
    /// eye movements, lip sync, mood on the face, and short gestures. Works on any humanoid avatar; missing parts are skipped.
    /// </summary>
    [RequireComponent(typeof(Animator)), DefaultExecutionOrder(50)]
    public sealed class CharacterPerformer : MonoBehaviour
    {
        [Tooltip("The carrier does not breathe. That is a clue, not a bug: leave it off for the player.")]
        [SerializeField] private bool _breathes = true;
        [SerializeField] private float _faceStrength = 1f;
        [Tooltip("Distance at which the face and gaze stop updating.")]
        [SerializeField] private float _detailDistance = 14f;

        private Animator _animator;
        private FaceShapes _face;
        private Transform _head, _neck, _chest, _spine, _leftEye, _rightEye;
        private EmotionModel _emotions;
        private VisemeTrack _speech;
        private float _speechStart, _blink = -1f, _nextBlink = 2f, _breath, _nextSaccade, _headWeight;
        private Vector3 _lookPoint;
        private Vector2 _saccade;
        private bool _looking;
        private string _gesture = "";
        private float _gestureTime, _gestureLength;
        private Vector3 _gestureNow;

        public Transform Head => _head != null ? _head : transform;
        public bool Speaking => _speech != null && Time.time - _speechStart < _speech.Length;

        public void Configure(bool breathes) => _breathes = breathes;

        private void Awake()
        {
            _animator = GetComponent<Animator>();
            _face = new FaceShapes(gameObject);
            if (!_animator.isHuman) { Debug.LogWarning(name + ": insansı avatar yok, baş ve göz hareketleri kapalı."); return; }
            _head = _animator.GetBoneTransform(HumanBodyBones.Head);
            _neck = _animator.GetBoneTransform(HumanBodyBones.Neck);
            _spine = _animator.GetBoneTransform(HumanBodyBones.Spine);
            _chest = _animator.GetBoneTransform(HumanBodyBones.Chest);
            _leftEye = _animator.GetBoneTransform(HumanBodyBones.LeftEye);
            _rightEye = _animator.GetBoneTransform(HumanBodyBones.RightEye);
        }

        public void Bind(EmotionModel emotions) => _emotions = emotions;

        public void LookAt(Vector3 point) { _lookPoint = point; _looking = true; }
        public void LookAhead() => _looking = false;

        public void Speak(VisemeTrack track) { _speech = track; _speechStart = Time.time; }
        public void StopSpeaking() => _speech = null;

        /// <summary>Known names: yukari_bak, bas_eg, bas_salla, basi_iki_yana, nefes_tut, oyuncuya_bak, ele_al, omuz_silk.</summary>
        public void Gesture(string name)
        {
            if (string.IsNullOrEmpty(name)) return;
            _gesture = name;
            _gestureTime = 0f;
            _gestureLength = name == "bas_salla" || name == "basi_iki_yana" || name == "omuz_silk" ? 1.1f : 2.6f;
        }

        private void LateUpdate()
        {
            // While paused the animator does not rewrite the bones, so adding offsets again would wind them up.
            if (Time.deltaTime <= 0f) return;
            Camera cam = Camera.main;
            if (cam != null && (cam.transform.position - transform.position).sqrMagnitude > _detailDistance * _detailDistance) return;
            float dt = Time.deltaTime, stress = _emotions?.Stress ?? 0.1f;
            Breathe(dt, stress);
            Vector2 gaze = Gaze(dt, stress);
            if (!_face.Exists) return;
            _face.Begin();
            if (_emotions != null) _face.AddEmotions(_emotions, _faceStrength);
            if (Speaking) _face.AddSpeech(_speech, Time.time - _speechStart, 1f + stress * 0.2f);
            _face.AddBlink(Blink(dt, stress));
            if (_leftEye == null) _face.AddGaze(gaze);
            _face.Commit();
        }

        private void Breathe(float dt, float stress)
        {
            if (!_breathes || _chest == null || _gesture == "nefes_tut") return;
            // 13 breaths a minute at rest, about 26 when frightened. Breathing in is quicker than breathing out.
            _breath = Mathf.Repeat(_breath + dt * Mathf.Lerp(0.22f, 0.44f, stress), 1f);
            float air = _breath < 0.4f ? Mathf.SmoothStep(0f, 1f, _breath / 0.4f) : Mathf.SmoothStep(1f, 0f, (_breath - 0.4f) / 0.6f);
            float depth = Mathf.Lerp(1.1f, 2.2f, stress);
            _chest.Rotate(transform.right, -air * depth, Space.World);
            if (_neck != null) _neck.Rotate(transform.right, air * depth * 0.7f, Space.World);
        }

        private float Blink(float dt, float stress)
        {
            _nextBlink -= dt;
            if (_nextBlink <= 0f)
            {
                _blink = 0f;
                // People blink more when tense, less while listening hard. One blink in eight is a double.
                _nextBlink = Random.value < 0.12f ? 0.28f : Random.Range(2.2f, 5.5f) * Mathf.Lerp(1.1f, 0.55f, stress);
            }
            if (_blink < 0f) return 0f;
            _blink += dt / 0.19f;
            if (_blink >= 1f) { _blink = -1f; return 0f; }
            return _blink < 0.35f ? _blink / 0.35f : 1f - (_blink - 0.35f) / 0.65f;
        }

        private Vector2 Gaze(float dt, float stress)
        {
            _nextSaccade -= dt;
            if (_nextSaccade <= 0f)
            {
                _nextSaccade = Random.Range(0.4f, 1.8f) * (1f - 0.4f * stress);
                _saccade = Random.insideUnitCircle * Mathf.Lerp(1.6f, 5f, stress);
            }
            if (_head == null) return Vector2.zero;
            Vector3 offset = GestureOffset(dt);
            float want = _looking ? 1f : 0f;
            Vector3 to = _looking ? transform.InverseTransformDirection(_lookPoint - _head.position) : Vector3.forward;
            float yaw = Mathf.Atan2(to.x, to.z) * Mathf.Rad2Deg, pitch = -Mathf.Atan2(to.y, new Vector2(to.x, to.z).magnitude) * Mathf.Rad2Deg;
            if (Mathf.Abs(yaw) > 100f) want = 0f; // Behind the body: turning is the body's job.
            _headWeight = Mathf.MoveTowards(_headWeight, want, dt * 2.2f);
            float w = _headWeight * _headWeight * (3f - 2f * _headWeight);
            float headYaw = Mathf.Clamp(yaw, -65f, 65f) * 0.75f * w, headPitch = Mathf.Clamp(pitch, -35f, 40f) * 0.7f * w;
            // Neck and head share the turn, the chest follows a little.
            if (_chest != null) Turn(_chest, headYaw * 0.18f, 0f, 0f);
            if (_neck != null) Turn(_neck, (headYaw + offset.y) * 0.37f, (headPitch + offset.x) * 0.4f, 0f);
            Turn(_head, (headYaw + offset.y) * 0.45f, (headPitch + offset.x) * 0.6f, offset.z);
            float eyeYaw = Mathf.Clamp(yaw * w - headYaw + _saccade.x, -25f, 25f), eyePitch = Mathf.Clamp(pitch * w - headPitch + _saccade.y, -18f, 18f);
            if (_leftEye != null) Turn(_leftEye, eyeYaw, eyePitch, 0f);
            if (_rightEye != null) Turn(_rightEye, eyeYaw, eyePitch, 0f);
            return new Vector2(eyeYaw / 35f, -eyePitch / 28f);
        }

        private void Turn(Transform bone, float yaw, float pitch, float roll)
        {
            bone.rotation = Quaternion.AngleAxis(yaw, transform.up) * Quaternion.AngleAxis(pitch, transform.right) * Quaternion.AngleAxis(roll, transform.forward) * bone.rotation;
        }

        /// <summary>Head pitch, yaw and roll of the current gesture in degrees.</summary>
        private Vector3 GestureOffset(float dt)
        {
            Vector3 target = Vector3.zero;
            if (_gesture.Length > 0)
            {
                _gestureTime += dt;
                float k = _gestureTime / _gestureLength;
                if (k >= 1f) _gesture = "";
                else
                {
                    float hold = Mathf.Clamp01(Mathf.Min(k, 1f - k) * 5f);
                    switch (_gesture)
                    {
                        case "yukari_bak": target = new Vector3(-28f, 6f, 0f) * hold; break;
                        case "bas_eg": target = new Vector3(24f, -4f, 0f) * hold; break;
                        case "ele_al": target = new Vector3(20f, 0f, 3f) * hold; break;
                        case "bas_salla": target = new Vector3(Mathf.Sin(k * Mathf.PI * 4f) * 7f, 0f, 0f) * hold; break;
                        case "basi_iki_yana": target = new Vector3(0f, Mathf.Sin(k * Mathf.PI * 4f) * 11f, 0f) * hold; break;
                        case "omuz_silk": target = new Vector3(0f, 0f, 7f) * hold; break;
                    }
                }
            }
            _gestureNow = Vector3.Lerp(_gestureNow, target, 1f - Mathf.Exp(-9f * dt));
            return _gestureNow;
        }

        /// <summary>Feet stay on uneven salt floors. Called by the animator because the controller has IK Pass on.</summary>
        private void OnAnimatorIK(int layer)
        {
            Foot(AvatarIKGoal.LeftFoot);
            Foot(AvatarIKGoal.RightFoot);
        }

        private void Foot(AvatarIKGoal goal)
        {
            const float ankle = 0.1f;
            Vector3 foot = _animator.GetIKPosition(goal);
            float lifted = foot.y - transform.position.y - ankle;
            float weight = Mathf.Clamp01(1f - lifted * 8f) * (_animator.GetFloat("Speed") < 0.2f ? 1f : 0.5f);
            if (weight <= 0f || !Physics.Raycast(foot + Vector3.up * 0.35f, Vector3.down, out RaycastHit hit, 0.7f, ~(1 << gameObject.layer), QueryTriggerInteraction.Ignore)) { _animator.SetIKPositionWeight(goal, 0f); return; }
            _animator.SetIKPositionWeight(goal, weight);
            _animator.SetIKPosition(goal, new Vector3(foot.x, Mathf.Max(hit.point.y + ankle, foot.y - 0.15f), foot.z));
        }
    }
}
