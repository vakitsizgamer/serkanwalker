using System;
using System.Collections.Generic;
using System.Linq;

namespace SonKayit.Core
{
    /// <summary>What a Warden senses this frame. Filled by the Unity layer, or by tests.</summary>
    public struct WardenSenses
    {
        /// <summary>0..1 share of the player's body in view after distance and light.</summary>
        public float Visibility;
        /// <summary>0..1 loudness at the Warden.</summary>
        public float Loudness;
        public string NoiseSpot;
        public string PlayerSpot;
        public bool PlayerHidden;
        public bool LullabyPlaying;
        public bool Reached;
        public bool TouchingPlayer;
        /// <summary>Hasan is close. Wardens never move against him.</summary>
        public bool HasanNear;
    }

    public enum WardenState { Patrol, Investigate, Search, Chase, Soothed, Caught }

    public sealed class HidingSpot
    {
        public string Id = "";
        /// <summary>dolap | golge | alt | duvar_arkasi</summary>
        public string Kind = "";
        public string Area = "";
    }

    /// <summary>
    /// The maintenance machines of the old mine. They are moved by the sleeping fear of the person in the deep room, which is
    /// why they grow harsher as her memories are read, freeze at the lullaby while she still knows it, and leave Hasan alone.
    /// They adapt by watching which hiding places the player prefers.
    /// </summary>
    public sealed class WardenBrain
    {
        private const float SearchSecondsPerSpot = 4f;
        private readonly List<string> _patrol;
        private readonly List<HidingSpot> _spots;
        private readonly PlayerModel _player;
        private readonly StoryState _story;
        private readonly Rng _rng;
        private int _patrolIndex;
        private float _timer;
        private float _soothedLeft;
        private readonly Queue<HidingSpot> _toCheck = new Queue<HidingSpot>();

        public WardenState State { get; private set; } = WardenState.Patrol;
        /// <summary>0..1 meter shown to the player as sound and light, never as a number.</summary>
        public float Awareness { get; private set; }
        public string TargetSpot { get; private set; } = "";
        public HidingSpot Checking { get; private set; }
        public event Action<WardenState> StateChanged;

        public WardenBrain(List<string> patrol, List<HidingSpot> spots, PlayerModel player, StoryState story, Rng rng)
        {
            if (patrol.Count == 0) throw new ArgumentException("Devriye rotası boş olamaz");
            _patrol = patrol; _spots = spots; _player = player; _story = story; _rng = rng;
            TargetSpot = patrol[0];
        }

        /// <summary>Grows with every memory taken. The accident memory (6) frightens her most, because she no longer knows why she is afraid.</summary>
        public float Aggression => MathK.Clamp01(0.25f + 0.09f * _story.ReadCount + (_story.Engram(6).Status == EngramStatus.Read ? 0.2f : 0f));
        public float Speed => State == WardenState.Chase ? MathK.Lerp(3.4f, 4.6f, Aggression) : State == WardenState.Soothed ? 0f : MathK.Lerp(1.1f, 1.7f, Aggression);

        public void Tick(float dt, WardenSenses s, string area)
        {
            if (State == WardenState.Caught) return;
            if (s.HasanNear || s.LullabyPlaying && _story.YankiKnows(3) && State != WardenState.Soothed)
            {
                _soothedLeft = s.HasanNear ? 3f : 12f;
                Awareness = 0f;
                Go(WardenState.Soothed, TargetSpot);
            }

            float seen = s.PlayerHidden ? 0f : s.Visibility;
            float gain = seen * MathK.Lerp(0.7f, 1.6f, Aggression) + s.Loudness * 0.25f;
            Awareness = gain > 0.02f ? MathK.Clamp01(Awareness + gain * dt) : MathK.Clamp01(Awareness - 0.18f * dt);

            switch (State)
            {
                case WardenState.Soothed:
                    if ((_soothedLeft -= dt) <= 0f) Go(WardenState.Patrol, _patrol[_patrolIndex]);
                    return;
                case WardenState.Patrol:
                    if (Awareness >= 1f) { StartChase(s); return; }
                    if (s.Loudness > 0.35f && !string.IsNullOrEmpty(s.NoiseSpot)) { Go(WardenState.Investigate, s.NoiseSpot); return; }
                    if (Awareness > 0.5f && !string.IsNullOrEmpty(s.PlayerSpot)) { Go(WardenState.Investigate, s.PlayerSpot); return; }
                    if (s.Reached) { _patrolIndex = (_patrolIndex + 1) % _patrol.Count; TargetSpot = _patrol[_patrolIndex]; }
                    return;
                case WardenState.Investigate:
                    if (Awareness >= 1f) { StartChase(s); return; }
                    if (s.Loudness > 0.5f && !string.IsNullOrEmpty(s.NoiseSpot)) TargetSpot = s.NoiseSpot;
                    if (s.Reached) StartSearch(area);
                    return;
                case WardenState.Chase:
                    if (s.TouchingPlayer && !s.PlayerHidden) { Go(WardenState.Caught, TargetSpot); return; }
                    if (seen > 0.1f) { _timer = 0f; TargetSpot = s.PlayerSpot; return; }
                    if ((_timer += dt) > 2.5f) StartSearch(area);
                    return;
                case WardenState.Search:
                    if (Awareness >= 1f) { StartChase(s); return; }
                    if (Checking == null) { NextSpot(); return; }
                    if (!s.Reached) return;
                    if (s.PlayerHidden && s.PlayerSpot == Checking.Id) { Go(WardenState.Caught, Checking.Id); return; }
                    if ((_timer += dt) > SearchSecondsPerSpot) NextSpot();
                    return;
            }
        }

        /// <summary>Order in which hiding places are checked. Kinds the player used before come first; the rest is chance.</summary>
        public List<HidingSpot> RankSpots(string area)
        {
            int kinds = Math.Max(1, _spots.Select(x => x.Kind).Distinct().Count());
            return _spots.Where(x => x.Area == area)
                .Select(x => (spot: x, w: _player.Share("saklanma", x.Kind, kinds) * MathK.Lerp(1f, 2f, Aggression) + _rng.Range(0f, 0.25f)))
                .OrderByDescending(x => x.w).Select(x => x.spot).ToList();
        }

        public void ResetTo(int patrolIndex)
        {
            _patrolIndex = patrolIndex % _patrol.Count;
            Awareness = 0f;
            Go(WardenState.Patrol, _patrol[_patrolIndex]);
        }

        private void StartChase(WardenSenses s) { _timer = 0f; Go(WardenState.Chase, s.PlayerSpot ?? TargetSpot); }

        private void StartSearch(string area)
        {
            _toCheck.Clear();
            int count = Aggression > 0.6f ? 4 : 2;
            foreach (HidingSpot h in RankSpots(area).Take(count)) _toCheck.Enqueue(h);
            Go(WardenState.Search, TargetSpot);
            NextSpot();
        }

        private void NextSpot()
        {
            _timer = 0f;
            Checking = _toCheck.Count > 0 ? _toCheck.Dequeue() : null;
            if (Checking != null) TargetSpot = Checking.Id;
            else Go(WardenState.Patrol, _patrol[_patrolIndex]);
        }

        private void Go(WardenState state, string spot)
        {
            TargetSpot = spot;
            if (state != WardenState.Search) Checking = null;
            if (State == state) return;
            State = state;
            _timer = 0f;
            StateChanged?.Invoke(state);
        }
    }
}
