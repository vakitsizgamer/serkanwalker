using System;
using System.Collections.Generic;
using System.Linq;

namespace SonKayit.Core
{
    public sealed class MemoryState
    {
        public int NextId = 1;
        public List<MemoryRecord> Records = new List<MemoryRecord>();
        public List<EmotionalMemory.Association> Associations = new List<EmotionalMemory.Association>();
    }

    /// <summary>
    /// Five layers: Working (seconds), Episodic (events), Long-term (consolidated events), Emotional (gut feelings) and
    /// Relationship (kept in <see cref="Relationship.History"/>).
    /// </summary>
    public sealed class MemorySystem
    {
        private readonly QualityProfile _quality;
        private readonly float _impairment;
        private int _nextId = 1;

        public WorkingMemory Working { get; }
        public EmotionalMemory Emotional { get; } = new EmotionalMemory();
        public List<MemoryRecord> Records { get; private set; } = new List<MemoryRecord>();

        public MemorySystem(QualityProfile quality, float impairment)
        {
            _quality = quality;
            _impairment = impairment;
            Working = new WorkingMemory(quality.WorkingMemoryCapacity);
        }

        public MemoryRecord Observe(WorldEvent e, AppraisalResult a, float clarity = 1f)
        {
            Working.Attend("olay:" + e.Kind + ":" + e.Actor, e.Summary, 0.4f + 0.6f * a.Importance);
            EmotionImpulse strongest = default;
            foreach (EmotionImpulse i in a.Emotions) if (i.Amount > strongest.Amount) strongest = i;

            foreach (EmotionImpulse i in a.Emotions)
            {
                if (i.Amount < 0.12f) continue;
                Emotional.Learn("kisi:" + e.Actor, i.Kind, i.Amount * (string.IsNullOrEmpty(e.Actor) ? 0f : 1f));
                if (!string.IsNullOrEmpty(e.Place)) Emotional.Learn("yer:" + e.Place, i.Kind, i.Amount * 0.6f);
            }

            var m = new MemoryRecord
            {
                Id = _nextId++,
                Kind = e.Kind,
                Actor = e.Actor,
                Target = e.Target,
                Place = e.Place,
                Tags = new List<string>(e.Tags),
                Summary = e.Summary,
                Time = e.Time,
                LastRecall = e.Time,
                Importance = a.Importance,
                Valence = a.PerceivedValence,
                Interpretation = a.Interpretation,
                Feeling = strongest.Amount > 0.1f ? strongest.Kind : (Emotion?)null,
                FeelingIntensity = strongest.Amount,
                Confidence = MathK.Clamp01(clarity),
                Pinned = e.Pinned
            };
            Records.Add(m);
            EnforceCapacity(e.Time);
            return m;
        }

        /// <summary>Hearsay. It is weaker, less certain and remembers who said it.</summary>
        public MemoryRecord Hear(MemoryRecord original, string toldBy, float credibility, double now)
        {
            MemoryRecord known = Records.Find(r => r.Kind == original.Kind && r.Actor == original.Actor &&
                                                   r.Target == original.Target && Math.Abs(r.Time - original.Time) < 1.0);
            if (known != null)
            {
                known.Confidence = MathK.Combine01(known.Confidence, credibility * 0.4f);
                return known;
            }
            var m = new MemoryRecord
            {
                Id = _nextId++,
                Kind = original.Kind,
                Actor = original.Actor,
                Target = original.Target,
                Place = original.Place,
                Tags = new List<string>(original.Tags),
                Summary = original.Summary,
                Time = original.Time,
                LastRecall = now,
                Importance = original.Importance * MathK.Lerp(0.4f, 0.8f, credibility),
                Valence = original.Valence,
                Interpretation = original.Interpretation,
                Source = MemorySource.Told,
                ToldBy = toldBy,
                Confidence = original.Confidence * credibility
            };
            Records.Add(m);
            EnforceCapacity(now);
            return m;
        }

        public void AddBackstory(CharacterProfile c)
        {
            foreach (BackstoryMemory b in c.Backstory)
                Records.Add(new MemoryRecord
                {
                    Id = _nextId++,
                    Kind = (EventKind)Enum.Parse(typeof(EventKind), b.Kind),
                    Actor = b.Actor,
                    Target = b.Target,
                    Place = b.Place,
                    Tags = new List<string>(b.Tags),
                    Summary = b.Summary,
                    Time = GameTime.At(b.Day, 12),
                    LastRecall = GameTime.At(b.Day, 12),
                    Importance = b.Importance,
                    Valence = b.Valence,
                    Feeling = string.IsNullOrEmpty(b.Emotion) ? (Emotion?)null : (Emotion)Enum.Parse(typeof(Emotion), b.Emotion),
                    FeelingIntensity = b.Importance,
                    Pinned = true,
                    LongTerm = true
                });
        }

        /// <summary>Best matching memories. Recalling a memory strengthens it, as in people.</summary>
        public List<MemoryRecord> Recall(MemoryQuery q, double now, bool strengthen = true)
        {
            var scored = new List<(MemoryRecord m, float score)>();
            foreach (MemoryRecord m in Records)
            {
                if (q.Kind.HasValue && m.Kind != q.Kind.Value) continue;
                if (q.Actor.Length > 0 && m.Actor != q.Actor) continue;
                if (q.About.Length > 0 && m.Actor != q.About && m.Target != q.About) continue;
                if (m.Importance < q.MinImportance || now - m.Time < q.OlderThanMinutes) continue;
                float retention = m.Retention(now, _impairment);
                if (retention < 0.12f) continue;
                int hits = 0;
                foreach (string t in q.Tags) if (m.Tags.Contains(t)) hits++;
                if (q.Tags.Count > 0 && hits == 0 && q.Actor.Length == 0 && q.About.Length == 0) continue;
                float relevance = q.Tags.Count == 0 ? 0.5f : (float)hits / q.Tags.Count;
                if (q.Place.Length > 0 && m.Place == q.Place) relevance += 0.25f;
                float moodMatch = 1f + 0.25f * q.Mood * m.Valence;
                scored.Add((m, retention * (0.3f + m.Importance) * (0.25f + relevance) * moodMatch * m.Confidence));
            }
            List<MemoryRecord> result = scored.OrderByDescending(s => s.score).ThenBy(s => s.m.Id).Take(q.Limit).Select(s => s.m).ToList();
            if (strengthen)
                foreach (MemoryRecord m in result) { m.Recalls++; m.LastRecall = now; }
            return result;
        }

        /// <summary>
        /// Runs when the character sleeps and at chapter breaks. Keeps what mattered, drops what faded, and reports
        /// repeated patterns so they can become beliefs ("he always helps me") instead of dozens of similar records.
        /// </summary>
        public List<(EventKind kind, string actor, int count)> Consolidate(double now)
        {
            var patterns = Records.Where(r => !r.LongTerm && r.Actor.Length > 0)
                .GroupBy(r => (r.Kind, r.Actor)).Where(g => g.Count() >= 3)
                .Select(g => (g.Key.Kind, g.Key.Actor, g.Count())).ToList();

            foreach (MemoryRecord m in Records)
                if (!m.LongTerm && (m.Importance >= 0.45f || m.Recalls >= 3) && m.Retention(now, _impairment) > 0.25f)
                    m.LongTerm = true;
            Records.RemoveAll(m => !m.Pinned && m.Retention(now, _impairment) < 0.05f);

            List<MemoryRecord> excess = Records.Where(r => r.LongTerm && !r.Pinned)
                .OrderByDescending(r => r.Importance * r.Retention(now, _impairment)).Skip(_quality.LongTermCapacity).ToList();
            foreach (MemoryRecord m in excess) Records.Remove(m);
            return patterns;
        }

        public MemoryState Export() => new MemoryState { NextId = _nextId, Records = Records, Associations = Emotional.Items };

        public void Import(MemoryState s)
        {
            _nextId = s.NextId;
            Records = s.Records ?? new List<MemoryRecord>();
            Emotional.Import(s.Associations);
        }

        private void EnforceCapacity(double now)
        {
            int episodic = Records.Count(r => !r.LongTerm);
            if (episodic <= _quality.EpisodicCapacity) return;
            MemoryRecord weakest = Records.Where(r => !r.LongTerm && !r.Pinned)
                .OrderBy(r => r.Importance * r.Retention(now, _impairment)).FirstOrDefault();
            if (weakest != null) Records.Remove(weakest);
        }
    }
}
