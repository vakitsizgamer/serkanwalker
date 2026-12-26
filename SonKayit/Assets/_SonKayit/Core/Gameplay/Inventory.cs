using System;
using System.Collections.Generic;

namespace SonKayit.Core
{
    public sealed class ItemDefinition
    {
        public string Id = "";
        public string Name = "";
        public string Description = "";
        /// <summary>esya | not | kaset | anahtar</summary>
        public string Kind = "esya";
        /// <summary>Full text of notes and transcripts of tapes.</summary>
        public string Body = "";
        /// <summary>Signs, labels and forms are set in type; everything else in the writer's hand.</summary>
        public bool Printed;
        public string Voice = "";
        /// <summary>Story facts the player learns by reading or listening.</summary>
        public List<string> Teaches = new List<string>();
    }

    public sealed class Inventory
    {
        private readonly Dictionary<string, ItemDefinition> _catalog = new Dictionary<string, ItemDefinition>();

        public List<string> Items { get; private set; } = new List<string>();
        public HashSet<string> Examined { get; private set; } = new HashSet<string>();
        public event Action<ItemDefinition> Added;

        public Inventory(IEnumerable<ItemDefinition> catalog) { foreach (ItemDefinition d in catalog) _catalog.Add(d.Id, d); }

        public ItemDefinition Definition(string id) => _catalog[id];
        public bool Has(string id) => Items.Contains(id);

        public bool Add(string id)
        {
            ItemDefinition d = _catalog[id];
            if (Has(id)) return false;
            Items.Add(id);
            Added?.Invoke(d);
            return true;
        }

        public bool Remove(string id) => Items.Remove(id);

        public ItemDefinition Examine(string id, StoryState story)
        {
            ItemDefinition d = _catalog[id];
            Examined.Add(id);
            foreach (string fact in d.Teaches) story.Learn(fact);
            return d;
        }

        public void Import(List<string> items, IEnumerable<string> examined)
        {
            Items = items ?? new List<string>();
            Items.RemoveAll(i => !_catalog.ContainsKey(i));
            Examined = new HashSet<string>(examined ?? Array.Empty<string>());
        }
    }

    /// <summary>A keypad. Counts failures so hints can be offered, and locks briefly to discourage guessing.</summary>
    public sealed class CodeLock
    {
        public enum Result { Wrong, Open, LockedOut }

        private readonly string _code;
        private double _lockedUntil;
        public int Failures { get; private set; }
        public bool IsOpen { get; private set; }
        public int Length => _code.Length;

        public CodeLock(string code) => _code = code;

        public Result Enter(string digits, double realSeconds)
        {
            if (IsOpen) return Result.Open;
            if (realSeconds < _lockedUntil) return Result.LockedOut;
            if (digits == _code) { IsOpen = true; return Result.Open; }
            Failures++;
            if (Failures % 4 == 0) _lockedUntil = realSeconds + 8;
            return Result.Wrong;
        }

        public void ForceOpen() => IsOpen = true;
    }
}
