using System;
using System.Collections.Generic;
using Newtonsoft.Json;

namespace SonKayit.Core
{
    /// <summary>All authored data. The caller supplies file contents, so the same loader works in Unity, in tests and in the AI Lab.</summary>
    public sealed class GameContent
    {
        public static readonly string[] Speakers = { "hasan", "elif", "yanki" };

        public CharacterDatabase Characters;
        public WorldData World;
        public LanguageData Language;
        public List<ItemDefinition> Items;
        public List<MissionDefinition> Missions;
        public List<InteractionDefinition> Interactions;
        public List<SceneScript> Scenes;
        public List<AchievementDefinition> Achievements;
        public Dictionary<string, DialogueFile> Dialogue = new Dictionary<string, DialogueFile>();

        /// <param name="read">Returns the text of "karakterler", "dunya" and so on, without extension.</param>
        public static GameContent Load(Func<string, string> read)
        {
            var c = new GameContent
            {
                Characters = Parse<CharacterDatabase>(read, "karakterler"),
                World = Parse<WorldData>(read, "dunya"),
                Language = Parse<LanguageData>(read, "dil"),
                Items = Parse<List<ItemDefinition>>(read, "esyalar"),
                Missions = Parse<List<MissionDefinition>>(read, "gorevler"),
                Interactions = Parse<List<InteractionDefinition>>(read, "etkilesimler"),
                Scenes = Parse<List<SceneScript>>(read, "sahneler"),
                Achievements = Parse<List<AchievementDefinition>>(read, "basarimlar")
            };
            foreach (string s in Speakers) c.Dialogue[s] = Parse<DialogueFile>(read, "diyalog_" + s);
            return c;
        }

        private static T Parse<T>(Func<string, string> read, string name)
        {
            // Unknown fields are errors: a misspelt key in story data should fail at load, not vanish.
            var settings = new JsonSerializerSettings { MissingMemberHandling = MissingMemberHandling.Error };
            try { return JsonConvert.DeserializeObject<T>(read(name), settings); }
            catch (JsonException e) { throw new FormatException($"Veri dosyası okunamadı: {name}.json ({e.Message})", e); }
        }
    }
}
