using System;
using System.Collections.Generic;
using System.Linq;

namespace SonKayit.Core
{
    public sealed class PlaceDefinition
    {
        public string Id = "";
        public string Name = "";
        public int Depth;
        public List<string> Links = new List<string>();
        public List<string> Tags = new List<string>();
    }

    public sealed class WorldData
    {
        public List<PlaceDefinition> Places = new List<PlaceDefinition>();
        public List<ActionDefinition> Actions = new List<ActionDefinition>();
    }

    public sealed class WorldState
    {
        public double Now = GameTime.StoryStart;
        public string PlayerPlace = "";
        public List<string> DarkPlaces = new List<string>();
        public Dictionary<string, float> Danger = new Dictionary<string, float>();
        public List<string> ClosedLinks = new List<string>();
        public List<MindState> Minds = new List<MindState>();
        public List<Relationship> Relationships = new List<Relationship>();
        public List<Promise> Promises = new List<Promise>();
        public Dictionary<string, float> PlayerModel = new Dictionary<string, float>();
        public ulong RngState;
    }

    /// <summary>
    /// The facility as a graph of places with people in it. Runs the lives of every character, on screen or not,
    /// spreads events to whoever could notice them, and lets characters talk to each other.
    /// </summary>
    public sealed class WorldSimulation
    {
        /// <summary>One real second is this many story minutes.</summary>
        public const double MinutesPerSecond = 0.1;
        private const float GossipCooldownMinutes = 25f;

        private readonly Dictionary<string, PlaceDefinition> _places = new Dictionary<string, PlaceDefinition>();
        private readonly Dictionary<string, ActionDefinition> _actions = new Dictionary<string, ActionDefinition>();
        private readonly Dictionary<string, (double time, float loudness)> _noise = new Dictionary<string, (double, float)>();
        private readonly Dictionary<string, double> _lastGossip = new Dictionary<string, double>();
        private readonly QualityProfile _quality;
        private readonly Rng _rng;
        private int _cursor;
        private readonly Dictionary<string, float> _pendingTime = new Dictionary<string, float>();

        public List<NpcMind> Minds { get; } = new List<NpcMind>();
        public SocialGraph Social { get; } = new SocialGraph();
        public PromiseLedger Promises { get; } = new PromiseLedger();
        public PlayerModel PlayerModel { get; } = new PlayerModel();
        public double Now { get; private set; } = GameTime.StoryStart;
        public string PlayerPlace { get; set; } = "";
        public HashSet<string> DarkPlaces { get; } = new HashSet<string>();
        public Dictionary<string, float> Danger { get; } = new Dictionary<string, float>();
        /// <summary>Passages nobody can use now, such as a lift without power.</summary>
        public HashSet<string> ClosedLinks { get; } = new HashSet<string>();
        public IReadOnlyCollection<ActionDefinition> Actions => _actions.Values;
        public IReadOnlyCollection<PlaceDefinition> Places => _places.Values;

        /// <summary>When true the Unity layer moves bodies and reports arrivals; when false the mind teleports along the graph.</summary>
        public Func<NpcMind, bool> IsEmbodied { get; set; } = _ => false;

        public event Action<NpcMind> IntentChanged;
        public event Action<WorldEvent> EventRaised;
        public event Action<string> Log;

        public WorldSimulation(WorldData data, CharacterDatabase characters, QualityProfile quality, ulong seed)
        {
            _quality = quality;
            _rng = new Rng(seed);
            foreach (PlaceDefinition p in data.Places) _places[p.Id] = p;
            foreach (ActionDefinition a in data.Actions) _actions[a.Id] = a;
            foreach (CharacterProfile c in characters.Characters)
            {
                var mind = new NpcMind(c, Social, quality, seed) { World = this };
                mind.Place = mind.CurrentRoutine(Now)?.Place ?? (c.Routine.Count > 0 ? c.Routine[0].Place : "");
                Minds.Add(mind);
            }
        }

        public NpcMind Mind(string id) => Minds.Find(m => m.Id == id) ?? throw new KeyNotFoundException("Zihin bulunamadı: " + id);
        public ActionDefinition Action(string id) => _actions[id];
        public PlaceDefinition Place(string id) => _places.TryGetValue(id, out PlaceDefinition p) ? p : null;
        private static string LinkKey(string a, string b) => string.CompareOrdinal(a, b) < 0 ? a + "|" + b : b + "|" + a;
        public bool IsLinkOpen(string a, string b) => !ClosedLinks.Contains(LinkKey(a, b));
        public void SetLinkOpen(string a, string b, bool open)
        {
            if (!AreAdjacent(a, b)) throw new ArgumentException($"Komşu değiller: {a}, {b}");
            if (open) ClosedLinks.Remove(LinkKey(a, b)); else ClosedLinks.Add(LinkKey(a, b));
        }

        public bool AreAdjacent(string a, string b) => a.Length > 0 && b.Length > 0 && _places.TryGetValue(a, out PlaceDefinition p) && p.Links.Contains(b);
        public IEnumerable<NpcMind> OthersAt(string place, string except) => Minds.Where(m => m.Place == place && m.Id != except);
        public bool IsDark(string place) => DarkPlaces.Contains(place);
        public float DangerAt(string place) => Danger.TryGetValue(place, out float d) ? d : 0f;

        public float RecentNoise(string place, double now)
        {
            float best = 0f;
            foreach (KeyValuePair<string, (double time, float loudness)> n in _noise)
            {
                float near = n.Key == place ? 0.4f : AreAdjacent(place, n.Key) ? 1f : 0f;
                best = Math.Max(best, near * n.Value.loudness * MathK.HalfLife((float)(now - n.Value.time) * 6f, 20f));
            }
            return best;
        }

        /// <summary>Delivers an event to everyone who could plausibly notice it.</summary>
        public void Raise(WorldEvent e)
        {
            if (e.Time <= 0) e.Time = Now;
            bool loud = e.Kind == EventKind.LoudNoise || e.Kind == EventKind.StrangeSound || e.Kind == EventKind.CoreShutDown ||
                        e.Kind == EventKind.LightsOut || e.Kind == EventKind.WaterRising;
            if ((e.Kind == EventKind.LoudNoise || e.Kind == EventKind.StrangeSound) && e.Place.Length > 0) _noise[e.Place] = (e.Time, e.Magnitude);
            EventRaised?.Invoke(e);
            foreach (NpcMind m in Minds)
            {
                if (m.Id == e.Actor && e.Target != m.Id) continue;
                if (m.Id == e.Target || m.Place == e.Place || e.Place.Length == 0) m.Perceive(e);
                else if (m.Profile.Omnipresent) m.Perceive(e, 0.8f);
                else if (loud && AreAdjacent(m.Place, e.Place)) m.Perceive(e, 0.5f);
            }
        }

        public void Tick(float seconds)
        {
            Now += seconds * MinutesPerSecond;
            foreach (WorldEvent broken in Promises.CollectOverdue(Now)) Raise(broken);
            foreach (NpcMind m in Minds) { _pendingTime.TryGetValue(m.Id, out float t); _pendingTime[m.Id] = t + seconds; }
            // Characters in the player's room always think; the rest share a per-frame budget in turn.
            foreach (NpcMind m in Minds.Where(m => m.Place == PlayerPlace)) Think(m, true);
            int budget = Math.Min(_quality.MaxMindsPerTick, Minds.Count);
            for (int i = 0; i < budget; i++)
            {
                NpcMind m = Minds[_cursor++ % Minds.Count];
                if (m.Place != PlayerPlace) Think(m, false);
            }
            Socialise();
        }

        /// <summary>Skips story time, for chapter breaks and rest points. Characters keep living meanwhile.</summary>
        public void Advance(double minutes)
        {
            const float step = 30f;
            double end = Now + minutes;
            while (Now < end - 0.001)
                Tick((float)Math.Min(step, (end - Now) / MinutesPerSecond));
            PlayerModel.Decay((float)minutes);
        }

        private void Think(NpcMind m, bool onScreen)
        {
            float dt = _pendingTime[m.Id];
            if (dt <= 0f) return;
            _pendingTime[m.Id] = 0f;
            m.Tick(dt, Now, onScreen);
            if (IsEmbodied(m) || m.Intent == null || m.Intent.Place.Length == 0 || m.Intent.Place == m.Place) return;
            string next = NextStep(m, m.Intent.Place);
            if (next != null) Move(m, next);
        }

        public void Move(NpcMind m, string place)
        {
            if (m.Place == place) return;
            m.Place = place;
            m.Memory.Emotional.Encounter("yer:" + place, m.Emotions);
            foreach (NpcMind o in OthersAt(place, m.Id).ToList())
            {
                m.Memory.Emotional.Encounter("kisi:" + o.Id, m.Emotions, 0.5f);
                o.Memory.Emotional.Encounter("kisi:" + m.Id, o.Emotions, 0.5f);
            }
        }

        /// <summary>First place on the cheapest route. Places the character believes are dangerous cost more.</summary>
        public string NextStep(NpcMind m, string goal)
        {
            var cost = new Dictionary<string, float> { [m.Place] = 0f };
            var from = new Dictionary<string, string>();
            var open = new List<string> { m.Place };
            while (open.Count > 0)
            {
                string current = open.OrderBy(p => cost[p]).ThenBy(p => p, StringComparer.Ordinal).First();
                open.Remove(current);
                if (current == goal) break;
                if (!_places.TryGetValue(current, out PlaceDefinition def)) continue;
                foreach (string link in def.Links)
                {
                    if (!IsLinkOpen(current, link)) continue;
                    float c = cost[current] + 1f + PerceivedDanger(m, link) * 6f;
                    if (cost.TryGetValue(link, out float known) && known <= c) continue;
                    cost[link] = c;
                    from[link] = current;
                    if (!open.Contains(link)) open.Add(link);
                }
            }
            if (!from.ContainsKey(goal)) return null;
            string step = goal;
            while (from[step] != m.Place) step = from[step];
            return step;
        }

        private static float PerceivedDanger(NpcMind m, string place)
        {
            string key = "yer." + place + ".tehlikeli";
            return m.Beliefs.Has(key) ? Math.Max(0f, (m.Beliefs.Probability(key) - 0.5f) * 2f) : 0f;
        }

        internal string ResolvePlace(NpcMind m, ActionDefinition a)
        {
            switch (a.Where)
            {
                case "": return m.Place;
                case "rutin": return m.CurrentRoutine(Now)?.Place ?? m.Place;
                case "oyuncu": return PlayerPlace.Length > 0 ? PlayerPlace : m.Place;
                case "ses":
                    return _noise.Count == 0 ? m.Place
                        : _noise.OrderByDescending(n => n.Value.time).Select(n => n.Key).First();
                case "en_guvenli":
                    return _places.Values.Where(p => p.Id == m.Place || p.Links.Contains(m.Place) && IsLinkOpen(p.Id, m.Place))
                        .OrderBy(p => Math.Max(PerceivedDanger(m, p.Id), DangerAt(p.Id)) + (IsDark(p.Id) ? 0.2f : 0f) + (p.Tags.Contains("siginak") ? -0.5f : 0f))
                        .ThenBy(p => p.Id, StringComparer.Ordinal).First().Id;
                default: return a.Where;
            }
        }

        internal void OnIntentChanged(NpcMind m, bool isNew)
        {
            IntentChanged?.Invoke(m);
            if (isNew || m.Intent.Place != m.Place)
                Log?.Invoke($"{GameTime.Format(Now)}  {m.Profile.Name}: {m.Intent.Description} [{m.Place}{(m.Intent.Place != m.Place ? " → " + m.Intent.Place : "")}]");
            if (m.Intent.ActionId == "uyu") m.Sleep(Now);
        }

        /// <summary>Characters who share a room and like each other pass on what matters to them. That is how news about the player travels.</summary>
        private void Socialise()
        {
            foreach (NpcMind a in Minds)
            {
                if (a.InConversation || a.Intent == null || a.Intent.ActionId != "sohbet") continue;
                foreach (NpcMind b in OthersAt(a.Place, a.Id))
                {
                    string key = a.Id + ">" + b.Id;
                    if (_lastGossip.TryGetValue(key, out double last) && Now - last < GossipCooldownMinutes) continue;
                    _lastGossip[key] = Now;
                    ShareNews(a, b);
                    break;
                }
            }
        }

        public MemoryRecord ShareNews(NpcMind teller, NpcMind listener)
        {
            Relationship r = Social.Get(teller.Id, listener.Id);
            MemoryRecord news = teller.Memory.Records
                .Where(m => !m.Pinned && m.ToldBy != listener.Id && m.Actor != listener.Id && m.Importance > 0.3f && m.Retention(Now, teller.Profile.MemoryImpairment) > 0.3f)
                .Where(m => !m.Tags.Contains("sir") || r.Trust > 0.7f)
                .OrderByDescending(m => m.Importance * (float)Math.Exp(-(Now - m.Time) / 600.0)).FirstOrDefault();
            if (news == null) return null;
            float credibility = MathK.Clamp01(Social.Get(listener.Id, teller.Id).Trust * 0.8f + teller.Profile.Personality.Honesty * 0.2f);
            MemoryRecord heard = listener.Memory.Hear(news, teller.Id, credibility, Now);
            if (news.Actor == NpcMind.Player)
                listener.ToPlayer.AdjustTrust(news.Valence * news.Importance * credibility * 0.12f, listener.Profile.Personality, "duydu:" + teller.Id, Now);
            Log?.Invoke($"{GameTime.Format(Now)}  {teller.Profile.Name}, {listener.Profile.Name} ile konuştu: \"{news.Summary}\"");
            return heard;
        }

        public WorldState Export() => new WorldState
        {
            Now = Now, PlayerPlace = PlayerPlace, DarkPlaces = DarkPlaces.ToList(), Danger = new Dictionary<string, float>(Danger), ClosedLinks = ClosedLinks.ToList(),
            Minds = Minds.Select(m => m.Export()).ToList(), Relationships = Social.All.ToList(),
            Promises = Promises.Items, PlayerModel = PlayerModel.Counts, RngState = _rng.State
        };

        public void Import(WorldState s)
        {
            Now = s.Now;
            PlayerPlace = s.PlayerPlace;
            DarkPlaces.Clear();
            foreach (string d in s.DarkPlaces) DarkPlaces.Add(d);
            ClosedLinks.Clear();
            foreach (string l in s.ClosedLinks) ClosedLinks.Add(l);
            Danger.Clear();
            foreach (KeyValuePair<string, float> d in s.Danger) Danger[d.Key] = d.Value;
            Social.Import(s.Relationships);
            Promises.Import(s.Promises);
            PlayerModel.Import(s.PlayerModel);
            if (s.RngState != 0) _rng.State = s.RngState;
            foreach (MindState ms in s.Minds)
            {
                NpcMind m = Minds.Find(x => x.Id == ms.Id);
                m?.Import(ms);
            }
            _noise.Clear();
            _lastGossip.Clear();
        }
    }
}
