using System.Collections;
using SonKayit.Core;
using UnityEngine;

namespace SonKayit
{
    /// <summary>Runs one chapter scene: feeds the model with what the player does and shows what the model says happened.</summary>
    [RequireComponent(typeof(SceneDirector), typeof(ConversationController))]
    public sealed class ChapterStage : MonoBehaviour
    {
        public static ChapterStage Current { get; private set; }

        [SerializeField] private PlayerController _player;
        [SerializeField] private Interactor _interactor;
        [SerializeField] private CameraRig _camera;
        [SerializeField] private Transform _start;

        private GameApp _app;
        private GameModel _model;
        private float _nextPlace;
        private string _lastPlace = "";

        public PlayerController Player => _player;
        public CharacterPerformer PlayerPerformer { get; private set; }
        public CameraRig Camera => _camera;
        public SceneDirector Scenes { get; private set; }
        public ConversationController Talk { get; private set; }
        public Interactor Interactor => _interactor;

        private bool Busy => Scenes.Blocking || Talk.Active;
        public bool CanSave => !Busy && !Scenes.Playing;

        public void Configure(PlayerController player, Interactor interactor, CameraRig rig, Transform start)
        {
            _player = player; _interactor = interactor; _camera = rig; _start = start;
        }

        private void Awake()
        {
            Current = this;
            Scenes = GetComponent<SceneDirector>();
            Talk = GetComponent<ConversationController>();
            PlayerPerformer = _player.GetComponentInChildren<CharacterPerformer>();
        }

        private void Start()
        {
            _app = GameApp.Instance;
            _model = _app.ModelForScene();
            PlayerSnapshot saved = _app.PendingBody;
            _app.PendingBody = null;
            if (saved != null) _player.Teleport(new Vector3(saved.X, saved.Y, saved.Z), saved.Yaw);
            else _player.Teleport(_start.position, _start.eulerAngles.y);

            _model.World.IsEmbodied = m => NpcBody.All.Exists(b => b.MindId == m.Id) && NpcBody.SceneHas(m.Place) && (m.Intent == null || NpcBody.SceneHas(m.Intent.Place));
            foreach (NpcBody b in NpcBody.All) b.Begin(_model, _player.transform);
            _model.SceneDue += Scenes.Play;
            _model.Missions.ObjectiveChanged += OnObjective;
            _model.Inventory.Added += OnItemAdded;
            _interactor.Used += OnUsed;
            _interactor.TalkRequested += OnTalk;
            _app.UI.ShowHud();
        }

        private void OnDestroy()
        {
            if (Current == this) Current = null;
            if (_model == null) return;
            _model.SceneDue -= Scenes.Play;
            _model.Missions.ObjectiveChanged -= OnObjective;
            _model.Inventory.Added -= OnItemAdded;
            _model.World.IsEmbodied = _ => false;
        }

        private void Update()
        {
            bool modal = _app.UI.ModalOpen;
            _app.Input.Enabled = !Busy && !modal;
            if (Time.time >= _nextPlace) { _nextPlace = Time.time + 0.2f; UpdatePlace(); }
            _model.Tick(Time.deltaTime, listening: !Busy && !Scenes.Playing && !modal);
            _app.Achievements.Refresh(_model.Story);
            _app.UI.Hud.Offer(_interactor.Person != null ? null : _interactor.Offer, _interactor.Person, _interactor.Progress);
            if (!_app.Input.Enabled) return;
            if (_app.Input.Pause.WasPressedThisFrame()) _app.UI.OpenPause();
            else if (_app.Input.Bag.WasPressedThisFrame()) _app.UI.OpenBag();
            else if (_app.Input.Call.WasPressedThisFrame()) CallYanki();
            else if (_app.Input.Radio.WasPressedThisFrame()) CallElif();
        }

        public void CallYanki() { if (!Busy && _model.CanTalk("yanki")) StartCoroutine(Talk.Open("yanki")); }

        public void CallElif()
        {
            if (Busy) return;
            if (_model.CanTalk("elif")) { _app.Audio.PlayUI("telsiz_ac"); StartCoroutine(Talk.Open("elif")); }
            else _app.UI.Hud.Subtitle("", "Yanımda telsiz yok.", "", 2f);
        }

        private void UpdatePlace()
        {
            PlaceVolume v = PlaceVolume.At(_player.Chest);
            if (v == null || v.PlaceId == _lastPlace) return;
            _lastPlace = v.PlaceId;
            _model.World.PlayerPlace = v.PlaceId;
            _app.Audio.SetAmbience(v.Ambience);
            _app.UI.Hud.PlaceName(_model.World.Place(v.PlaceId).Name);
        }

        private void OnTalk(NpcBody person) { if (!Busy) StartCoroutine(Talk.Open(person.MindId)); }

        private void OnUsed(Interactable target, InteractionDefinition offer)
        {
            InteractionResult r = _model.Use(offer.Id);
            switch (r.Outcome)
            {
                case InteractionOutcome.NeedsCode: _app.UI.OpenKeypad(offer.Id); return;
                case InteractionOutcome.Unavailable: return;
                case InteractionOutcome.Blocked: _app.Audio.PlayAt("kilitli", target.Focus); break;
                case InteractionOutcome.Done: _app.Audio.PlayAt(SoundOf(offer), target.Focus); break;
            }
            if (r.Item != null && (r.Item.Body.Length > 0 || r.Item.Kind == "kaset")) { _app.UI.OpenReader(r.Item, r.Thought); return; }
            if (r.Item != null && !offer.Takes) { _app.UI.OpenReader(r.Item, r.Thought); return; }
            if (r.Thought.Length > 0) SpeechDirector.Say("oyuncu", "dusunce." + offer.Id + (r.Outcome == InteractionOutcome.Blocked ? ".engel" : ""), r.Thought, "kisik");
        }

        private static string SoundOf(InteractionDefinition d)
        {
            switch (d.Kind)
            {
                case "not": return "kagit";
                case "esya": return "al";
                case "kapi": return "kapi_agir";
                case "pano": return "sigorta";
                case "okuyucu": return "okuyucu";
                case "asansor": return "kabin_kapi";
                default: return "dokun";
            }
        }

        private void OnItemAdded(ItemDefinition item) => _app.UI.Toast("Alındı: " + item.Name);

        private void OnObjective(ObjectiveDefinition o, ObjectiveState state)
        {
            if (state == ObjectiveState.Active) _app.UI.Hud.Objective(o.Text, o.Optional);
            StartCoroutine(AutoSave());
        }

        private IEnumerator AutoSave()
        {
            yield return new WaitUntil(() => CanSave);
            if (_app.SaveGame(GameApp.AutoSlot)) _app.UI.Hud.Saved();
        }

        public void ChapterFinished()
        {
            _app.SaveGame(GameApp.AutoSlot);
            _app.UI.ShowChapterEnd();
        }
    }
}
