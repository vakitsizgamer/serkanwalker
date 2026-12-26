using System;
using System.Collections.Generic;
using System.Globalization;

namespace SonKayit.Core
{
    public interface IVariables
    {
        /// <summary>Returns false if the name is unknown. Booleans are 0 or 1.</summary>
        bool TryRead(string name, out float value);
    }

    /// <summary>
    /// Small safe expression language for story data: numbers, names, comparison, &amp;&amp;, ||, !, + - and parentheses.
    /// Example: "guven &gt; 0.4 &amp;&amp; !bayrak.hasan_tanisti". Unknown names throw, so typos are caught by the content tests.
    /// </summary>
    public sealed class Condition
    {
        private delegate float Node(IVariables v);

        private static readonly Dictionary<string, Condition> Cache = new Dictionary<string, Condition>();
        public static readonly Condition Always = new Condition(_ => 1f, 0, new List<string>());

        private readonly Node _root;
        /// <summary>Number of tests. More specific lines win over generic ones.</summary>
        public int Specificity { get; }
        public IReadOnlyList<string> Names { get; }

        private Condition(Node root, int specificity, List<string> names) { _root = root; Specificity = specificity; Names = names; }

        public bool Test(IVariables v) => _root(v) != 0f;
        public float Value(IVariables v) => _root(v);

        public static Condition Parse(string text)
        {
            if (string.IsNullOrWhiteSpace(text)) return Always;
            lock (Cache)
            {
                if (Cache.TryGetValue(text, out Condition c)) return c;
                var p = new Parser(text);
                Node root = p.Or();
                p.End();
                return Cache[text] = new Condition(root, Math.Max(1, p.Tests), p.Names);
            }
        }

        private sealed class Parser
        {
            private readonly string _s;
            private int _i;
            public int Tests;
            public readonly List<string> Names = new List<string>();

            public Parser(string s) => _s = s;

            private void Skip() { while (_i < _s.Length && char.IsWhiteSpace(_s[_i])) _i++; }

            private bool Take(string op)
            {
                Skip();
                if (string.CompareOrdinal(_s, _i, op, 0, op.Length) != 0) return false;
                _i += op.Length;
                return true;
            }

            public void End()
            {
                Skip();
                if (_i < _s.Length) throw Error("beklenmeyen karakter '" + _s[_i] + "'");
            }

            private FormatException Error(string m) => new FormatException($"Koşul hatası ({m}): {_s}");

            public Node Or()
            {
                Node l = And();
                while (Take("||")) { Node a = l, b = And(); l = v => a(v) != 0f || b(v) != 0f ? 1f : 0f; }
                return l;
            }

            private Node And()
            {
                Node l = Compare();
                while (Take("&&")) { Node a = l, b = Compare(); l = v => a(v) != 0f && b(v) != 0f ? 1f : 0f; }
                return l;
            }

            private Node Compare()
            {
                Node a = Sum();
                Tests++;
                if (Take(">=")) { Node b = Sum(); return v => a(v) >= b(v) ? 1f : 0f; }
                if (Take("<=")) { Node b = Sum(); return v => a(v) <= b(v) ? 1f : 0f; }
                if (Take("==")) { Node b = Sum(); return v => Math.Abs(a(v) - b(v)) < 1e-4f ? 1f : 0f; }
                if (Take("!=")) { Node b = Sum(); return v => Math.Abs(a(v) - b(v)) >= 1e-4f ? 1f : 0f; }
                if (Take(">")) { Node b = Sum(); return v => a(v) > b(v) ? 1f : 0f; }
                if (Take("<")) { Node b = Sum(); return v => a(v) < b(v) ? 1f : 0f; }
                return a;
            }

            private Node Sum()
            {
                Node l = Unary();
                while (true)
                {
                    if (Take("+")) { Node a = l, b = Unary(); l = v => a(v) + b(v); }
                    else if (Take("-")) { Node a = l, b = Unary(); l = v => a(v) - b(v); }
                    else return l;
                }
            }

            private Node Unary()
            {
                Skip();
                if (_i < _s.Length && _s[_i] == '!' && (_i + 1 >= _s.Length || _s[_i + 1] != '='))
                {
                    _i++;
                    Node a = Unary();
                    return v => a(v) != 0f ? 0f : 1f;
                }
                if (Take("("))
                {
                    Node a = Or();
                    if (!Take(")")) throw Error("')' eksik");
                    return a;
                }
                Skip();
                int start = _i;
                if (_i < _s.Length && char.IsDigit(_s[_i]))
                {
                    while (_i < _s.Length && (char.IsDigit(_s[_i]) || _s[_i] == '.')) _i++;
                    float n = float.Parse(_s.Substring(start, _i - start), CultureInfo.InvariantCulture);
                    return _ => n;
                }
                while (_i < _s.Length && (char.IsLetterOrDigit(_s[_i]) || _s[_i] == '_' || _s[_i] == '.')) _i++;
                if (_i == start) throw Error("ad ya da sayı bekleniyordu");
                string name = _s.Substring(start, _i - start);
                Names.Add(name);
                return v => v.TryRead(name, out float value) ? value : throw new KeyNotFoundException("Bilinmeyen koşul değişkeni: " + name);
            }
        }
    }
}
