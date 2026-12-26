using System;
using System.Collections.Generic;

namespace SonKayit.Core
{
    /// <summary>One beat of a scripted scene: somebody says something, something happens in the room, or both.</summary>
    public sealed class SceneStep
    {
        /// <summary>yanki, elif, hasan, oyuncu, ani (a memory being read) or kaset. Empty for a silent beat.</summary>
        public string Speaker = "";
        public string Text = "";
        public string Tone = "notr";
        public string When = "";
        /// <summary>Seconds of silence before this beat.</summary>
        public float Wait;
        /// <summary>Instruction for the stage: lights, camera, sound. The scene code must know every cue used here.</summary>
        public string Cue = "";
        /// <summary>Opens a normal conversation with this character and waits until it ends.</summary>
        public string Talk = "";
        public List<string> Effects = new List<string>();
    }

    public sealed class SceneScript
    {
        public string Id = "";
        /// <summary>Starts by itself, once, as soon as this becomes true.</summary>
        public string When = "";
        /// <summary>Blocking scenes take the controls away. Others play over normal movement.</summary>
        public bool Blocking;
        public List<SceneStep> Steps = new List<SceneStep>();

        public string LineId(int step) => "sahne." + Id + "." + (step + 1);
    }

    /// <summary>Every cue the Unity layer implements. A test compares this list with the data, so a typo cannot pass silently.</summary>
    public static class SceneCues
    {
        public static readonly string[] All =
        {
            "karanlik", "goz_ac", "cizirti", "okuyucu_yak", "kristal_solar", "ani_basla", "ani_bitir", "telsiz_cizirti",
            "asansor_gel", "asansor_in", "bolum_sonu", "isik_titre"
        };
    }

    /// <summary>Turns text into speaking time, for lines that have no recording yet and for subtitle timing.</summary>
    public static class SpeechTiming
    {
        private const float SecondsPerSyllable = 0.175f;

        /// <summary>In Turkish every syllable has exactly one vowel, so counting vowels gives the syllables.</summary>
        public static int Syllables(string text)
        {
            int n = 0;
            foreach (char c in text) if (IsVowel(c)) n++;
            return n;
        }

        public static bool IsVowel(char c) => "aeıioöuüâîûAEIİOÖUÜÂÎÛ".IndexOf(c) >= 0;

        public static float PauseAfter(char c) => c == '…' ? 0.55f : c == '.' || c == '!' || c == '?' ? 0.4f : c == ',' || c == ':' || c == ';' ? 0.2f : 0f;

        public static float Duration(string text)
        {
            float t = Syllables(text) * SecondsPerSyllable;
            foreach (char c in text) t += PauseAfter(c);
            return Math.Max(0.8f, t);
        }
    }
}
