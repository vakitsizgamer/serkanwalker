using System.Collections.Generic;

namespace SonKayit.Core
{
    /// <summary>Fixed traits, all 0..1. Learning never writes to this class, so characters cannot drift out of character.</summary>
    public sealed class Personality
    {
        public float Openness = 0.5f;
        public float Conscientiousness = 0.5f;
        public float Extraversion = 0.5f;
        public float Agreeableness = 0.5f;
        public float Stability = 0.5f;
        public float Suspicion = 0.5f;
        public float Forgiveness = 0.5f;
        public float Humor = 0.5f;
        public float Courage = 0.5f;
        public float Honesty = 0.5f;
    }

    public sealed class Fear
    {
        public string Tag = "";
        public float Severity = 0.5f;
    }

    /// <summary>A motivation. Events tagged with something it supports feel good; events tagged with a threat feel bad.</summary>
    public sealed class Goal
    {
        public string Id = "";
        public string Description = "";
        public float Priority = 0.5f;
        public List<string> Supports = new List<string>();
        public List<string> Threatens = new List<string>();
    }

    public sealed class RoutineSlot
    {
        public string From = "00:00";
        public string To = "24:00";
        public string Place = "";
        public string Action = "";
    }

    public sealed class RelationshipSeed
    {
        public string With = "";
        public float Trust = 0.5f;
        public float Affection = 0.5f;
        public float Respect = 0.5f;
        public float Fear;
        public float Suspicion;
        public string Note = "";
    }

    public sealed class BackstoryMemory
    {
        public string Id = "";
        public int Day;
        public string Kind = "SmallTalk";
        public string Actor = "";
        public string Target = "";
        public string Place = "";
        public List<string> Tags = new List<string>();
        public float Importance = 0.8f;
        public float Valence;
        public string Emotion = "";
        public string Summary = "";
    }

    /// <summary>Authored character sheet, loaded from karakterler.json.</summary>
    public sealed class CharacterProfile
    {
        public string Id = "";
        public string Name = "";
        public int Age;
        public string Role = "";
        public string Biography = "";
        public string Secret = "";
        public string SpeechStyle = "";
        public Personality Personality = new Personality();
        public List<Fear> Fears = new List<Fear>();
        public List<Goal> Goals = new List<Goal>();
        public List<string> Likes = new List<string>();
        public List<string> Dislikes = new List<string>();
        public List<RelationshipSeed> Relationships = new List<RelationshipSeed>();
        public List<BackstoryMemory> Backstory = new List<BackstoryMemory>();
        public List<RoutineSlot> Routine = new List<RoutineSlot>();
        /// <summary>0 = normal, 1 = cannot form lasting memories (Hasan). Shortens episodic retention only.</summary>
        public float MemoryImpairment;
        /// <summary>Hears the whole facility through cameras and speakers (YANKI).</summary>
        public bool Omnipresent;
        /// <summary>Facts this character must never state, even through an external language model.</summary>
        public List<string> ForbiddenFacts = new List<string>();
    }

    public sealed class CharacterDatabase
    {
        public int Version = 1;
        public List<CharacterProfile> Characters = new List<CharacterProfile>();

        public CharacterProfile Get(string id)
        {
            foreach (CharacterProfile c in Characters) if (c.Id == id) return c;
            throw new KeyNotFoundException("Karakter bulunamadı: " + id);
        }
    }
}
