using System;
using System.Collections.Generic;
using System.Linq;

namespace SonKayit.Core
{
    /// <summary>What the body should do next. The Unity layer turns this into movement, gaze and animation.</summary>
    public sealed class NpcIntent
    {
        public string ActionId = "";
        public string Place = "";
        public string Animation = "";
        public string Description = "";
        public double StartedAt;
        public float SecondsLeft;
        public float Score;
    }

    public sealed class MindState
    {
        public string Id = "";
        public string Place = "";
        public EmotionState Emotions = new EmotionState();
        public MemoryState Memory = new MemoryState();
        public Dictionary<string, BeliefStore.Belief> Beliefs = new Dictionary<string, BeliefStore.Belief>();
        public List<BeliefStore.Claim> Claims = new List<BeliefStore.Claim>();
        public Dictionary<string, float> AdaptedWeights = new Dictionary<string, float>();
        public List<AdaptationProfile.Entry> AdaptationAudit = new List<AdaptationProfile.Entry>();
        public Dictionary<string, double> LineHistory = new Dictionary<string, double>();
        public Dictionary<string, int> LineCounts = new Dictionary<string, int>();
        public float Fatigue;
        public ulong RngState;
    }

    /// <summary>
    /// One character's inner life: perception to appraisal to emotion, memory, relationship and finally a decision.
    /// Has no Unity dependency, so it also runs for characters nobody is looking at.
    /// </summary>
    public sealed class NpcMind : IDecisionContext
    {
        public const string Player = "oyuncu";

        private readonly QualityProfile _quality;
        private readonly Dictionary<string, double> _cooldownUntil = new Dictionary<string, double>();
        private const float AlertSeconds = 12f;
        private float _untilDecision;
        private float _alertLeft;
        private double _now;
        private string _lastAction = "";

        public CharacterProfile Profile { get; }
        public EmotionModel Emotions { get; }
        public MemorySystem Memory { get; }
        public BeliefStore Beliefs { get; } = new BeliefStore();
        public AdaptationProfile Adaptation { get; } = new AdaptationProfile();
        public SocialGraph Social { get; }
        public Rng Rng { get; }
        public string Place { get; set; } = "";
        public NpcIntent Intent { get; private set; }
        public float Fatigue { get; private set; }
        public bool InConversation { get; set; }
        public Dictionary<string, double> LineHistory { get; private set; } = new Dictionary<string, double>();
        public Dictionary<string, int> LineCounts { get; private set; } = new Dictionary<string, int>();

        /// <summary>Set by the simulation each tick.</summary>
        public WorldSimulation World { get; internal set; }

        public string Id => Profile.Id;
        public Relationship ToPlayer => Social.Get(Id, Player);

        public NpcMind(CharacterProfile profile, SocialGraph social, QualityProfile quality, ulong seed)
        {
            Profile = profile;
            Social = social;
            _quality = quality;
            Emotions = new EmotionModel(profile.Personality);
            Memory = new MemorySystem(quality, profile.MemoryImpairment);
            Rng = new Rng(seed ^ Rng.Hash(profile.Id));
            social.Seed(profile);
            Memory.AddBackstory(profile);
        }

        /// <param name="clarity">0..1. Something heard through a wall is remembered with less confidence and less force.</param>
        public AppraisalResult Perceive(WorldEvent e, float clarity = 1f)
        {
            _now = Math.Max(_now, e.Time);
            AppraisalResult a = AppraisalEngine.Appraise(Profile, Social, e);
            foreach (EmotionImpulse i in a.Emotions) Emotions.Stimulate(i.Kind, i.Amount * clarity);
            Memory.Observe(e, a, clarity);
            if (!string.IsNullOrEmpty(e.Actor) && e.Actor != Id)
                Social.Get(Id, e.Actor).Apply(a, Profile.Personality, e.Kind.ToString(), e.Time);
            if (e.Kind == EventKind.Danger || e.Kind == EventKind.WaterRising || e.Kind == EventKind.Death)
                if (!string.IsNullOrEmpty(e.Place)) Beliefs.Update("yer." + e.Place + ".tehlikeli", e.Magnitude * clarity);
            LearnFrom(e, a);
            if (a.Importance > 0.5f)
            {
                // Feelings take a moment to rise, so keep re-deciding for a while instead of judging only the first instant.
                _untilDecision = 0f;
                _alertLeft = AlertSeconds;
            }
            return a;
        }

        /// <summary>Learns a fact and reacts if it exposes something the player claimed earlier.</summary>
        public List<WorldEvent> LearnFact(string key, bool value, double now)
        {
            var exposed = new List<WorldEvent>();
            foreach (BeliefStore.Claim c in Beliefs.LearnFact(key, value))
            {
                var e = new WorldEvent(EventKind.LieDiscovered, c.By, Id, 0.75f, "yalan", "konu:" + key)
                {
                    Time = now, Place = Place, Ambiguity = 0.1f,
                    Summary = $"{Profile.Name}, daha önce söylenen bir şeyin yalan olduğunu öğrendi ({key})."
                };
                Perceive(e);
                exposed.Add(e);
            }
            return exposed;
        }

        public void Tick(float seconds, double now, bool onScreen)
        {
            _now = now;
            Emotions.Tick(seconds);
            Memory.Working.Tick(seconds);
            // Story time: tired after sixteen hours awake, rested after seven asleep.
            float storyHours = seconds * (float)WorldSimulation.MinutesPerSecond / 60f;
            bool asleep = Intent?.ActionId == "uyu" || Intent?.ActionId == "bakim_penceresi";
            Fatigue = MathK.Clamp01(Fatigue + (asleep ? -storyHours / 7f : storyHours / 16f));
            if (InConversation) return;
            if (Intent != null) Intent.SecondsLeft -= seconds;
            _untilDecision -= seconds;
            _alertLeft -= seconds;
            if (_untilDecision > 0f) return;
            _untilDecision = onScreen || _alertLeft > 0f ? _quality.DecisionIntervalSeconds : _quality.OffscreenDecisionIntervalSeconds;
            Decide(now);
        }

        private void Decide(double now)
        {
            if (Intent != null && Intent.SecondsLeft <= 0f) Finish(now);
            List<ScoredAction> ranked = UtilitySelector.Rank(World.Actions, Id, this, Adaptation)
                .Where(s => !_cooldownUntil.TryGetValue(s.Action.Id, out double until) || until <= now).ToList();
            if (ranked.Count == 0) return;
            if (Intent != null)
            {
                // Keep going unless something clearly more important comes up. This stops characters from dithering.
                ScoredAction top = ranked[0];
                float currentScore = ranked.Where(r => r.Action.Id == Intent.ActionId).Select(r => r.Score).FirstOrDefault();
                bool interrupt = top.Action.Id != Intent.ActionId && (top.Action.Urgent && top.Score > currentScore || top.Score > currentScore * 1.6f + 0.1f);
                if (!interrupt) return;
            }
            ScoredAction? pick = UtilitySelector.Choose(ranked, Emotions.Stress, Rng);
            if (pick == null) return;
            ActionDefinition a = pick.Value.Action;
            string previous = Intent?.ActionId ?? _lastAction;
            if (Intent != null) Finish(now);
            _lastAction = a.Id;
            Intent = new NpcIntent
            {
                ActionId = a.Id,
                Place = World.ResolvePlace(this, a),
                Animation = a.Animation,
                Description = a.Id == "rutin" ? CurrentRoutine(now)?.Action ?? a.Description : a.Description,
                StartedAt = now,
                SecondsLeft = Rng.Range(a.MinSeconds, a.MaxSeconds),
                Score = pick.Value.Score
            };
            Memory.Working.Attend("niyet", a.Description, 0.8f);
            World.OnIntentChanged(this, a.Id != previous);
        }

        /// <summary>The current action is over, by time or by interruption. It now has to rest before it can be chosen again.</summary>
        private void Finish(double now)
        {
            _cooldownUntil[Intent.ActionId] = now + World.Action(Intent.ActionId).CooldownSeconds * WorldSimulation.MinutesPerSecond;
            Intent = null;
        }

        /// <summary>Forces a new decision, for example when a conversation ends or a path is blocked.</summary>
        public void Reconsider()
        {
            Intent = null;
            _untilDecision = 0f;
        }

        public RoutineSlot CurrentRoutine(double now)
        {
            double minute = GameTime.MinuteOfDay(now);
            foreach (RoutineSlot s in Profile.Routine)
                if (GameTime.InRange(minute, GameTime.ParseClock(s.From), GameTime.ParseClock(s.To))) return s;
            return null;
        }

        /// <summary>Consolidates memory and turns repeated experience into beliefs.</summary>
        public void Sleep(double now)
        {
            foreach ((EventKind kind, string actor, int count) in Memory.Consolidate(now))
            {
                float s = MathK.Clamp01(count * 0.12f);
                if (kind == EventKind.Helped || kind == EventKind.PromiseKept) Beliefs.Update(actor + ".guvenilir", s);
                if (kind == EventKind.Lied || kind == EventKind.LieDiscovered) Beliefs.Update(actor + ".yalanci", s);
                if (kind == EventKind.Threatened || kind == EventKind.Harmed) Beliefs.Update(actor + ".tehlikeli", s);
            }
            Adaptation.Relax(8f);
        }

        // ---- IDecisionContext -------------------------------------------------------------------------------------
        public float Read(string input)
        {
            if (input.StartsWith("duygu.", StringComparison.Ordinal))
                return Emotions[(Emotion)Enum.Parse(typeof(Emotion), input.Substring(6))];
            Relationship r = ToPlayer;
            switch (input)
            {
                case "sabit": return 1f;
                case "yorgunluk": return Fatigue;
                case "stres": return Emotions.Stress;
                case "guven": return r.Trust;
                case "sevgi": return r.Affection;
                case "suphe": return r.Suspicion;
                case "korku_oyuncu": return r.Fear;
                case "cesaret": return Profile.Personality.Courage;
                case "merak": return Profile.Personality.Openness;
                case "disadonuk": return Profile.Personality.Extraversion;
                case "oyuncu_burada": return World.PlayerPlace == Place ? 1f : 0f;
                case "oyuncu_yakin": return World.PlayerPlace == Place ? 1f : World.AreAdjacent(World.PlayerPlace, Place) ? 0.5f : 0f;
                case "yalniz": return World.OthersAt(Place, Id).Any() ? 0f : 1f;
                case "baskasi_var": return World.OthersAt(Place, Id).Any() ? 1f : 0f;
                case "karanlik": return World.IsDark(Place) ? 1f : 0f;
                case "tehlike": return World.DangerAt(Place);
                case "ses_yakin": return World.RecentNoise(Place, _now);
                case "gece": return GameTime.InRange(GameTime.MinuteOfDay(_now), 23 * 60, 7 * 60) ? 1f : 0f;
                case "rutinde_degil": { RoutineSlot s = CurrentRoutine(_now); return s != null && s.Place != Place ? 1f : 0f; }
                case "rutin_var": return CurrentRoutine(_now) != null ? 1f : 0f;
                default: throw new ArgumentException("Bilinmeyen karar girdisi: " + input);
            }
        }

        private void LearnFrom(WorldEvent e, AppraisalResult a)
        {
            // Outcome of the action I was in the middle of: running into danger while investigating teaches caution.
            if (Intent == null) return;
            if (e.Kind == EventKind.Danger || e.Kind == EventKind.Harmed)
            {
                Adaptation.Reinforce(Intent.ActionId, -e.Magnitude, e.Time);
                Adaptation.Reinforce("saklan", 0.5f * e.Magnitude, e.Time);
            }
            else if (e.Target == Id && a.PerceivedValence > 0.3f && Intent.ActionId == "oyuncuya_yaklas")
                Adaptation.Reinforce(Intent.ActionId, a.PerceivedValence * 0.6f, e.Time);
            else if (e.Target == Id && a.PerceivedValence < -0.3f && Intent.ActionId == "oyuncuya_yaklas")
                Adaptation.Reinforce(Intent.ActionId, a.PerceivedValence, e.Time);
        }

        public MindState Export() => new MindState
        {
            Id = Id, Place = Place, Emotions = Emotions.Export(), Memory = Memory.Export(),
            Beliefs = Beliefs.Beliefs, Claims = Beliefs.Claims,
            AdaptedWeights = Adaptation.Weights, AdaptationAudit = Adaptation.Audit,
            LineHistory = LineHistory, LineCounts = LineCounts, Fatigue = Fatigue, RngState = Rng.State
        };

        public void Import(MindState s)
        {
            Place = s.Place;
            Emotions.Import(s.Emotions);
            Memory.Import(s.Memory);
            Beliefs.Import(s.Beliefs, s.Claims);
            Adaptation.Import(s.AdaptedWeights, s.AdaptationAudit);
            LineHistory = s.LineHistory ?? new Dictionary<string, double>();
            LineCounts = s.LineCounts ?? new Dictionary<string, int>();
            Fatigue = s.Fatigue;
            if (s.RngState != 0) Rng.State = s.RngState;
            Reconsider();
        }
    }
}
