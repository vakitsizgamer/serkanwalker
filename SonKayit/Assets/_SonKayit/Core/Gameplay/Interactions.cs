using System;
using System.Collections.Generic;
using System.Linq;

namespace SonKayit.Core
{
    /// <summary>Something in the room the player can use. The Unity object only knows this entry's id.</summary>
    public sealed class InteractionDefinition
    {
        public string Id = "";
        public string Place = "";
        /// <summary>bak | not | esya | kapi | tus_takimi | okuyucu | pano | asansor</summary>
        public string Kind = "bak";
        public string Prompt = "";
        /// <summary>Not offered at all while this is false.</summary>
        public string When = "";
        /// <summary>Item required. Without it the player gets <see cref="Blocked"/>.</summary>
        public string Needs = "";
        public string Blocked = "";
        /// <summary>Item read or picked up.</summary>
        public string Item = "";
        /// <summary>The item goes into the bag. Otherwise it is only looked at and stays where it is.</summary>
        public bool Takes;
        /// <summary>What the player character thinks or says the first time, and afterwards.</summary>
        public string Thought = "";
        public string Again = "";
        public List<string> Effects = new List<string>();
        public bool Once;
        /// <summary>Seconds the button must be held. 0 = a press.</summary>
        public float Hold;
        /// <summary>0..1. Characters nearby hear it.</summary>
        public float Noise;
        public string Code = "";
        public int Engram;
    }

    public enum InteractionOutcome { Unavailable, Blocked, Done, NeedsCode }

    public sealed class InteractionResult
    {
        public InteractionOutcome Outcome;
        public InteractionDefinition Definition;
        public ItemDefinition Item;
        public string Thought = "";
    }
}
