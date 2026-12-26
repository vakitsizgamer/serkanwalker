using System;
using System.Linq;
using SonKayit.Core;
using UnityEngine.UIElements;

namespace SonKayit
{
    /// <summary>Missions, items, the journal of notes and tapes, and achievements.</summary>
    public sealed class BagView : View
    {
        private readonly ScrollView _list;
        private readonly (Button tab, Action fill)[] _tabs;
        private int _current;

        public BagView(GameApp app, VisualElement parent) : base(app, parent, "Canta")
        {
            _list = Q<ScrollView>("liste");
            _tabs = new (Button, Action)[]
            {
                (Q<Button>("sekmeGorev"), Missions), (Q<Button>("sekmeEsya"), () => Items(false)), (Q<Button>("sekmeNot"), () => Items(true)), (Q<Button>("sekmeBasarim"), Achievements)
            };
            for (int i = 0; i < _tabs.Length; i++) { int n = i; _tabs[i].tab.clicked += () => Select(n); }
            Q<Button>("kapat").clicked += Cancel;
        }

        public override void Show() { Select(_current); base.Show(); }

        private void Select(int n)
        {
            _current = n;
            for (int i = 0; i < _tabs.Length; i++) _tabs[i].tab.EnableInClassList("dugme--secili", i == n);
            _list.Clear();
            _tabs[n].fill();
            if (_list.childCount == 0) _list.Add(MakeLabel(n == 1 ? "Üzerinde bir şey yok." : "Henüz bir şey yok.", "soluk"));
        }

        private void Missions()
        {
            MissionLog log = App.Model.Missions;
            foreach (MissionDefinition m in App.Content.Missions)
            {
                var shown = m.Objectives.Where(o => log.State(o) != ObjectiveState.Hidden).ToList();
                if (shown.Count == 0) continue;
                _list.Add(MakeLabel($"Bölüm {m.Chapter}: {m.Title}", "kalin"));
                foreach (ObjectiveDefinition o in shown)
                {
                    bool done = log.State(o) == ObjectiveState.Done;
                    _list.Add(MakeLabel((done ? "Tamamlandı: " : o.Optional ? "İsteğe bağlı: " : "") + o.Text, "sar", done ? "gorev-tamam" : "ayar__ad"));
                    if (!done && o == log.Current && o.Hints.Count > 0) AddHints(o);
                }
            }
        }

        /// <summary>Hints appear one at a time and only when asked for.</summary>
        private void AddHints(ObjectiveDefinition o)
        {
            string counter = "ipucu." + o.Id;
            App.Model.Story.TryRead("sayac." + counter, out float shown);
            for (int i = 0; i < Math.Min((int)shown, o.Hints.Count); i++) _list.Add(MakeLabel(o.Hints[i], "soluk", "sar"));
            if (shown >= o.Hints.Count) return;
            _list.Add(MakeButton(shown > 0 ? "Bir ipucu daha" : "İpucu göster", () => { App.Model.Story.Add(counter, 1); Select(0); }, "dugme--kucuk"));
        }

        private void Items(bool journal)
        {
            Inventory bag = App.Model.Inventory;
            foreach (ItemDefinition d in App.Content.Items)
            {
                bool readable = d.Kind == "not" || d.Kind == "kaset";
                if (readable != journal || !(bag.Has(d.Id) || journal && bag.Examined.Contains(d.Id))) continue;
                ItemDefinition item = d;
                _list.Add(MakeButton(d.Name, () => App.UI.OpenReader(item, "")));
            }
        }

        private void Achievements()
        {
            foreach (AchievementDefinition a in App.Achievements.All)
            {
                bool has = App.Achievements.Has(a.Id);
                _list.Add(MakeLabel(has || !a.Secret ? a.Title : "Gizli başarım", has ? "kalin" : "soluk"));
                _list.Add(MakeLabel(has ? a.Description : a.Secret ? "Kazanınca görünür." : a.Description, "ayar__aciklama", "kucuk-yazi"));
            }
        }
    }
}
