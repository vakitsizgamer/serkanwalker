using System;
using System.Collections.Generic;
using System.Linq;
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.UIElements;

namespace SonKayit
{
    /// <summary>All settings. Every change applies at once and is saved when the screen closes.</summary>
    public sealed class SettingsView : View
    {
        private readonly ScrollView _list;
        private readonly (Button tab, Action fill)[] _tabs;
        private InputActionRebindingExtensions.RebindingOperation _rebind;
        private int _current;
        private GameSettings S => App.Settings;

        public SettingsView(GameApp app, VisualElement parent) : base(app, parent, "Ayarlar")
        {
            _list = Q<ScrollView>("liste");
            _tabs = new (Button, Action)[]
            {
                (Q<Button>("sekmeGoruntu"), Graphics), (Q<Button>("sekmeSes"), Sound), (Q<Button>("sekmeDil"), Language), (Q<Button>("sekmeKontrol"), Controls), (Q<Button>("sekmeErisim"), Accessibility)
            };
            for (int i = 0; i < _tabs.Length; i++) { int n = i; _tabs[i].tab.clicked += () => Select(n); }
            Q<Button>("kapat").clicked += Cancel;
        }

        public override void Show() { Select(_current); base.Show(); }

        public override void Cancel()
        {
            if (_rebind != null) { _rebind.Cancel(); return; }
            S.Save();
            Hide();
        }

        private void Select(int n)
        {
            _current = n;
            for (int i = 0; i < _tabs.Length; i++) _tabs[i].tab.EnableInClassList("dugme--secili", i == n);
            _list.Clear();
            _tabs[n].fill();
        }

        private void Graphics()
        {
            string[] levels = QualitySettings.names;
            Choice("Kalite", levels, Mathf.Max(0, Array.IndexOf(levels, S.Quality)), i => { S.Quality = levels[i]; App.Display.Apply(); });
            if (!Application.isMobilePlatform)
            {
                List<(int w, int h)> sizes = Screen.resolutions.Select(r => (r.width, r.height)).Distinct().OrderBy(r => r.width).ThenBy(r => r.height).ToList();
                if (sizes.Count == 0) sizes.Add((Screen.width, Screen.height));
                int now = sizes.FindIndex(r => r.w == (S.Width > 0 ? S.Width : Screen.width) && r.h == (S.Height > 0 ? S.Height : Screen.height));
                Choice("Çözünürlük", sizes.Select(r => $"{r.w} × {r.h}").ToArray(), Mathf.Max(0, now), i => { (S.Width, S.Height) = sizes[i]; App.Display.Apply(); });
                FullScreenMode[] modes = { FullScreenMode.FullScreenWindow, FullScreenMode.ExclusiveFullScreen, FullScreenMode.Windowed };
                Choice("Pencere", new[] { "Kenarlıksız tam ekran", "Tam ekran", "Pencere" }, Mathf.Max(0, Array.IndexOf(modes, (FullScreenMode)S.WindowMode)), i => { S.WindowMode = (int)modes[i]; App.Display.Apply(); });
                Toggle("Dikey eşitleme", S.VSync, v => { S.VSync = v; App.Display.Apply(); });
            }
            int[] limits = Application.isMobilePlatform ? new[] { 30, 60 } : new[] { 30, 60, 90, 120, 144, 0 };
            Choice("Kare hızı sınırı", limits.Select(l => l == 0 ? "Sınırsız" : l + " kare").ToArray(), Mathf.Max(0, Array.IndexOf(limits, S.FpsLimit)), i => { S.FpsLimit = limits[i]; App.Display.Apply(); });
            Slide("Görüntü ölçeği", S.RenderScale, 0.5f, 1.25f, "{0:P0}", v => { S.RenderScale = v; App.Display.Apply(); });
            Toggle("Uyarlanan çözünürlük", S.AdaptiveResolution, v => { S.AdaptiveResolution = v; App.Display.Apply(); }, "Kare hızı düşünce ya da telefon ısınınca görüntü ölçeğini kendiliğinden azaltır.");
            if (Application.isMobilePlatform) Toggle("Pil tasarrufu", S.BatterySaver, v => { S.BatterySaver = v; App.Display.Apply(); }, "30 kareye sabitler ve görüntü ölçeğini düşürür.");
        }

        private void Sound()
        {
            Slide("Ana ses", S.Master, 0f, 1f, "{0:P0}", v => { S.Master = v; App.Audio.ApplyVolumes(); });
            Slide("Konuşma", S.Voice, 0f, 1f, "{0:P0}", v => { S.Voice = v; App.Audio.ApplyVolumes(); });
            Slide("Efektler", S.Effects, 0f, 1f, "{0:P0}", v => { S.Effects = v; App.Audio.ApplyVolumes(); });
            Slide("Müzik", S.Music, 0f, 1f, "{0:P0}", v => S.Music = v);
        }

        private void Language()
        {
            Choice("Yazı dili", new[] { "Türkçe" }, 0, _ => { });
            Choice("Ses dili", new[] { "Türkçe" }, 0, _ => { });
            Toggle("Çevrim içi konuşma", S.RemoteDialogue, v => S.RemoteDialogue = v, "Kendi yazdığın cümlelere verilen yanıtları çeşitlendirir. Yazdıkların oyunun sunucusuna gider. Kapalıyken oyun aynı şekilde, tamamen çevrim dışı çalışır.");
        }

        private void Controls()
        {
            if (GameInput.TouchFirst)
            {
                Slide("Dokunma duyarlılığı", S.TouchSensitivity, 0.3f, 2.5f, "{0:0.0}", v => S.TouchSensitivity = v);
                Slide("Düğme boyutu", S.TouchScale, 0.7f, 1.4f, "{0:P0}", v => { S.TouchScale = v; App.UI.ApplyAccessibility(); });
                Slide("Düğme görünürlüğü", S.TouchOpacity, 0.15f, 1f, "{0:P0}", v => { S.TouchOpacity = v; App.UI.ApplyAccessibility(); });
                Toggle("Solak düzeni", S.TouchLeftHanded, v => { S.TouchLeftHanded = v; App.UI.ApplyAccessibility(); });
            }
            Slide("Fare duyarlılığı", S.MouseSensitivity, 0.2f, 3f, "{0:0.0}", v => S.MouseSensitivity = v);
            Slide("Oyun kolu duyarlılığı", S.StickSensitivity, 0.2f, 3f, "{0:0.0}", v => S.StickSensitivity = v);
            Toggle("Dikey bakışı ters çevir", S.InvertY, v => S.InvertY = v);
            foreach ((string name, InputAction action) in App.Input.Rebindable) Binding(name, action);
            _list.Add(MakeButton("Tuşları varsayılana döndür", () => { App.Input.ResetBindings(); Select(_current); }));
        }

        private void Accessibility()
        {
            Toggle("Altyazı", S.Subtitles, v => { S.Subtitles = v; App.UI.ApplyAccessibility(); });
            Toggle("Konuşanın adını göster", S.SpeakerNames, v => S.SpeakerNames = v);
            Toggle("Altyazı zemini", S.SubtitleBackground, v => { S.SubtitleBackground = v; App.UI.ApplyAccessibility(); });
            float[] sizes = { 1f, 1.2f, 1.4f };
            Choice("Yazı boyutu", new[] { "Normal", "Büyük", "Çok büyük" }, Mathf.Max(0, Array.IndexOf(sizes, S.TextScale)), i => { S.TextScale = sizes[i]; App.UI.ApplyAccessibility(); });
            Toggle("Hareketi azalt", S.ReducedMotion, v => S.ReducedMotion = v, "Kamera sarsıntısını ve koşarken görüş açısı değişimini kapatır.");
            Toggle("Işık titremesini azalt", S.ReducedFlashes, v => S.ReducedFlashes = v, "Titreyen lambalar bunun yerine yumuşakça kısılır.");
            Toggle("Basılı tutmak yerine bas", S.PressInsteadOfHold, v => S.PressInsteadOfHold = v);
            Toggle("Koşma tuşu aç/kapa çalışsın", S.ToggleRun, v => S.ToggleRun = v);
            Toggle("Eğilme tuşu aç/kapa çalışsın", S.ToggleCrouch, v => S.ToggleCrouch = v);
        }

        private VisualElement Row(string label, string help)
        {
            var row = new VisualElement();
            row.AddToClassList("ayar");
            var text = new VisualElement();
            text.AddToClassList("ayar__ad");
            text.Add(MakeLabel(label, "sar"));
            if (help.Length > 0) text.Add(MakeLabel(help, "ayar__aciklama", "kucuk-yazi"));
            row.Add(text);
            _list.Add(row);
            return row;
        }

        private void Toggle(string label, bool value, Action<bool> set, string help = "")
        {
            var t = new Toggle { value = value };
            t.AddToClassList("ayar__deger");
            t.RegisterValueChangedCallback(e => set(e.newValue));
            Row(label, help).Add(t);
        }

        private void Slide(string label, float value, float min, float max, string format, Action<float> set)
        {
            var s = new Slider(min, max) { value = value };
            s.AddToClassList("ayar__deger");
            Label shown = MakeLabel(string.Format(format, value), "sayi", "soluk");
            s.RegisterValueChangedCallback(e => { shown.text = string.Format(format, e.newValue); set(e.newValue); });
            VisualElement row = Row(label, "");
            row.Add(s);
            row.Add(shown);
        }

        private void Choice(string label, string[] options, int index, Action<int> set)
        {
            var d = new DropdownField(options.ToList(), Mathf.Clamp(index, 0, options.Length - 1));
            d.AddToClassList("ayar__deger");
            d.RegisterValueChangedCallback(_ => set(d.index));
            Row(label, "").Add(d);
        }

        private void Binding(string name, InputAction action)
        {
            VisualElement row = Row(name, "");
            for (int i = 0; i < action.bindings.Count; i++)
            {
                if (action.bindings[i].isComposite) continue;
                int index = i;
                Button b = null;
                b = MakeButton(action.GetBindingDisplayString(index), () => Listen(action, index, b), "dugme--kucuk");
                row.Add(b);
            }
        }

        private void Listen(InputAction action, int index, Button b)
        {
            if (_rebind != null) return;
            b.text = "Bir tuşa bas";
            bool wasOn = App.Input.Enabled;
            App.Input.Enabled = false;
            bool gamepad = action.bindings[index].effectivePath.Contains("Gamepad");
            _rebind = action.PerformInteractiveRebinding(index)
                .WithControlsHavingToMatchPath(gamepad ? "<Gamepad>" : "<Keyboard>")
                .WithCancelingThrough("<Keyboard>/escape")
                .OnCancel(_ => Finish()).OnComplete(_ => Finish());
            _rebind.Start();

            void Finish()
            {
                _rebind.Dispose();
                _rebind = null;
                b.text = action.GetBindingDisplayString(index);
                App.Input.SaveOverrides();
                App.Input.Enabled = wasOn;
            }
        }
    }
}
