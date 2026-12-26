using System;
using System.IO;
using SonKayit.Core;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace SonKayit
{
    /// <summary>
    /// The one object that lives as long as the program. It creates itself before the first scene, so every scene can be
    /// started directly from the Editor.
    /// </summary>
    [DefaultExecutionOrder(-1000)]
    public sealed class GameApp : MonoBehaviour
    {
        public const string MenuScene = "AnaMenu";
        public const string AutoSlot = "otomatik";
        public static readonly string[] Slots = { AutoSlot, "kayit1", "kayit2", "kayit3" };

        public static GameApp Instance { get; private set; }

        public GameContent Content { get; private set; }
        public GameSettings Settings { get; private set; }
        public SaveSystem Saves { get; private set; }
        public AchievementBook Achievements { get; private set; }
        public GameInput Input { get; private set; }
        public DisplayService Display { get; private set; }
        public AudioDirector Audio { get; private set; }
        public UIRoot UI { get; private set; }
        /// <summary>The running game, or null in the menu.</summary>
        public GameModel Model { get; private set; }
        /// <summary>Set when a scene should place the player at a saved position.</summary>
        public PlayerSnapshot PendingBody { get; set; }

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.BeforeSceneLoad)]
        private static void Boot()
        {
            if (Instance != null) return;
            var go = new GameObject("GameApp");
            DontDestroyOnLoad(go);
            go.AddComponent<GameApp>();
        }

        private void Awake()
        {
            Instance = this;
            Content = GameContent.Load(name => Resources.Load<TextAsset>("Veri/" + name)?.text ?? throw new FileNotFoundException("Resources/Veri/" + name + ".json"));
            Settings = GameSettings.Load();
            Saves = new SaveSystem(new FileSaveStorage(Path.Combine(Application.persistentDataPath, "kayitlar")));
            Achievements = new AchievementBook(Content.Achievements, Settings.Achievements);
            Achievements.Earned += a => { Settings.Achievements.Add(a.Id); Settings.Save(); UI.Toast("Başarım: " + a.Title); Audio.PlayUI("basarim"); };
            Input = new GameInput(Settings);
            Display = gameObject.AddComponent<DisplayService>();
            Display.Init(Settings);
            Audio = gameObject.AddComponent<AudioDirector>();
            Audio.Init(Settings);
            UI = gameObject.AddComponent<UIRoot>();
            UI.Init(this);
            SceneManager.sceneLoaded += OnSceneLoaded;
        }

        private void OnDestroy()
        {
            if (Instance != this) return;
            SceneManager.sceneLoaded -= OnSceneLoaded;
            Input?.Dispose();
            Instance = null;
        }

        private void OnSceneLoaded(Scene scene, LoadSceneMode mode)
        {
            Time.timeScale = 1f;
            if (scene.name == MenuScene) { Model = null; UI.ShowMenu(); Audio.SetAmbience("menu"); }
        }

        private static QualityProfile AiProfile() => Application.isMobilePlatform ? QualityProfile.Android() : QualityProfile.PcHigh();

        public void NewGame()
        {
            Model = new GameModel(Content, AiProfile(), (ulong)DateTime.UtcNow.Ticks);
            PendingBody = null;
            LoadScene("Bolum1");
        }

        /// <summary>For pressing Play in a chapter scene without going through the menu.</summary>
        public GameModel ModelForScene() => Model ??= new GameModel(Content, AiProfile(), 7);

        public LoadStatus LoadGame(string slot)
        {
            (LoadStatus status, SaveGame game) = Saves.Load(slot);
            if (game == null) return status;
            Model = new GameModel(Content, AiProfile(), 7);
            Model.Import(game);
            PendingBody = game.Player;
            LoadScene(string.IsNullOrEmpty(game.Player.Scene) ? "Bolum1" : game.Player.Scene);
            return status;
        }

        public bool SaveGame(string slot)
        {
            ChapterStage stage = ChapterStage.Current;
            if (Model == null || stage == null || !stage.CanSave) return false;
            try { Saves.Save(slot, Model.Export(stage.Player.Snapshot())); return true; }
            catch (IOException e) { Debug.LogError("Kayıt yazılamadı: " + e.Message); return false; }
        }

        public void LoadScene(string scene)
        {
            UI.ShowLoading();
            SceneManager.LoadSceneAsync(scene);
        }

        /// <summary>Phones can end a paused program at any moment.</summary>
        private void OnApplicationPause(bool paused) { if (paused) SaveGame(AutoSlot); }
    }
}
