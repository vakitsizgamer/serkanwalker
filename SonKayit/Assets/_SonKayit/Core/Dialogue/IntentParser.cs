using System;
using System.Collections.Generic;
using System.Linq;

namespace SonKayit.Core
{
    public sealed class IntentPattern
    {
        public string Intent = "";
        /// <summary>Folded phrases. A trailing * matches any suffix: "yardim*" matches "yardımına".</summary>
        public List<string> Any = new List<string>();
        public float Weight = 1f;
    }

    public sealed class TopicPattern
    {
        public string Topic = "";
        public List<string> Any = new List<string>();
        /// <summary>When two topics are named, the higher one wins: "kapının kodu" is about the code, not the door.</summary>
        public int Priority;
    }

    public sealed class LanguageData
    {
        public List<IntentPattern> Intents = new List<IntentPattern>();
        public List<TopicPattern> Topics = new List<TopicPattern>();
        /// <summary>What the player's words do to the listener: intent id to event kind.</summary>
        public Dictionary<string, string> SocialActs = new Dictionary<string, string>();
    }

    public sealed class ParsedUtterance
    {
        public string Raw = "";
        public string Intent = "belirsiz";
        public string Topic = "";
        public float Confidence;
        public bool IsQuestion;
        /// <summary>The topic was not said out loud but carried over ("peki neden?").</summary>
        public bool TopicInferred;
    }

    /// <summary>
    /// Offline understanding of typed Turkish. It is pattern matching with suffix tolerance and conversational context, not a
    /// language model, and it reports low confidence honestly so characters can ask what the player meant.
    /// </summary>
    public sealed class IntentParser
    {
        private readonly List<(string intent, string[][] phrases, float weight)> _intents = new List<(string, string[][], float)>();
        private readonly List<(string topic, string[][] phrases, int priority)> _topics = new List<(string, string[][], int)>();

        public IntentParser(LanguageData data)
        {
            foreach (IntentPattern p in data.Intents) _intents.Add((p.Intent, p.Any.Select(Split).ToArray(), p.Weight));
            foreach (TopicPattern t in data.Topics) _topics.Add((t.Topic, t.Any.Select(Split).ToArray(), t.Priority));
        }

        public ParsedUtterance Parse(string text, string currentTopic = "")
        {
            var r = new ParsedUtterance { Raw = text ?? "" };
            List<string> tokens = TurkishText.Tokens(r.Raw);
            if (tokens.Count == 0) return r;

            float best = 0f;
            foreach ((string intent, string[][] phrases, float weight) in _intents)
            {
                float score = 0f;
                foreach (string[] phrase in phrases)
                    if (Match(tokens, phrase)) score = Math.Max(score, weight * (0.55f + 0.25f * phrase.Length + 0.05f * phrase.Sum(w => w.Length) / 5f));
                if (score > best) { best = score; r.Intent = intent; }
            }
            int longest = 0;
            foreach ((string topic, string[][] phrases, int priority) in _topics)
                foreach (string[] phrase in phrases)
                {
                    int size = phrase.Sum(w => w.Length) + priority * 100;
                    if (size > longest && Match(tokens, phrase)) { longest = size; r.Topic = topic; }
                }

            r.IsQuestion = r.Raw.TrimEnd().EndsWith("?", StringComparison.Ordinal) || r.Intent.StartsWith("soru", StringComparison.Ordinal) ||
                           tokens.Any(t => t == "mi" || t == "mu" || t.StartsWith("misin", StringComparison.Ordinal) || t.StartsWith("musun", StringComparison.Ordinal));
            if (r.Topic.Length == 0 && currentTopic.Length > 0 && (r.IsQuestion || tokens.Count <= 3 || tokens.Contains("o") || tokens.Contains("bu") || tokens.Contains("onu")))
            {
                r.Topic = currentTopic;
                r.TopicInferred = true;
            }
            if (r.Intent == "belirsiz" && r.Topic.Length > 0)
            {
                r.Intent = r.IsQuestion ? "soru_ne" : "konu";
                best = r.TopicInferred ? 0.35f : 0.55f;
            }
            else if (r.Intent == "belirsiz" && r.IsQuestion) { r.Intent = "soru_genel"; best = 0.3f; }
            r.Confidence = MathK.Clamp01(best);
            return r;
        }

        private static string[] Split(string phrase) => phrase.Split(new[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);

        private static bool Match(List<string> tokens, string[] phrase)
        {
            for (int i = 0; i + phrase.Length <= tokens.Count; i++)
            {
                bool ok = true;
                for (int j = 0; j < phrase.Length && ok; j++)
                {
                    string w = phrase[j];
                    ok = w[w.Length - 1] == '*'
                        ? tokens[i + j].StartsWith(w.Substring(0, w.Length - 1), StringComparison.Ordinal)
                        : tokens[i + j] == w;
                }
                if (ok) return true;
            }
            return false;
        }
    }
}
