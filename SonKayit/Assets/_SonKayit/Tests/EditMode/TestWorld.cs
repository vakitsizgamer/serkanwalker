using System;
using System.IO;
using SonKayit.Core;

namespace SonKayit.Tests
{
    /// <summary>Loads the shipped data files, so tests exercise the real game content rather than fixtures.</summary>
    internal sealed class TestWorld
    {
        private static GameContent _content;
        public readonly WorldSimulation World;
        public readonly StoryState Story = new StoryState();
        public readonly IntentParser Parser;

        public static GameContent Content => _content ?? (_content = GameContent.Load(Read));

        public TestWorld(ulong seed = 7, QualityProfile quality = null)
        {
            World = new WorldSimulation(Content.World, Content.Characters, quality ?? QualityProfile.PcHigh(), seed);
            Parser = new IntentParser(Content.Language);
        }

        public NpcMind Hasan => World.Mind("hasan");
        public NpcMind Elif => World.Mind("elif");
        public NpcMind Tarik => World.Mind("tarik");
        public NpcMind Yanki => World.Mind("yanki");

        public Conversation Talk(string id)
        {
            NpcMind m = World.Mind(id);
            if (!m.Profile.Omnipresent) World.PlayerPlace = m.Place;
            return new Conversation(m, Story, Content.Dialogue[id], Content.Language, Parser, World);
        }

        public WorldEvent Event(EventKind kind, string target, float magnitude = 0.7f, params string[] tags)
        {
            NpcMind t = World.Mind(target);
            return new WorldEvent(kind, NpcMind.Player, target, magnitude, tags) { Time = World.Now, Place = t.Place, Summary = kind + " → " + target };
        }

        private static string Read(string name) => File.ReadAllText(Path.Combine(DataFolder(), name + ".json"));

        public static string DataFolder()
        {
            const string relative = "Assets/_SonKayit/Resources/Veri";
            for (var d = new DirectoryInfo(Directory.GetCurrentDirectory()); d != null; d = d.Parent)
            {
                string p = Path.Combine(d.FullName, relative);
                if (Directory.Exists(p)) return p;
            }
            throw new DirectoryNotFoundException(relative);
        }
    }
}
