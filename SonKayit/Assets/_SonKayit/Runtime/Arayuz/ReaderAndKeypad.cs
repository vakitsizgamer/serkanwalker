using SonKayit.Core;
using UnityEngine;
using UnityEngine.UIElements;

namespace SonKayit
{
    /// <summary>Notes, objects held up close, and tapes with their transcript.</summary>
    public sealed class ReaderView : View
    {
        private readonly VisualElement _paper;
        private readonly Label _title, _body, _thought;
        private readonly Button _play;
        private ItemDefinition _item;

        public ReaderView(GameApp app, VisualElement parent) : base(app, parent, "Okuyucu")
        {
            _paper = Q<VisualElement>("kagit"); _title = Q<Label>("baslik"); _body = Q<Label>("metin"); _thought = Q<Label>("dusunce"); _play = Q<Button>("dinle");
            Q<Button>("kapat").clicked += Cancel;
            _play.clicked += Play;
        }

        public void Set(ItemDefinition item, string thought)
        {
            _item = item;
            bool tape = item.Kind == "kaset";
            _paper.EnableInClassList("kagit--kaset", tape);
            _paper.EnableInClassList("kagit--basili", item.Printed);
            _paper.EnableInClassList("kagit--esya", item.Kind == "esya");
            _title.text = item.Name;
            _body.text = item.Body.Length > 0 ? item.Body : item.Description;
            _thought.text = thought;
            SetHidden(_play, !tape);
            if (tape) { App.Model.Listen(item.Id); Play(); }
        }

        private void Play()
        {
            App.Audio.PlayUI("kaset_dugme");
            if (_item.Voice.Length > 0) App.Audio.Say(_item.Voice, null, false);
        }

        public override void Cancel() { App.Audio.StopSpeech(); App.Audio.PlayUI("kagit"); Hide(); }
    }

    /// <summary>The door keypad. Works with touch, mouse, gamepad and number keys.</summary>
    public sealed class KeypadView : View
    {
        private readonly Label _screen;
        private string _digits = "", _id = "";
        private int _length = 4;

        public KeypadView(GameApp app, VisualElement parent) : base(app, parent, "TusTakimi")
        {
            _screen = Q<Label>("ekran");
            VisualElement grid = Q<VisualElement>("izgara");
            foreach (string key in new[] { "1", "2", "3", "4", "5", "6", "7", "8", "9", "Sil", "0", "Gir" })
            {
                string k = key;
                var b = new Button(() => Press(k)) { text = k, focusable = true };
                b.AddToClassList("tuslar__tus");
                b.AddToClassList("sayi");
                grid.Add(b);
            }
            Q<Button>("kapat").clicked += Cancel;
            Root.RegisterCallback<KeyDownEvent>(e =>
            {
                if (e.keyCode >= KeyCode.Alpha0 && e.keyCode <= KeyCode.Alpha9) Press((e.keyCode - KeyCode.Alpha0).ToString());
                else if (e.keyCode >= KeyCode.Keypad0 && e.keyCode <= KeyCode.Keypad9) Press((e.keyCode - KeyCode.Keypad0).ToString());
                else if (e.keyCode == KeyCode.Backspace) Press("Sil");
            });
        }

        public void Set(string interaction) { _id = interaction; _digits = ""; _length = App.Model.CodeLength(interaction); Draw(false); }

        public override void Show() { base.Show(); Root.schedule.Execute(() => Root.Q<Button>(className: "tuslar__tus")?.Focus()).ExecuteLater(40); }

        private void Press(string key)
        {
            App.Audio.PlayUI("tus");
            if (key == "Sil") _digits = _digits.Length > 0 ? _digits.Substring(0, _digits.Length - 1) : "";
            else if (key != "Gir" && _digits.Length < _length) _digits += key;
            Draw(false);
            // The fourth digit is enough. "Gir" stays for players who expect it.
            if (_digits.Length == _length && key != "Sil") Enter();
        }

        private void Enter()
        {
            CodeLock.Result r = App.Model.EnterCode(_id, _digits);
            _digits = "";
            if (r == CodeLock.Result.Open) { App.Audio.PlayUI("kod_dogru"); Hide(); return; }
            App.Audio.PlayUI("kod_yanlis");
            Draw(true);
            if (r == CodeLock.Result.LockedOut) _screen.text = "BEKLE";
        }

        private void Draw(bool error)
        {
            _screen.EnableInClassList("tuslar__ekran--hata", error);
            _screen.text = error ? "HATA" : _digits.PadRight(_length, '–');
        }
    }
}
