using System;
using System.Collections.Generic;
using System.Linq;

namespace SonKayit.Core
{
    /// <summary>
    /// The whole game without pictures or sound: people, story, bag, missions, things to use and scripted scenes.
    /// Unity shows this model and feeds it input. Tests drive the same class to play a chapter from start to end.
    /// </summary>
    public sealed class GameModel
    {
        private readonly Dictionary<string, InteractionDefinition> _interactions;
        private readonly Dictionary<string, CodeLock> _locks = new Dictionary<string, CodeLock>();

        public GameContent Content { get; }
        public QualityProfile Quality { get; }
        public WorldSimulation World { get; private set; }
        public StoryState Story { get; } = new StoryState();
        public Inventory Inventory { get; }
        public MissionLog Missions { get; }
        public IntentParser Parser { get; }
        public double PlaySeconds { get; private set; }

        /// <summary>A scene became due. The listener plays it with <see cref="ApplyStep"/>.</summary>
        public event Action<SceneScript> SceneDue;

        public GameModel(GameContent content, QualityProfile quality, ulong seed)
        {
            Content = content;
            Quality = quality;
            World = new WorldSimulation(content.World, content.Characters, quality, seed) { PlayerPlace = ChapterOne.StartPlace };
            foreach (string link in ChapterOne.ClosedLinks) StoryEffects.TryApply(link, Story, World, null);
            World.DarkPlaces.Add("b1_vardiya");
            Inventory = new Inventory(content.Items);
            Missions = new MissionLog(content.Missions, Story);
            Parser = new IntentParser(content.Language);
            _interactions = content.Interactions.ToDictionary(i => i.Id);
        }

        public InteractionDefinition Interaction(string id) => _interactions.TryGetValue(id, out InteractionDefinition d) ? d : throw new KeyNotFoundException("Etkileşim bulunamadı: " + id);
        private static string UsedFlag(string id) => "kullanildi." + id;
        private static string PlayedFlag(string id) => "sahne." + id;
        public bool WasUsed(string id) => Story.Flag(UsedFlag(id));
        public bool HasPlayed(string scene) => Story.Flag(PlayedFlag(scene));

        public bool IsAvailable(string id)
        {
            InteractionDefinition d = Interaction(id);
            if (d.Once && WasUsed(id)) return false;
            if (d.Takes && (Inventory.Has(d.Item) || WasUsed(id))) return false;
            if (d.Kind == "tus_takimi" && Lock(d).IsOpen) return false;
            return Condition.Parse(d.When).Test(Story);
        }

        public InteractionResult Use(string id)
        {
            InteractionDefinition d = Interaction(id);
            var r = new InteractionResult { Definition = d };
            if (!IsAvailable(id)) return r;
            if (d.Needs.Length > 0 && !Inventory.Has(d.Needs)) { r.Outcome = InteractionOutcome.Blocked; r.Thought = d.Blocked; return r; }
            if (d.Kind == "tus_takimi") { r.Outcome = InteractionOutcome.NeedsCode; return r; }
            Complete(d, r);
            return r;
        }

        private void Complete(InteractionDefinition d, InteractionResult r)
        {
            r.Outcome = InteractionOutcome.Done;
            r.Thought = WasUsed(d.Id) && d.Again.Length > 0 ? d.Again : d.Thought;
            if (d.Item.Length > 0)
            {
                if (d.Takes) Inventory.Add(d.Item);
                // Tapes teach when they are played, not when they are picked up.
                r.Item = Content.Items.First(i => i.Id == d.Item).Kind == "kaset" ? Inventory.Definition(d.Item) : Inventory.Examine(d.Item, Story);
            }
            Story.Set(UsedFlag(d.Id));
            foreach (string e in d.Effects) Apply(e);
            if (d.Noise > 0f)
                World.Raise(new WorldEvent(EventKind.StrangeSound, "", "", d.Noise) { Place = d.Place, Time = World.Now, Ambiguity = 0.5f, Summary = "Koridordan bir ses geldi." });
        }

        private CodeLock Lock(InteractionDefinition d)
        {
            if (!_locks.TryGetValue(d.Id, out CodeLock l))
            {
                _locks[d.Id] = l = new CodeLock(d.Code);
                if (WasUsed(d.Id)) l.ForceOpen();
            }
            return l;
        }

        public int CodeLength(string id) => Lock(Interaction(id)).Length;

        public CodeLock.Result EnterCode(string id, string digits)
        {
            InteractionDefinition d = Interaction(id);
            CodeLock.Result result = Lock(d).Enter(digits, PlaySeconds);
            if (result == CodeLock.Result.Wrong) Story.Add("kod_hatasi", 1);
            if (result == CodeLock.Result.Open && !WasUsed(id)) Complete(d, new InteractionResult());
            return result;
        }

        /// <summary>Plays a tape from the bag.</summary>
        public ItemDefinition Listen(string itemId) => Inventory.Examine(itemId, Story);

        public void Apply(string effect)
        {
            if (!StoryEffects.TryApply(effect, Story, World, Inventory)) throw new FormatException("Bilinmeyen etki: " + effect);
        }

        public void ApplyStep(SceneStep step) { foreach (string e in step.Effects) Apply(e); }

        public IEnumerable<(int index, SceneStep step)> StepsNow(SceneScript scene)
        {
            for (int i = 0; i < scene.Steps.Count; i++)
                if (Condition.Parse(scene.Steps[i].When).Test(Story)) yield return (i, scene.Steps[i]);
        }

        /// <param name="listening">False while a conversation, a scene or a menu has the player's attention. Scenes wait their turn.</param>
        public void Tick(float seconds, bool listening = true)
        {
            PlaySeconds += seconds;
            World.Tick(seconds);
            Missions.Refresh();
            if (!listening) return;
            foreach (SceneScript s in Content.Scenes)
            {
                if (HasPlayed(s.Id) || !Condition.Parse(s.When).Test(Story)) continue;
                Story.Set(PlayedFlag(s.Id));
                SceneDue?.Invoke(s);
                return;
            }
        }

        /// <summary>YANKI hears the player everywhere, Elif only over the radio or face to face, everyone else only in the same room.</summary>
        public bool CanTalk(string id)
        {
            if (!Content.Dialogue.ContainsKey(id)) return false;
            NpcMind m = World.Mind(id);
            if (m.Profile.Omnipresent) return Story.Flag("odadan_cikti") || HasPlayed("acilis");
            return m.Place == World.PlayerPlace || id == "elif" && Story.Flag("telsiz_var");
        }

        public Conversation Talk(string id)
        {
            if (!CanTalk(id)) return null;
            return new Conversation(World.Mind(id), Story, Content.Dialogue[id], Content.Language, Parser, World) { Items = Inventory };
        }

        public SaveGame Export(PlayerSnapshot body)
        {
            body.Items = new List<string>(Inventory.Items);
            body.Examined = Inventory.Examined.ToList();
            return new SaveGame
            {
                SavedAtUtc = DateTime.UtcNow.ToString("o"), PlaySeconds = PlaySeconds, PlaceName = World.Place(World.PlayerPlace)?.Name ?? "",
                Player = body, Story = Story.Data, World = World.Export()
            };
        }

        public void Import(SaveGame game)
        {
            Story.Import(game.Story);
            World.Import(game.World);
            Inventory.Import(new List<string>(game.Player.Items), game.Player.Examined);
            PlaySeconds = game.PlaySeconds;
            _locks.Clear();
            Missions.Refresh();
        }
    }
}
