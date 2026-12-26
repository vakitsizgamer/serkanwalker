using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace SonKayit.Core
{
    /// <summary>
    /// Optional external language model. The game never calls a model vendor directly and holds no key: implementations talk
    /// to a server run by the developer. Every reply passes <see cref="UtteranceGuard"/>, and any failure means the authored
    /// line is used instead.
    /// </summary>
    public interface IRemoteDialogue
    {
        Task<string> CompleteAsync(RemoteDialogueRequest request, CancellationToken cancel);
    }

    public sealed class RemoteDialogueRequest
    {
        public string CharacterId = "";
        public string Persona = "";
        public string Mood = "";
        public List<string> Memories = new List<string>();
        public string PlayerSaid = "";
        /// <summary>The authored answer. The model may rephrase it but must not contradict it.</summary>
        public string AuthoredLine = "";
        public int MaxCharacters = 220;

        public string CacheKey => CharacterId + "|" + Mood + "|" + TurkishText.Fold(PlayerSaid) + "|" + AuthoredLine;

        public static RemoteDialogueRequest From(NpcMind mind, string playerSaid, string authoredLine, double now)
        {
            var q = new MemoryQuery { About = NpcMind.Player, Limit = 4, MinImportance = 0.2f };
            return new RemoteDialogueRequest
            {
                CharacterId = mind.Id,
                Persona = $"{mind.Profile.Name}, {mind.Profile.Age}, {mind.Profile.Role}. {mind.Profile.SpeechStyle}",
                Mood = mind.Emotions.Dominant()?.ToString() ?? "Notr",
                Memories = mind.Memory.Recall(q, now, false).Where(m => !m.Tags.Contains("sir")).Select(m => m.Summary).ToList(),
                PlayerSaid = playerSaid,
                AuthoredLine = authoredLine
            };
        }
    }

    public enum GuardVerdict { Ok, Empty, TooLong, ForbiddenFact, NotTurkish, BreaksFiction, Markup }

    /// <summary>Checks a generated line before anyone sees it. Spoilers are blocked in code, not by asking the model nicely.</summary>
    public static class UtteranceGuard
    {
        private static readonly string[] BreaksFiction =
        {
            "yapay zeka modeli", "dil modeli", "language model", "as an ai", "openai", "anthropic", "chatgpt", "claude", "oyun karakteri", "sistem mesaji"
        };
        private static readonly string[] EnglishTells = { " the ", " and ", " you ", " is ", " are ", " that ", " with ", " this " };

        public static GuardVerdict Check(string text, CharacterProfile speaker, int maxCharacters)
        {
            if (string.IsNullOrWhiteSpace(text)) return GuardVerdict.Empty;
            if (text.Length > maxCharacters) return GuardVerdict.TooLong;
            if (text.IndexOfAny(new[] { '{', '}', '<', '>', '*', '#', '`', '[' }) >= 0) return GuardVerdict.Markup;
            string folded = " " + TurkishText.Fold(text).Replace(',', ' ').Replace('.', ' ') + " ";
            foreach (string b in BreaksFiction) if (folded.Contains(b)) return GuardVerdict.BreaksFiction;
            if (EnglishTells.Count(folded.Contains) >= 2) return GuardVerdict.NotTurkish;
            foreach (string f in speaker.ForbiddenFacts)
                if (f.Split(new[] { '+' }, StringSplitOptions.RemoveEmptyEntries).All(part => folded.Contains(TurkishText.Fold(part.Trim()))))
                    return GuardVerdict.ForbiddenFact;
            return GuardVerdict.Ok;
        }
    }

    /// <summary>Wraps a remote model with a cache, a per-minute limit, a timeout and a circuit breaker.</summary>
    public sealed class GuardedRemoteDialogue
    {
        private const int CacheLimit = 200;
        private readonly IRemoteDialogue _remote;
        private readonly Func<double> _clockSeconds;
        private readonly int _perMinute;
        private readonly TimeSpan _timeout;
        private readonly Dictionary<string, string> _cache = new Dictionary<string, string>();
        private readonly Queue<string> _cacheOrder = new Queue<string>();
        private readonly Queue<double> _calls = new Queue<double>();
        private int _failures;
        private double _openUntil;

        public string LastRejection { get; private set; } = "";

        public GuardedRemoteDialogue(IRemoteDialogue remote, Func<double> clockSeconds, int perMinute = 12, double timeoutSeconds = 4)
        {
            _remote = remote;
            _clockSeconds = clockSeconds;
            _perMinute = perMinute;
            _timeout = TimeSpan.FromSeconds(timeoutSeconds);
        }

        /// <summary>Returns the model's wording, or the authored line if anything at all goes wrong. Never throws.</summary>
        public async Task<(string text, bool remote)> RephraseAsync(RemoteDialogueRequest request, CharacterProfile speaker, CancellationToken cancel)
        {
            LastRejection = "";
            if (_cache.TryGetValue(request.CacheKey, out string cached)) return (cached, true);
            double now = _clockSeconds();
            if (now < _openUntil) return Reject("devre_acik", request);
            while (_calls.Count > 0 && now - _calls.Peek() > 60) _calls.Dequeue();
            if (_calls.Count >= _perMinute) return Reject("istek_siniri", request);
            _calls.Enqueue(now);
            try
            {
                using (CancellationTokenSource linked = CancellationTokenSource.CreateLinkedTokenSource(cancel))
                {
                    Task<string> call = _remote.CompleteAsync(request, linked.Token);
                    Task finished = await Task.WhenAny(call, Task.Delay(_timeout, cancel));
                    if (finished != call) { linked.Cancel(); return Fail("zaman_asimi", request); }
                    string text = (await call)?.Trim() ?? "";
                    GuardVerdict v = UtteranceGuard.Check(text, speaker, request.MaxCharacters);
                    if (v != GuardVerdict.Ok) return Reject(v.ToString(), request);
                    _failures = 0;
                    Remember(request.CacheKey, text);
                    return (text, true);
                }
            }
            catch (Exception e) when (!(e is OutOfMemoryException))
            {
                return Fail(e.GetType().Name, request);
            }
        }

        private (string, bool) Reject(string why, RemoteDialogueRequest r) { LastRejection = why; return (r.AuthoredLine, false); }

        private (string, bool) Fail(string why, RemoteDialogueRequest r)
        {
            if (++_failures >= 3) { _openUntil = _clockSeconds() + 120; _failures = 0; }
            return Reject(why, r);
        }

        private void Remember(string key, string text)
        {
            _cache[key] = text;
            _cacheOrder.Enqueue(key);
            if (_cacheOrder.Count > CacheLimit) _cache.Remove(_cacheOrder.Dequeue());
        }
    }
}
