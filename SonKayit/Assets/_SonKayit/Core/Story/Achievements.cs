using System;
using System.Collections.Generic;

namespace SonKayit.Core
{
    public sealed class AchievementDefinition
    {
        public string Id = "";
        public string Title = "";
        public string Description = "";
        public string When = "";
        /// <summary>Shown as "?" until earned, so the list gives nothing away.</summary>
        public bool Secret;
    }

    /// <summary>Unlocked achievements belong to the player, not to one save, so they are stored outside the save slots.</summary>
    public sealed class AchievementBook
    {
        private readonly List<AchievementDefinition> _all;
        private readonly HashSet<string> _earned;
        public event Action<AchievementDefinition> Earned;

        public AchievementBook(List<AchievementDefinition> all, IEnumerable<string> earned) { _all = all; _earned = new HashSet<string>(earned); }
        public IReadOnlyList<AchievementDefinition> All => _all;
        public IReadOnlyCollection<string> EarnedIds => _earned;
        public bool Has(string id) => _earned.Contains(id);

        public void Refresh(IVariables story)
        {
            foreach (AchievementDefinition a in _all)
                if (!_earned.Contains(a.Id) && Condition.Parse(a.When).Test(story)) { _earned.Add(a.Id); Earned?.Invoke(a); }
        }
    }
}
