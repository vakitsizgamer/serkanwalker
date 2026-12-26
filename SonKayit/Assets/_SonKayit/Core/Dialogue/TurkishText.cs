using System.Collections.Generic;
using System.Text;

namespace SonKayit.Core
{
    public enum TurkishCase { Nominative, Accusative, Dative, Locative, Ablative, Genitive, Instrumental }

    /// <summary>Turkish-specific text handling: dotted and dotless i, vowel harmony, apostrophes and tolerant matching.</summary>
    public static class TurkishText
    {
        private const string Vowels = "aeıioöuüâîû";
        private const string Voiceless = "fstkçşhp";

        /// <summary>Lower-case with Turkish rules (I→ı, İ→i) without depending on the device's culture data.</summary>
        public static string ToLower(string s)
        {
            var b = new StringBuilder(s.Length);
            foreach (char c in s) b.Append(c == 'I' ? 'ı' : c == 'İ' ? 'i' : char.ToLowerInvariant(c));
            return b.ToString();
        }

        /// <summary>Folds to plain ASCII so "yankı", "YANKI" and "yanki" all match. Players on phones often skip Turkish letters.</summary>
        public static string Fold(string s)
        {
            var b = new StringBuilder(s.Length);
            foreach (char c in ToLower(s))
                switch (c)
                {
                    case 'ı': case 'î': b.Append('i'); break;
                    case 'ö': b.Append('o'); break;
                    case 'ü': case 'û': b.Append('u'); break;
                    case 'ş': b.Append('s'); break;
                    case 'ç': b.Append('c'); break;
                    case 'ğ': b.Append('g'); break;
                    case 'â': b.Append('a'); break;
                    case '\u0307': break; // combining dot left behind by some keyboards
                    default: b.Append(c); break;
                }
            return b.ToString();
        }

        /// <summary>Folded words. Anything after an apostrophe is a suffix and is dropped: "YANKI'nin" gives "yanki".</summary>
        public static List<string> Tokens(string s)
        {
            var list = new List<string>();
            var word = new StringBuilder();
            bool inSuffix = false;
            foreach (char c in Fold(s) + " ")
            {
                if (char.IsLetterOrDigit(c))
                {
                    if (!inSuffix) word.Append(c);
                    continue;
                }
                if (word.Length > 0) list.Add(word.ToString());
                word.Clear();
                inSuffix = c == '\'' || c == '\u2019';
            }
            return list;
        }

        /// <summary>Adds a case ending to a proper name with vowel harmony and an apostrophe: Elif'e, Tarık'tan, Nermin'in.</summary>
        public static string Inflect(string name, TurkishCase c)
        {
            if (string.IsNullOrEmpty(name) || c == TurkishCase.Nominative) return name;
            char last = ToLower(name)[name.Length - 1];
            char v = LastVowel(name);
            bool endsInVowel = Vowels.IndexOf(last) >= 0;
            bool back = "aıouâû".IndexOf(v) >= 0;
            bool round = "oöuüû".IndexOf(v) >= 0;
            string narrow = back ? round ? "u" : "ı" : round ? "ü" : "i";
            string wide = back ? "a" : "e";
            string d = Voiceless.IndexOf(last) >= 0 ? "t" : "d";
            switch (c)
            {
                case TurkishCase.Accusative: return name + "'" + (endsInVowel ? "y" : "") + narrow;
                case TurkishCase.Dative: return name + "'" + (endsInVowel ? "y" : "") + wide;
                case TurkishCase.Locative: return name + "'" + d + wide;
                case TurkishCase.Ablative: return name + "'" + d + wide + "n";
                case TurkishCase.Genitive: return name + "'" + (endsInVowel ? "n" : "") + narrow + "n";
                default: return name + "'" + (endsInVowel ? "y" : "") + "l" + wide;
            }
        }

        private static char LastVowel(string s)
        {
            string l = ToLower(s);
            for (int i = l.Length - 1; i >= 0; i--) if (Vowels.IndexOf(l[i]) >= 0) return l[i];
            return 'e';
        }
    }
}
