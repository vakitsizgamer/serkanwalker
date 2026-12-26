using System;
using UnityEngine;
using UnityEngine.UIElements;

namespace SonKayit
{
    /// <summary>One screen made from a UXML file under Resources/Arayuz.</summary>
    public abstract class View
    {
        private const string Hidden = "gizli";
        protected readonly GameApp App;
        public VisualElement Root { get; }
        public bool IsOpen { get; private set; }

        protected View(GameApp app, VisualElement parent, string file)
        {
            App = app;
            VisualTreeAsset tree = Resources.Load<VisualTreeAsset>("Arayuz/" + file) ?? throw new InvalidOperationException("Arayüz dosyası yok: " + file);
            TemplateContainer holder = tree.Instantiate();
            holder.AddToClassList("tam");
            holder.pickingMode = PickingMode.Ignore;
            parent.Add(holder);
            Root = holder;
            SetHidden(Root, true);
        }

        protected T Q<T>(string name) where T : VisualElement => Root.Q<T>(name) ?? throw new InvalidOperationException($"{GetType().Name}: '{name}' bulunamadı");

        protected static void SetHidden(VisualElement e, bool hidden) => e.EnableInClassList(Hidden, hidden);

        public virtual void Show()
        {
            IsOpen = true;
            SetHidden(Root, false);
            Root.BringToFront();
            FocusFirst();
        }

        public virtual void Hide() { IsOpen = false; SetHidden(Root, true); }

        /// <summary>Escape, gamepad B or the Android back button.</summary>
        public virtual void Cancel() => Hide();

        /// <summary>Lets gamepads and keyboards start somewhere sensible.</summary>
        protected void FocusFirst() => Root.schedule.Execute(() => Root.Q<Button>(className: "dugme")?.Focus()).ExecuteLater(30);

        protected static Button MakeButton(string text, Action click, params string[] classes)
        {
            var b = new Button(click) { text = text };
            b.AddToClassList("dugme");
            foreach (string c in classes) b.AddToClassList(c);
            return b;
        }

        protected static Label MakeLabel(string text, params string[] classes)
        {
            var l = new Label(text);
            foreach (string c in classes) l.AddToClassList(c);
            return l;
        }
    }
}
