using System;
using System.Collections.Generic;
using System.Linq;

namespace SonKayit.Core
{
    public sealed class PlanStep
    {
        public string Id = "";
        public Dictionary<string, bool> Needs = new Dictionary<string, bool>();
        public Dictionary<string, bool> Gives = new Dictionary<string, bool>();
        public float Cost = 1f;
        public string Place = "";
    }

    /// <summary>
    /// Goal-oriented action planner (A* over boolean facts). Costs are supplied by the caller, so a character who
    /// learned that the brine gallery is dangerous will plan around it.
    /// </summary>
    public static class Planner
    {
        private sealed class Node
        {
            public Dictionary<string, bool> State;
            public List<PlanStep> Steps;
            public float Cost;
        }

        public static List<PlanStep> Plan(Dictionary<string, bool> start, Dictionary<string, bool> goal,
            IReadOnlyList<PlanStep> steps, Func<PlanStep, float> cost, int nodeLimit)
        {
            var open = new List<Node> { new Node { State = new Dictionary<string, bool>(start), Steps = new List<PlanStep>() } };
            var best = new Dictionary<string, float>();
            int expanded = 0;
            while (open.Count > 0 && expanded++ < nodeLimit)
            {
                int index = 0;
                float bestScore = float.MaxValue;
                for (int i = 0; i < open.Count; i++)
                {
                    float f = open[i].Cost + Missing(open[i].State, goal);
                    if (f < bestScore) { bestScore = f; index = i; }
                }
                Node node = open[index];
                open.RemoveAt(index);
                if (Missing(node.State, goal) == 0) return node.Steps;
                foreach (PlanStep s in steps)
                {
                    if (Missing(node.State, s.Needs) > 0) continue;
                    float c = cost(s);
                    if (float.IsPositiveInfinity(c)) continue;
                    var next = new Dictionary<string, bool>(node.State);
                    foreach (KeyValuePair<string, bool> g in s.Gives) next[g.Key] = g.Value;
                    float total = node.Cost + Math.Max(0.01f, c);
                    string key = Key(next);
                    if (best.TryGetValue(key, out float known) && known <= total) continue;
                    best[key] = total;
                    open.Add(new Node { State = next, Steps = new List<PlanStep>(node.Steps) { s }, Cost = total });
                }
            }
            return null;
        }

        private static int Missing(Dictionary<string, bool> state, Dictionary<string, bool> wanted)
        {
            int n = 0;
            foreach (KeyValuePair<string, bool> w in wanted)
            {
                state.TryGetValue(w.Key, out bool v);
                if (v != w.Value) n++;
            }
            return n;
        }

        private static string Key(Dictionary<string, bool> state) =>
            string.Join("|", state.Where(s => s.Value).Select(s => s.Key).OrderBy(s => s, StringComparer.Ordinal));
    }
}
