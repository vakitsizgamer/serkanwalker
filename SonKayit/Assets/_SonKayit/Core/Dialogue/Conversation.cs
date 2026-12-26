using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

namespace SonKayit.Core
{
    /// <summary>
    /// One conversation between the player and a character. Each player turn is understood, felt, remembered and then answered:
    /// parse → social act → appraisal → line choice → optional memory callback or follow-up question.
    /// </summary>
    public sealed class Conversation : IVariables
    {
        private const double RepeatPenaltyMinutes = 240.0;
        private const double MentionCooldownMinutes = 180.0;
        /// <summary>Asking the same thing again within this time gets a "we just talked about this" reaction.</summary>
        private const double JustSaidMinutes = 15.0;

        private readonly NpcMind _mind;
        private readonly StoryState _story;
        private readonly DialogueFile _file;
        private readonly LanguageData _language;
        private readonly IntentParser _parser;
        private readonly WorldSimulation _world;
        private int _turn;
        private int _confused;
        private int _sinceCallback = 2;
        private bool _justSaid;
        private MemoryRecord _callback;
        private string _lastLine = "";
        private List<PlayerReply> _offered = new List<PlayerReply>();

        public string Topic { get; private set; } = "";
        public bool Ended { get; private set; }
        /// <summary>Where the words are spoken. YANKI speaks through the room the player is in.</summary>
        private string Scene => _mind.Profile.Omnipresent ? _world.PlayerPlace : _mind.Place;
        public NpcMind Mind => _mind;
        public ParsedUtterance LastHeard { get; private set; }

        /// <summary>Raised for "bayrak", "bilgi" and other story effects so missions can react.</summary>
        public event Action<string> EffectApplied;

        public Conversation(NpcMind mind, StoryState story, DialogueFile file, LanguageData language, IntentParser parser, WorldSimulation world)
        {
            if (file.Speaker != mind.Id) throw new ArgumentException($"Diyalog dosyası {file.Speaker}, zihin {mind.Id}");
            _mind = mind; _story = story; _file = file; _language = language; _parser = parser; _world = world;
        }

        public Utterance Begin()
        {
            _mind.InConversation = true;
            _mind.Memory.Emotional.Encounter("kisi:" + NpcMind.Player, _mind.Emotions);
            _story.Add("konusma." + _mind.Id, 1);
            return Speak("selam", "") ?? Speak("anlamadim", "");
        }

        public void End()
        {
            if (Ended) return;
            Ended = true;
            _mind.InConversation = false;
            _mind.Reconsider();
        }

        /// <summary>Free text. If it says the same thing as a reply on offer, it counts as that reply, promises and lies included.</summary>
        public Utterance Say(string playerText)
        {
            if (Ended) return null;
            PlayerReply same = _offered.FirstOrDefault(r => Overlap(r.Text, playerText) >= 0.7f);
            return same != null ? Choose(same) : Respond(_parser.Parse(playerText, Topic), playerText);
        }

        private static float Overlap(string a, string b)
        {
            HashSet<string> Stems(string t) => new HashSet<string>(TurkishText.Tokens(t).Select(w => w.Length > 5 ? w.Substring(0, 5) : w));
            HashSet<string> x = Stems(a), y = Stems(b);
            int union = x.Union(y).Count();
            return union == 0 ? 0f : (float)x.Intersect(y).Count() / union;
        }

        public Utterance Choose(PlayerReply reply)
        {
            if (Ended) return null;
            WorldEvent claimResult = string.IsNullOrEmpty(reply.Claim) ? null : JudgeClaim(reply.Claim);
            foreach (string e in reply.Effects) Apply(e);
            var parsed = new ParsedUtterance
            {
                Raw = reply.Text, Intent = reply.Intent, Topic = reply.Topic.Length > 0 ? reply.Topic : Topic, Confidence = 1f,
                IsQuestion = reply.Intent.StartsWith("soru", StringComparison.Ordinal)
            };
            if (claimResult != null)
            {
                _world.Raise(claimResult);
                Utterance caught = Speak("yalan_yakaladi", parsed.Topic);
                if (caught != null) { LastHeard = parsed; return caught; }
            }
            return Respond(parsed, reply.Text);
        }

        private Utterance Respond(ParsedUtterance heard, string text)
        {
            if (Ended) return null;
            LastHeard = heard;
            _turn++;
            _sinceCallback++;
            if (heard.Topic.Length > 0) Topic = heard.Topic;
            _mind.Memory.Working.Attend("oyuncu_dedi", text, 1f);
            if (Topic.Length > 0) _mind.Memory.Working.Attend("konu", Topic, 0.9f);

            if (heard.Confidence < 0.3f)
            {
                _confused++;
                return Speak("anlamadim", "");
            }
            _confused = 0;
            ReactTo(heard, text);
            if (heard.Intent == "veda")
            {
                Utterance bye = Speak("veda", "");
                End();
                return bye;
            }
            // Topic-specific answer, then a general answer, then an admission of not knowing.
            // An insult or an apology is answered as such even if a topic is still hanging in the air.
            Utterance answer = Speak(heard.Intent, heard.Topic, exactTopic: true)
                               ?? (heard.IsQuestion ? Speak("soru_ne", heard.Topic, exactTopic: true) ?? Speak("konu", heard.Topic, exactTopic: true) : null)
                               ?? Speak(heard.Intent, "")
                               ?? Speak("konu", heard.Topic, exactTopic: true)
                               ?? Speak(heard.IsQuestion ? "bilmiyorum" : "gecistir", "")
                               ?? Speak("anlamadim", "");
            if (_justSaid) return Speak("tekrar", heard.Topic) ?? answer;
            return Enrich(answer);
        }

        /// <summary>Sometimes adds something the character remembers, or a question of their own.</summary>
        private Utterance Enrich(Utterance u)
        {
            // A line with a long silence before it is a heavy one. Let it land.
            if (u == null || u.Pause >= 1.4f) return u;
            if (_sinceCallback >= 3)
            {
                DialogueLine line = FindCallback();
                if (line != null && _mind.Rng.Chance(0.6f))
                {
                    _sinceCallback = 0;
                    _callback.LastMentioned = _world.Now;
                    _callback.Recalls++;
                    _callback.LastRecall = _world.Now;
                    return Append(u, Build(line));
                }
            }
            float curiosity = _mind.Emotions[Emotion.Curiosity] + _mind.Profile.Personality.Extraversion * 0.3f;
            List<DialogueLine> questions = _turn >= 2 ? Candidates("takip", Topic, false) : new List<DialogueLine>();
            // Questions the story depends on (Once, heavy weight) are asked for certain; idle curiosity is left to character.
            List<DialogueLine> pressing = questions.Where(l => l.Once && l.Weight >= 3f).ToList();
            if (pressing.Count > 0) questions = pressing;
            if (questions.Count > 0 && (pressing.Count > 0 || _mind.Rng.Chance(MathK.Clamp01(curiosity * 0.5f))))
            {
                DialogueLine q = Pick(questions);
                if (q != null) return Append(u, Build(q));
            }
            return u;
        }

        private static Utterance Append(Utterance first, Utterance second)
        {
            first.Then = second;
            first.Replies = second.Replies;
            return first;
        }

        private DialogueLine FindCallback()
        {
            var query = new MemoryQuery { About = NpcMind.Player, MinImportance = 0.25f, OlderThanMinutes = 20, Limit = 8, Mood = _mind.Emotions.Valence };
            if (Topic.Length > 0) query.Tags.Add(Topic);
            foreach (MemoryRecord m in _mind.Memory.Recall(query, _world.Now, strengthen: false))
            {
                if (_world.Now - m.LastMentioned < MentionCooldownMinutes || m.Tags.Contains("sir")) continue;
                _callback = m;
                DialogueLine line = Pick(Candidates("ani", "", false).Where(l => l.Memory == m.Kind.ToString()).ToList());
                if (line != null) return line;
            }
            _callback = null;
            return null;
        }

        /// <summary>The player's words are an event like any other, so kindness, threats and lies change the character for real.</summary>
        private void ReactTo(ParsedUtterance heard, string text)
        {
            if (!_language.SocialActs.TryGetValue(heard.Intent, out string kindName)) return;
            var kind = (EventKind)Enum.Parse(typeof(EventKind), kindName);
            float size = kind == EventKind.SmallTalk || kind == EventKind.Question ? 0.15f
                : kind == EventKind.Threatened ? 0.7f : kind == EventKind.Insulted ? 0.6f : 0.45f;
            var e = new WorldEvent(kind, NpcMind.Player, _mind.Id, size)
            {
                Place = Scene, Time = _world.Now, Summary = $"Oyuncu, {_mind.Profile.Name} ile konuştu: \"{text}\"",
                Ambiguity = kind == EventKind.Joked ? 0.6f : 0.25f
            };
            if (heard.Topic.Length > 0) e.Tags.Add(heard.Topic);
            if (kind == EventKind.SmallTalk || kind == EventKind.Question) _mind.Perceive(e);
            else
            {
                _world.Raise(e);
                _world.PlayerModel.Record("sosyal", kind.ToString());
            }
        }

        private WorldEvent JudgeClaim(string claim)
        {
            string[] p = claim.Split('=');
            string key = p[0];
            bool said = p[1] == "true";
            float credibility = MathK.Clamp01(_mind.ToPlayer.Trust - _mind.ToPlayer.Suspicion * 0.4f);
            BeliefStore.ClaimVerdict verdict = _mind.Beliefs.HearClaim(key, said, NpcMind.Player, _world.Now, credibility);
            bool truth = _story.TryRead(key, out float v) && v != 0f;
            _world.PlayerModel.Record("durustluk", said == truth ? "dogru" : "yalan");
            // Others in the room hear it too, and may know better or find out later.
            foreach (NpcMind witness in _world.OthersAt(Scene, _mind.Id))
                witness.Beliefs.HearClaim(key, said, NpcMind.Player, _world.Now, MathK.Clamp01(witness.ToPlayer.Trust));
            if (verdict != BeliefStore.ClaimVerdict.KnownLie) return null;
            return new WorldEvent(EventKind.Lied, NpcMind.Player, _mind.Id, 0.7f, "yalan", "konu:" + key)
            {
                Place = Scene, Time = _world.Now, Ambiguity = 0.1f, Summary = $"Oyuncu, {TurkishText.Inflect(_mind.Profile.Name, TurkishCase.Dative)} yalan söyledi ({key})."
            };
        }

        private Utterance Speak(string intent, string topic, bool exactTopic = false)
        {
            DialogueLine line = Pick(Candidates(intent, topic, exactTopic));
            return line == null ? null : Build(line);
        }

        private List<DialogueLine> Candidates(string intent, string topic, bool exactTopic)
        {
            if (exactTopic && topic.Length == 0) return new List<DialogueLine>();
            return _file.Lines.Where(l => l.On.Contains(intent)
                                          && (exactTopic ? l.Topic == topic : l.Topic.Length == 0 || l.Topic == topic)
                                          && !(l.Once && _mind.LineCounts.ContainsKey(l.Id))
                                          && Condition.Parse(l.When).Test(this)).ToList();
        }

        /// <summary>
        /// Most specific matching line wins, softened by freshness: a line heard recently scores low, so a slightly
        /// less specific but new line replaces it instead of the character repeating himself.
        /// </summary>
        private DialogueLine Pick(List<DialogueLine> lines)
        {
            if (lines.Count == 0) return null;
            var scores = new List<float>();
            foreach (DialogueLine l in lines)
            {
                float s = (1f + Condition.Parse(l.When).Specificity + (l.Topic.Length > 0 ? 1f : 0f)) * l.Weight;
                if (_mind.LineHistory.TryGetValue(l.Id, out double last))
                    s *= 0.03f + 0.97f * (float)Math.Min(1.0, (_world.Now - last) / RepeatPenaltyMinutes);
                // Never the same sentence twice in a row while there is anything else to say.
                scores.Add(l.Id == _lastLine && lines.Count > 1 ? 0f : s);
            }
            float top = scores.Max();
            for (int i = 0; i < scores.Count; i++) scores[i] = scores[i] >= top * 0.6f ? scores[i] : 0f;
            return lines[Math.Max(0, _mind.Rng.WeightedIndex(scores))];
        }

        private Utterance Build(DialogueLine line)
        {
            _justSaid = _mind.LineHistory.TryGetValue(line.Id, out double last) && _world.Now - last < JustSaidMinutes;
            _lastLine = line.Id;
            _mind.LineHistory[line.Id] = _world.Now;
            _mind.LineCounts.TryGetValue(line.Id, out int n);
            _mind.LineCounts[line.Id] = n + 1;
            foreach (string e in line.Effects) Apply(e);
            List<PlayerReply> replies = line.Replies.Concat(_file.CommonReplies)
                .Where(r => Condition.Parse(r.When).Test(this)).Take(4).ToList();
            _offered = replies;
            Relationship rel = _mind.ToPlayer;
            float discomfort = _mind.Emotions[Emotion.Suspicion] * 0.4f + _mind.Emotions[Emotion.Fear] * 0.5f + _mind.Emotions[Emotion.Sadness] * 0.3f;
            return new Utterance
            {
                Speaker = _mind.Id,
                LineId = line.Id,
                Text = line.Text,
                Tone = line.Tone,
                Gesture = line.Gesture,
                Pause = line.Pause * (1f + 0.6f * _mind.Emotions[Emotion.Confusion]),
                Feeling = _mind.Emotions.Dominant(),
                EyeContact = MathK.Clamp(0.55f + 0.4f * rel.Trust - discomfort * 0.6f, 0.15f, 0.95f),
                Replies = replies
            };
        }

        private void Apply(string effect)
        {
            string[] p = effect.Split(':');
            switch (p[0])
            {
                case "bayrak": _story.Set(p[1], p.Length < 3 || p[2] != "0"); break;
                case "sayac": _story.Add(p[1], Number(p[2])); break;
                case "guven": _mind.ToPlayer.AdjustTrust(Number(p[1]), _mind.Profile.Personality, "replik", _world.Now); break;
                case "duygu": _mind.Emotions.Stimulate((Emotion)Enum.Parse(typeof(Emotion), p[1]), Number(p[2])); break;
                case "konu": Topic = p[1]; break;
                case "bilgi": _story.Learn(p[1]); break;
                case "soz": _world.Promises.Make(p[1], NpcMind.Player, _mind.Id, p[2], _world.Now); break;
                case "soz_tut": { WorldEvent e = _world.Promises.Settle(p[1], true, _world.Now); if (e != null) _world.Raise(e); break; }
                case "bitir": End(); break;
                case "anlat":
                    if (_story.TellEngram(int.Parse(p[1], CultureInfo.InvariantCulture)))
                        _world.Raise(new WorldEvent(EventKind.ToldMemory, NpcMind.Player, _mind.Id, 0.8f, "ani", "kayit")
                        {
                            Place = Scene, Time = _world.Now, Pinned = true, Ambiguity = 0f,
                            Summary = $"Oyuncu, {TurkishText.Inflect(_mind.Profile.Name, TurkishCase.Dative)} {p[1]} numaralı anıyı kendi sözleriyle anlattı."
                        });
                    break;
                default: throw new FormatException("Bilinmeyen diyalog etkisi: " + effect);
            }
            EffectApplied?.Invoke(effect);
        }

        private static float Number(string s) => float.Parse(s, CultureInfo.InvariantCulture);

        // ---- IVariables: what "When" conditions can see ------------------------------------------------------------
        public bool TryRead(string name, out float value)
        {
            Relationship r = _mind.ToPlayer;
            switch (name)
            {
                case "guven": value = r.Trust; return true;
                case "sevgi": value = r.Affection; return true;
                case "saygi": value = r.Respect; return true;
                case "suphe": value = r.Suspicion; return true;
                case "korku": value = r.Fear; return true;
                case "tur": value = _turn; return true;
                case "saskin": value = _confused; return true;
                case "stres": value = _mind.Emotions.Stress; return true;
                case "keyif": value = _mind.Emotions.Valence; return true;
                case "gorusme": return _story.TryRead("sayac.konusma." + _mind.Id, out value);
            }
            if (name.StartsWith("duygu.", StringComparison.Ordinal))
            {
                value = _mind.Emotions[(Emotion)Enum.Parse(typeof(Emotion), name.Substring(6))];
                return true;
            }
            if (name.StartsWith("inanc.", StringComparison.Ordinal)) { value = _mind.Beliefs.Probability(name.Substring(6)); return true; }
            if (name.StartsWith("hatirlar.", StringComparison.Ordinal))
            {
                var kind = (EventKind)Enum.Parse(typeof(EventKind), name.Substring(9));
                value = _mind.Memory.Recall(new MemoryQuery { Kind = kind, About = NpcMind.Player, Limit = 1 }, _world.Now, false).Count;
                return true;
            }
            return _story.TryRead(name, out value);
        }
    }
}
