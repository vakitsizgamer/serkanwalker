using System;
using System.Collections.Generic;
using System.Linq;

namespace SonKayit.Core
{
    public sealed class ObjectiveDefinition
    {
        public string Id = "";
        public string Text = "";
        public string ShowWhen = "";
        public string DoneWhen = "";
        public bool Optional;
        /// <summary>Hints, revealed one at a time while the objective stays open.</summary>
        public List<string> Hints = new List<string>();
    }

    public sealed class MissionDefinition
    {
        public string Id = "";
        public string Title = "";
        public int Chapter;
        public string StartWhen = "";
        public List<ObjectiveDefinition> Objectives = new List<ObjectiveDefinition>();
    }

    public enum ObjectiveState { Hidden, Active, Done }

    /// <summary>Missions are derived from story state instead of being pushed along by scripts, so they cannot get out of step with a save.</summary>
    public sealed class MissionLog
    {
        private readonly List<MissionDefinition> _missions;
        private readonly StoryState _story;
        private readonly Dictionary<string, ObjectiveState> _last = new Dictionary<string, ObjectiveState>();

        public event Action<ObjectiveDefinition, ObjectiveState> ObjectiveChanged;

        public MissionLog(List<MissionDefinition> missions, StoryState story) { _missions = missions; _story = story; }

        public IEnumerable<MissionDefinition> Active => _missions.Where(m => Condition.Parse(m.StartWhen).Test(_story) && m.Objectives.Any(o => !o.Optional && State(o) != ObjectiveState.Done));

        public ObjectiveState State(ObjectiveDefinition o)
        {
            if (Condition.Parse(o.DoneWhen).Test(_story)) return ObjectiveState.Done;
            return Condition.Parse(o.ShowWhen).Test(_story) ? ObjectiveState.Active : ObjectiveState.Hidden;
        }

        public ObjectiveDefinition Current => Active.SelectMany(m => m.Objectives).FirstOrDefault(o => !o.Optional && State(o) == ObjectiveState.Active);

        /// <summary>Call after story changes. Reports each transition once.</summary>
        public void Refresh()
        {
            foreach (MissionDefinition m in _missions.Where(m => Condition.Parse(m.StartWhen).Test(_story)))
                foreach (ObjectiveDefinition o in m.Objectives)
                {
                    ObjectiveState now = State(o);
                    _last.TryGetValue(o.Id, out ObjectiveState before);
                    if (now == before) continue;
                    _last[o.Id] = now;
                    ObjectiveChanged?.Invoke(o, now);
                }
        }
    }
}
