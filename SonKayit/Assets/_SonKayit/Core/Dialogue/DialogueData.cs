using System.Collections.Generic;

namespace SonKayit.Core
{
    /// <summary>An authored line. Selection works by matching, not by tree position, so lines react to whatever is true.</summary>
    public sealed class DialogueLine
    {
        public string Id = "";
        /// <summary>Intents this line can answer. "ani" = memory callback, "takip" = follow-up question, "anlamadim" = did not understand.</summary>
        public List<string> On = new List<string>();
        public string Topic = "";
        public string When = "";
        public string Text = "";
        /// <summary>Direction for voice and face, e.g. "yorgun", "alayci", "tedirgin".</summary>
        public string Tone = "notr";
        public string Gesture = "";
        /// <summary>Seconds of thinking before speaking.</summary>
        public float Pause = 0.4f;
        public bool Once;
        public float Weight = 1f;
        /// <summary>For "ani" lines: the kind of event being remembered.</summary>
        public string Memory = "";
        /// <summary>State changes: "bayrak:x", "guven:+0.05", "duygu:Curiosity:0.3", "konu:x", "bilgi:x", "soz:id:metin".</summary>
        public List<string> Effects = new List<string>();
        /// <summary>Suggested replies for touch screens and gamepads. Typing stays possible.</summary>
        public List<PlayerReply> Replies = new List<PlayerReply>();
    }

    public sealed class PlayerReply
    {
        public string Text = "";
        public string Intent = "";
        public string Topic = "";
        public string When = "";
        /// <summary>A factual claim, "name=true" or "name=false". Characters check it, now or much later.</summary>
        public string Claim = "";
        public List<string> Effects = new List<string>();
    }

    public sealed class DialogueFile
    {
        public string Speaker = "";
        public List<DialogueLine> Lines = new List<DialogueLine>();
        public List<PlayerReply> CommonReplies = new List<PlayerReply>();
    }

    public sealed class Utterance
    {
        public string Speaker = "";
        public string LineId = "";
        public string Text = "";
        public string Tone = "notr";
        public string Gesture = "";
        public float Pause;
        public Emotion? Feeling;
        /// <summary>0..1. Low values make the character look away while speaking.</summary>
        public float EyeContact = 0.8f;
        public bool FromRemoteModel;
        public List<PlayerReply> Replies = new List<PlayerReply>();
        /// <summary>Said right after this one: a memory that surfaced, or a question of their own. Its own line and voice clip.</summary>
        public Utterance Then;

        public string FullText => Then == null ? Text : Text + " " + Then.FullText;
        public bool Includes(string lineId) => LineId == lineId || Then != null && Then.Includes(lineId);
    }
}
