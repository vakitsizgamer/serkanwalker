using System;
using SonKayit.Core;
using UnityEngine;
using UnityEngine.UIElements;

namespace SonKayit
{
    public sealed class MainMenuView : View
    {
        private readonly Button _continue, _load;

        public MainMenuView(GameApp app, VisualElement parent) : base(app, parent, "AnaMenu")
        {
            _continue = Q<Button>("devam"); _load = Q<Button>("yukle");
            _continue.clicked += () => App.LoadGame(GameApp.AutoSlot);
            Q<Button>("yeni").clicked += App.NewGame;
            _load.clicked += () => App.UI.OpenSlots(false);
            Q<Button>("ayarlar").clicked += () => App.UI.OpenSettings();
            Button quit = Q<Button>("cikis");
            quit.clicked += Application.Quit;
            SetHidden(quit, Application.isMobilePlatform);
            Q<Label>("surum").text = "Sürüm " + Application.version;
        }

        public override void Show()
        {
            _continue.SetEnabled(App.Saves.HasSave(GameApp.AutoSlot));
            _load.SetEnabled(Array.Exists(GameApp.Slots, s => App.Saves.HasSave(s)));
            base.Show();
        }
    }

    public sealed class PauseView : View
    {
        private readonly Button _save;

        public PauseView(GameApp app, VisualElement parent) : base(app, parent, "Duraklat")
        {
            Q<Button>("devam").clicked += Hide;
            _save = Q<Button>("kaydet");
            _save.clicked += () => App.UI.OpenSlots(true);
            Q<Button>("yukle").clicked += () => App.UI.OpenSlots(false);
            Q<Button>("ayarlar").clicked += () => App.UI.OpenSettings();
            Q<Button>("anaMenu").clicked += () => { App.SaveGame(GameApp.AutoSlot); App.LoadScene(GameApp.MenuScene); };
        }

        public override void Show() { _save.SetEnabled(ChapterStage.Current != null && ChapterStage.Current.CanSave); base.Show(); }
    }

    public sealed class SlotsView : View
    {
        private readonly Label _title;
        private readonly ScrollView _list;
        private bool _saving;

        public SlotsView(GameApp app, VisualElement parent) : base(app, parent, "Yuvalar")
        {
            _title = Q<Label>("baslik"); _list = Q<ScrollView>("liste");
            Q<Button>("kapat").clicked += Cancel;
        }

        public void Set(bool saving)
        {
            _saving = saving;
            _title.text = saving ? "Kaydet" : "Yükle";
            _list.Clear();
            foreach (string slot in GameApp.Slots)
            {
                if (saving && slot == GameApp.AutoSlot) continue;
                string s = slot;
                string name = slot == GameApp.AutoSlot ? "Otomatik kayıt" : "Kayıt " + slot.Substring(5);
                Button b = MakeButton(name + ": " + Describe(slot), () => Pick(s));
                b.SetEnabled(saving || App.Saves.HasSave(slot));
                _list.Add(b);
            }
        }

        private string Describe(string slot)
        {
            if (!App.Saves.HasSave(slot)) return "boş";
            (LoadStatus status, SaveGame g) = App.Saves.Load(slot);
            if (g == null) return status == LoadStatus.FromNewerVersion ? "oyunun daha yeni bir sürümüyle kaydedilmiş" : "okunamıyor";
            string when = DateTime.TryParse(g.SavedAtUtc, null, System.Globalization.DateTimeStyles.RoundtripKind, out DateTime t) ? t.ToLocalTime().ToString("dd.MM.yyyy HH.mm") : "";
            return $"{g.PlaceName}, {TimeSpan.FromSeconds(g.PlaySeconds):h\\:mm}, {when}";
        }

        private void Pick(string slot)
        {
            if (_saving)
            {
                if (App.SaveGame(slot)) App.UI.Toast("Oyun kaydedildi"); else App.UI.Toast("Şu anda kaydedilemiyor");
                Hide();
                return;
            }
            LoadStatus status = App.LoadGame(slot);
            if (status == LoadStatus.RecoveredFromBackup) App.UI.Toast("Kayıt hasarlıydı, bir önceki yedek açıldı");
            else if (status != LoadStatus.Ok) App.UI.Toast("Kayıt açılamadı");
        }
    }

    public sealed class ChapterEndView : View
    {
        private readonly Label _summary;

        public ChapterEndView(GameApp app, VisualElement parent) : base(app, parent, "BolumSonu")
        {
            _summary = Q<Label>("ozet");
            Q<Button>("anaMenu").clicked += () => App.LoadScene(GameApp.MenuScene);
        }

        /// <summary>Says what the player did, without saying what it meant.</summary>
        public override void Show()
        {
            StoryState s = App.Model.Story;
            string crystals = s.ReadCount > 1 ? "İki kristal beyazladı." : "Yalnızca bir kristal beyazladı.";
            string promise = s.Flag("hasana_soz") ? " Hasan'a bir söz verdin." : s.Flag("hasana_yalan") ? " Hasan'a kızını gördüğünü söyledin." : "";
            string told = s.ToldCount > 0 ? " Bir anıyı geri anlattın." : "";
            _summary.text = crystals + promise + told + " İkinci bölüm henüz yapım aşamasında.";
            base.Show();
        }

        public override void Cancel() { }
    }
}
