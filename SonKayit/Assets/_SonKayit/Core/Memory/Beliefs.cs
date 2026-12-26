using System;
using System.Collections.Generic;

namespace SonKayit.Core
{
    /// <summary>What a character thinks is true, with doubt. Evidence moves it in log-odds, so certainty is slow to reach and slow to lose.</summary>
    public sealed class BeliefStore
    {
        public sealed class Belief
        {
            public float Probability = 0.5f;
            public int Evidence;
        }

        /// <summary>Something the player stated as fact. Checked against later evidence, which is how lies come out.</summary>
        public sealed class Claim
        {
            public string Key = "";
            public bool Value;
            public string By = "";
            public double Time;
            public bool Exposed;
        }

        public Dictionary<string, Belief> Beliefs { get; private set; } = new Dictionary<string, Belief>();
        public List<Claim> Claims { get; private set; } = new List<Claim>();

        public float Probability(string key) => Beliefs.TryGetValue(key, out Belief b) ? b.Probability : 0.5f;
        public bool Has(string key) => Beliefs.ContainsKey(key);

        /// <param name="strength">-1 (strong evidence against) .. 1 (strong evidence for).</param>
        public void Update(string key, float strength)
        {
            if (!Beliefs.TryGetValue(key, out Belief b)) Beliefs[key] = b = new Belief();
            double p = MathK.Clamp(b.Probability, 0.02f, 0.98f);
            double logit = Math.Log(p / (1 - p)) + strength * 2.0;
            b.Probability = MathK.Clamp((float)(1.0 / (1.0 + Math.Exp(-logit))), 0.02f, 0.98f);
            b.Evidence++;
        }

        public enum ClaimVerdict { Accepted, Doubted, KnownLie }

        /// <summary>Hears the player state a fact and compares it with what the character already believes.</summary>
        public ClaimVerdict HearClaim(string key, bool value, string by, double time, float credibility)
        {
            float p = Probability(key);
            float agreement = value ? p : 1f - p;
            if (Has(key) && agreement < 0.2f)
            {
                Claims.Add(new Claim { Key = key, Value = value, By = by, Time = time, Exposed = true });
                return ClaimVerdict.KnownLie;
            }
            Claims.Add(new Claim { Key = key, Value = value, By = by, Time = time });
            Update(key, (value ? 1f : -1f) * credibility * 0.6f);
            return agreement < 0.4f || credibility < 0.35f ? ClaimVerdict.Doubted : ClaimVerdict.Accepted;
        }

        /// <summary>Learns a hard fact. Returns earlier claims that it proves false.</summary>
        public List<Claim> LearnFact(string key, bool value)
        {
            Beliefs[key] = new Belief { Probability = value ? 0.98f : 0.02f, Evidence = 100 };
            List<Claim> lies = Claims.FindAll(c => c.Key == key && c.Value != value && !c.Exposed);
            foreach (Claim c in lies) c.Exposed = true;
            return lies;
        }

        public void Import(Dictionary<string, Belief> beliefs, List<Claim> claims)
        {
            Beliefs = beliefs ?? new Dictionary<string, Belief>();
            Claims = claims ?? new List<Claim>();
        }
    }

    public enum PromiseState { Open, Kept, Broken }

    public sealed class Promise
    {
        public string Id = "";
        public string From = "";
        public string To = "";
        public string Text = "";
        public double MadeAt;
        /// <summary>Story minute after which the promise counts as broken. Null means no deadline.</summary>
        public double? Due;
        public PromiseState State;
    }

    /// <summary>Promises between characters. Settling one produces an event, so the emotional cost runs through normal appraisal.</summary>
    public sealed class PromiseLedger
    {
        public List<Promise> Items { get; private set; } = new List<Promise>();

        public Promise Make(string id, string from, string to, string text, double now, double? due = null)
        {
            Promise existing = Items.Find(p => p.Id == id && p.State == PromiseState.Open);
            if (existing != null) return existing;
            var made = new Promise { Id = id, From = from, To = to, Text = text, MadeAt = now, Due = due };
            Items.Add(made);
            return made;
        }

        public WorldEvent Settle(string id, bool kept, double now)
        {
            Promise p = Items.Find(x => x.Id == id && x.State == PromiseState.Open);
            if (p == null) return null;
            p.State = kept ? PromiseState.Kept : PromiseState.Broken;
            return new WorldEvent(kept ? EventKind.PromiseKept : EventKind.PromiseBroken, p.From, p.To, 0.7f, "soz", "soz:" + p.Id)
            {
                Time = now,
                Ambiguity = 0f,
                Summary = kept ? $"Verilen söz tutuldu: {p.Text}" : $"Verilen söz tutulmadı: {p.Text}"
            };
        }

        public List<WorldEvent> CollectOverdue(double now)
        {
            var events = new List<WorldEvent>();
            foreach (Promise p in Items.FindAll(x => x.State == PromiseState.Open && x.Due.HasValue && now > x.Due.Value))
                events.Add(Settle(p.Id, false, now));
            return events;
        }

        public void Import(List<Promise> items) => Items = items ?? new List<Promise>();
    }
}
