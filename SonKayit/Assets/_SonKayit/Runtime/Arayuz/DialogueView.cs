using System;
using System.Collections.Generic;
using SonKayit.Core;
using UnityEngine;
using UnityEngine.UIElements;

namespace SonKayit
{
    /// <summary>Suggested replies plus a free text box. Number keys 1 to 4 pick a reply.</summary>
    public sealed class DialogueView : View
    {
        private readonly Label _you;
        private readonly VisualElement _panel, _replies;
        private readonly TextField _text;
        private Action<PlayerReply> _choose;
        private Action<string> _say;
        private Action _leave;
        private List<PlayerReply> _offered = new List<PlayerReply>();

        public DialogueView(GameApp app, VisualElement parent) : base(app, parent, "Konusma")
        {
            _you = Q<Label>("sen"); _panel = Q<VisualElement>("secim"); _replies = Q<VisualElement>("yanitlar"); _text = Q<TextField>("metin");
            _text.textEdition.placeholder = "Kendi sözlerinle yaz";
            _text.RegisterCallback<FocusInEvent>(_ => UIRoot.Typing = true);
            _text.RegisterCallback<FocusOutEvent>(_ => UIRoot.Typing = false);
            _text.RegisterCallback<KeyDownEvent>(e =>
            {
                if (e.keyCode != KeyCode.Return && e.keyCode != KeyCode.KeypadEnter) return;
                e.StopPropagation();
                Send();
            }, TrickleDown.TrickleDown);
            Q<Button>("gonder").clicked += Send;
            Q<Button>("ayril").clicked += () => _leave?.Invoke();
            Root.RegisterCallback<KeyDownEvent>(e =>
            {
                int n = e.keyCode - KeyCode.Alpha1;
                if (!UIRoot.Typing && n >= 0 && n < _offered.Count) Pick(_offered[n]);
            });
            Root.RegisterCallback<PointerDownEvent>(_ => { if (_panel.ClassListContains("gizli")) UIRoot.SkipTapped = true; });
        }

        public void Begin(string name, Action<PlayerReply> choose, Action<string> say, Action leave)
        {
            _choose = choose; _say = say; _leave = leave;
            _you.text = "";
            SetHidden(_panel, true);
            Show();
        }

        public void Close() { UIRoot.Typing = false; Hide(); }

        public void Ask(List<PlayerReply> replies)
        {
            _offered = replies ?? new List<PlayerReply>();
            _replies.Clear();
            foreach (PlayerReply r in _offered)
            {
                PlayerReply reply = r;
                var b = new Button(() => Pick(reply)) { text = reply.Text };
                b.AddToClassList("konusma__yanit");
                _replies.Add(b);
            }
            _text.value = "";
            SetHidden(_panel, false);
            _replies.schedule.Execute(() => _replies.Q<Button>()?.Focus()).ExecuteLater(30);
        }

        public void PlayerSaid(string text) { _you.text = "“" + text + "”"; SetHidden(_panel, true); UIRoot.Typing = false; }

        private void Pick(PlayerReply r) { App.Audio.PlayUI("sec"); _choose?.Invoke(r); }

        private void Send()
        {
            string t = _text.value.Trim();
            if (t.Length > 0) _say?.Invoke(t);
        }
    }
}
