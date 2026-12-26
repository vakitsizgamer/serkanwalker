using System.Collections.Generic;
using SonKayit.Core;
using UnityEngine;
using UnityEngine.UIElements;

namespace SonKayit
{
    /// <summary>What is on screen during play: subtitles, the interaction hint, the objective, small notices and the black curtain.</summary>
    public sealed class HudView : View
    {
        private const string Faded = "solmus";
        private readonly VisualElement _objective, _prompt, _fill, _bar, _subtitle, _subtitleBox, _curtain;
        private readonly Label _objectiveTop, _objectiveText, _place, _saved, _promptKey, _promptText, _speaker, _line;
        private readonly Dictionary<VisualElement, float> _timers = new Dictionary<VisualElement, float>();
        private readonly List<VisualElement> _expired = new List<VisualElement>();
        private float _curtainNow, _curtainTarget, _curtainSpeed;

        public HudView(GameApp app, VisualElement parent) : base(app, parent, "Hud")
        {
            _objective = Q<VisualElement>("gorev"); _objectiveTop = Q<Label>("gorevUst"); _objectiveText = Q<Label>("gorevMetin");
            _place = Q<Label>("yer"); _saved = Q<Label>("kayit");
            _prompt = Q<VisualElement>("istem"); _promptKey = Q<Label>("istemTus"); _promptText = Q<Label>("istemMetin");
            _bar = Q<VisualElement>("doluluk"); _fill = Q<VisualElement>("dolu");
            _subtitle = Q<VisualElement>("altyazi"); _subtitleBox = Q<VisualElement>("altyaziKutu");
            _speaker = Q<Label>("altyaziAd"); _line = Q<Label>("altyaziMetin");
            _curtain = Q<VisualElement>("karartma");
        }

        public override void Show()
        {
            base.Show();
            Root.SendToBack();
        }

        public void ApplySettings() => _subtitleBox.EnableInClassList("hud-altyazi__kutu--zemin", App.Settings.SubtitleBackground);

        public void Offer(InteractionDefinition offer, NpcBody person, float progress)
        {
            bool any = offer != null || person != null;
            SetHidden(_prompt, !any);
            if (!any) return;
            _promptText.text = person != null ? person.Mind.Profile.Name + " ile konuş" : offer.Prompt;
            SetHidden(_promptKey, GameInput.TouchFirst);
            _promptKey.text = App.Input.Hint(App.Input.Interact);
            bool hold = offer != null && offer.Hold > 0f && !App.Settings.PressInsteadOfHold;
            SetHidden(_bar, !hold);
            if (hold) _fill.style.width = Length.Percent(progress * 100f);
        }

        /// <param name="speaker">Empty for the player's own thoughts, which are set in italics.</param>
        public void Subtitle(string speaker, string text, string tone, float seconds)
        {
            if (!App.Settings.Subtitles) return;
            SetHidden(_subtitle, false);
            bool named = speaker.Length > 0 && App.Settings.SpeakerNames;
            SetHidden(_speaker, !named);
            _speaker.text = speaker;
            _line.text = text;
            _line.EnableInClassList("hud-altyazi__metin--ic", speaker.Length == 0);
            _timers[_subtitle] = seconds + 0.6f;
        }

        public void ClearSubtitle() { SetHidden(_subtitle, true); _timers.Remove(_subtitle); }

        public void Objective(string text, bool optional)
        {
            _objectiveTop.text = optional ? "İsteğe bağlı" : "Görev";
            _objectiveText.text = text;
            Reveal(_objective, 7f);
        }

        public void PlaceName(string name) { _place.text = name; Reveal(_place, 3.5f); }
        public void Saved() => Reveal(_saved, 2.5f);

        public void Toast(string text)
        {
            var l = MakeLabel(text, "hud-bildirim", Faded);
            Root.Q("hud").Add(l);
            l.schedule.Execute(() => l.RemoveFromClassList(Faded)).ExecuteLater(30);
            l.schedule.Execute(() => l.AddToClassList(Faded)).ExecuteLater(3500);
            l.schedule.Execute(l.RemoveFromHierarchy).ExecuteLater(4200);
        }

        private void Reveal(VisualElement e, float seconds) { e.RemoveFromClassList(Faded); _timers[e] = seconds; }

        public void Fade(float target, float seconds)
        {
            _curtainTarget = target;
            _curtainSpeed = seconds <= 0f ? float.MaxValue : Mathf.Abs(target - _curtainNow) / seconds;
        }

        public void Tick(float dt)
        {
            if (!Mathf.Approximately(_curtainNow, _curtainTarget))
            {
                _curtainNow = Mathf.MoveTowards(_curtainNow, _curtainTarget, _curtainSpeed >= float.MaxValue ? 1f : _curtainSpeed * dt);
                _curtain.style.opacity = _curtainNow;
            }
            _expired.Clear();
            foreach (VisualElement e in new List<VisualElement>(_timers.Keys))
                if ((_timers[e] -= dt) <= 0f) _expired.Add(e);
            foreach (VisualElement e in _expired)
            {
                _timers.Remove(e);
                if (e == _subtitle) SetHidden(e, true); else e.AddToClassList(Faded);
            }
        }
    }
}
