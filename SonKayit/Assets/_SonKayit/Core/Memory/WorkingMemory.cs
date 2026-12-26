using System.Collections.Generic;

namespace SonKayit.Core
{
    /// <summary>What the character is holding in mind right now. Small, fast to fade, refreshed by attention.</summary>
    public sealed class WorkingMemory
    {
        public sealed class Item
        {
            public string Key = "";
            public string Content = "";
            public float Activation;
        }

        private const float HalfLifeSeconds = 40f;
        private const float ForgetBelow = 0.08f;
        private readonly int _capacity;

        public List<Item> Items { get; } = new List<Item>();

        public WorkingMemory(int capacity) => _capacity = capacity;

        public void Attend(string key, string content, float activation = 1f)
        {
            Item item = Items.Find(i => i.Key == key);
            if (item == null) Items.Add(item = new Item { Key = key });
            item.Content = content;
            item.Activation = MathK.Clamp01(System.Math.Max(item.Activation, activation));
            Items.Sort((a, b) => b.Activation.CompareTo(a.Activation));
            if (Items.Count > _capacity) Items.RemoveRange(_capacity, Items.Count - _capacity);
        }

        public bool Contains(string key) => Items.Exists(i => i.Key == key);
        public string Get(string key) => Items.Find(i => i.Key == key)?.Content;

        public void Tick(float seconds)
        {
            float k = MathK.HalfLife(seconds, HalfLifeSeconds);
            foreach (Item i in Items) i.Activation *= k;
            Items.RemoveAll(i => i.Activation < ForgetBelow);
        }
    }
}
