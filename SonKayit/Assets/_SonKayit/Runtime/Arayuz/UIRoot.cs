using System.Collections.Generic;
using System.Linq;
using SonKayit.Core;
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.UIElements;

namespace SonKayit
{
    /// <summary>Owns every screen and decides which one is on top. Lives with <see cref="GameApp"/> across scenes.</summary>
    public sealed class UIRoot : MonoBehaviour
    {
        private GameApp _app;
        private VisualElement _root;
        private readonly List<View> _modals = new List<View>();
        private ReaderView _reader;
        private KeypadView _keypad;
        private BagView _bag;
        private PauseView _pause;
        private SettingsView _settings;
        private SlotsView _slots;
        private MainMenuView _menu;
        private ChapterEndView _chapterEnd;
        private TouchControls _touch;
        private InputAction _cancel;

        public HudView Hud { get; private set; }
        public DialogueView Dialogue { get; private set; }
        public static bool Typing { get; set; }
        /// <summary>True in the frame in which the player tapped the subtitle area to move on.</summary>
        public static bool SkipTapped { get; set; }

        public bool ModalOpen => _modals.Any(m => m.IsOpen);

        public void Init(GameApp app)
        {
            _app = app;
            var document = gameObject.AddComponent<UIDocument>();
            document.panelSettings = Resources.Load<PanelSettings>("Arayuz/PanelAyarlari") ?? MakePanel();
            _root = document.rootVisualElement;
            _root.styleSheets.Add(Resources.Load<StyleSheet>("Arayuz/SonKayit"));
            _root.AddToClassList("kok");
            Hud = new HudView(app, _root);
            _touch = new TouchControls(app, _root);
            Dialogue = new DialogueView(app, _root);
            _modals.Add(_reader = new ReaderView(app, _root));
            _modals.Add(_keypad = new KeypadView(app, _root));
            _modals.Add(_bag = new BagView(app, _root));
            _modals.Add(_pause = new PauseView(app, _root));
            _modals.Add(_slots = new SlotsView(app, _root));
            _modals.Add(_settings = new SettingsView(app, _root));
            _modals.Add(_chapterEnd = new ChapterEndView(app, _root));
            _menu = new MainMenuView(app, _root);
            _cancel = new InputAction("Geri", InputActionType.Button);
            _cancel.AddBinding("<Keyboard>/escape");
            _cancel.AddBinding("<Gamepad>/buttonEast");
            _cancel.performed += _ => CancelTop();
            _cancel.Enable();
            ApplyAccessibility();
        }

        private void OnDestroy() => _cancel?.Dispose();

        /// <summary>Normally the project setup creates this asset. This copy keeps the Editor usable before that has run.</summary>
        private static PanelSettings MakePanel()
        {
            var p = ScriptableObject.CreateInstance<PanelSettings>();
            p.themeStyleSheet = Resources.Load<ThemeStyleSheet>("Arayuz/SonKayitTema");
            p.scaleMode = PanelScaleMode.ScaleWithScreenSize;
            p.referenceResolution = new Vector2Int(1920, 1080);
            p.screenMatchMode = PanelScreenMatchMode.MatchWidthOrHeight;
            p.match = 1f;
            return p;
        }

        public void ApplyAccessibility()
        {
            float s = _app.Settings.TextScale;
            _root.EnableInClassList("yazi-orta", s > 1.1f && s <= 1.3f);
            _root.EnableInClassList("yazi-buyuk", s > 1.3f);
            _root.EnableInClassList("dokunmatik", GameInput.TouchFirst);
            Hud.ApplySettings();
            _touch.ApplySettings();
        }

        private void CancelTop()
        {
            // The same key opens the pause menu during play; that is handled by the chapter, which runs only when nothing is open.
            View top = _modals.Where(m => m.IsOpen).OrderBy(m => _root.IndexOf(m.Root)).LastOrDefault();
            if (top != null && Time.frameCount != _openedFrame) top.Cancel();
        }

        private int _openedFrame;
        private void OpenModal(View v) { _openedFrame = Time.frameCount; v.Show(); Pause(_pause.IsOpen || v == _chapterEnd); }

        /// <summary>Only the pause menu stops time. Reading a note does not.</summary>
        private static void Pause(bool paused) { Time.timeScale = paused ? 0f : 1f; AudioListener.pause = paused; }

        private void Update()
        {
            SkipTapped = false;
            Hud.Tick(Time.unscaledDeltaTime);
            bool playing = _app.Model != null && _app.Input.Enabled;
            _touch.SetVisible(GameInput.TouchFirst && playing);
            if (playing || _app.Model == null && !_menu.IsOpen) return;
            if (!_pause.IsOpen && !_slots.IsOpen && !_settings.IsOpen && !_chapterEnd.IsOpen && Time.timeScale == 0f) Pause(false);
        }

        private void LateUpdate()
        {
            bool free = _menu.IsOpen || ModalOpen || Dialogue.IsOpen;
            if (GameInput.TouchFirst) return;
            UnityEngine.Cursor.lockState = free ? CursorLockMode.None : CursorLockMode.Locked;
            UnityEngine.Cursor.visible = free && !_app.Input.UsingGamepad;
        }

        public void ShowMenu()
        {
            foreach (View m in _modals) m.Hide();
            Dialogue.Hide();
            Hud.Hide();
            Pause(false);
            _menu.Show();
        }

        public void ShowHud() { _menu.Hide(); foreach (View m in _modals) m.Hide(); Hud.Show(); Hud.Fade(0f, 0.8f); }
        public void ShowLoading() { Hud.Show(); Hud.Fade(1f, 0f); _menu.Hide(); foreach (View m in _modals) m.Hide(); Pause(false); }

        public void OpenReader(ItemDefinition item, string thought) { _reader.Set(item, thought); OpenModal(_reader); }
        public void OpenKeypad(string interaction) { _keypad.Set(interaction); OpenModal(_keypad); }
        public void OpenBag() => OpenModal(_bag);
        public void OpenPause() => OpenModal(_pause);
        public void OpenSettings() => OpenModal(_settings);
        public void OpenSlots(bool saving) { _slots.Set(saving); OpenModal(_slots); }
        public void ShowChapterEnd() => OpenModal(_chapterEnd);
        public void Toast(string text) => Hud.Toast(text);
    }
}
