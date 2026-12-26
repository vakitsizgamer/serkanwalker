using System.Collections;
using SonKayit.Core;
using UnityEngine;
using UnityEngine.Rendering;

namespace SonKayit
{
    /// <summary>Plays the scripted scenes from sahneler.json and carries out their stage cues.</summary>
    public sealed class SceneDirector : MonoBehaviour
    {
        [SerializeField] private Transform _wakeShot;
        [SerializeField] private Volume _memoryVolume;
        [SerializeField] private Light _readerLight;

        public bool Playing { get; private set; }
        public bool Blocking { get; private set; }

        private ChapterStage _stage;
        private GameApp App => GameApp.Instance;

        public void Configure(Transform wakeShot, Volume memory, Light reader) { _wakeShot = wakeShot; _memoryVolume = memory; _readerLight = reader; }

        private void Awake()
        {
            _stage = GetComponent<ChapterStage>();
            if (_memoryVolume != null) _memoryVolume.weight = 0f;
            if (_readerLight != null) _readerLight.enabled = false;
        }

        public void Play(SceneScript scene) => StartCoroutine(Run(scene));

        private IEnumerator Run(SceneScript scene)
        {
            Playing = true;
            Blocking = scene.Blocking;
            GameModel model = App.Model;
            for (int i = 0; i < scene.Steps.Count; i++)
            {
                SceneStep step = scene.Steps[i];
                if (!Condition.Parse(step.When).Test(model.Story)) continue;
                if (step.Wait > 0f) yield return new WaitForSeconds(step.Wait);
                if (step.Cue.Length > 0) yield return Cue(step.Cue);
                model.ApplyStep(step);
                if (step.Text.Length > 0)
                {
                    float left = SpeechDirector.Say(step.Speaker, scene.LineId(i), step.Text, step.Tone);
                    yield return null;
                    for (; left > 0f && !(scene.Blocking && GameInput.SkipPressed); left -= Time.deltaTime) yield return null;
                    if (left > 0f) App.Audio.StopSpeech();
                    App.UI.Hud.ClearSubtitle();
                }
                if (step.Talk.Length > 0) yield return _stage.Talk.Open(step.Talk);
            }
            Playing = false;
            Blocking = false;
        }

        private IEnumerator Cue(string cue)
        {
            Vector3 here = _stage.Player.transform.position;
            switch (cue)
            {
                case "karanlik":
                    App.UI.Hud.Fade(1f, 0f);
                    _stage.Camera.Hold(_wakeShot);
                    break;
                case "goz_ac":
                    // Two slow blinks from the bed, then the player is on their feet.
                    App.UI.Hud.Fade(0.25f, 1.6f); yield return new WaitForSeconds(1.7f);
                    App.UI.Hud.Fade(1f, 0.5f); yield return new WaitForSeconds(0.8f);
                    App.UI.Hud.Fade(0f, 1.4f); yield return new WaitForSeconds(3.2f);
                    App.UI.Hud.Fade(1f, 0.6f); yield return new WaitForSeconds(0.9f);
                    _stage.Camera.Hold(null);
                    App.UI.Hud.Fade(0f, 1.2f);
                    break;
                case "cizirti":
                    App.Audio.PlayUI("cizirti");
                    FacilityLight.FlickerNear(here, 12f, 1.2f);
                    yield return new WaitForSeconds(1.1f);
                    break;
                case "okuyucu_yak":
                    App.Audio.PlayUI("okuyucu");
                    yield return ReaderLight(true);
                    break;
                case "kristal_solar":
                    // The crystal itself is a StoryVisual and fades with the story state; this is only its sound and light.
                    App.Audio.PlayUI("kristal_solar");
                    if (_readerLight != null && _readerLight.enabled) StartCoroutine(ReaderLight(false));
                    break;
                case "ani_basla": App.Audio.SetMusic("ani"); yield return Memory(1f); break;
                case "ani_bitir": App.Audio.SetMusic(""); yield return Memory(0f); break;
                case "telsiz_cizirti": App.Audio.PlayUI("telsiz_ac"); break;
                case "asansor_gel":
                    App.Audio.PlayAt("asansor_gel", SoundSpot.Nearest("asansor", here)?.position ?? here);
                    FacilityLight.FlickerNear(here, 20f, 1.5f);
                    break;
                case "asansor_in":
                    App.Audio.PlayUI("asansor_in");
                    _stage.Camera.Shake(0.5f);
                    App.UI.Hud.Fade(0.82f, 3f);
                    break;
                case "isik_titre": FacilityLight.FlickerNear(here, 15f, 2f); break;
                case "bolum_sonu":
                    App.UI.Hud.Fade(1f, 1.5f);
                    yield return new WaitForSeconds(1.6f);
                    // The flag is set after this cue, so the save has to wait for it.
                    StartCoroutine(FinishAfterScene());
                    break;
                default: Debug.LogError("Bilinmeyen sahne işareti: " + cue); break;
            }
        }

        private IEnumerator FinishAfterScene()
        {
            yield return new WaitWhile(() => Playing);
            _stage.ChapterFinished();
        }

        private IEnumerator ReaderLight(bool on)
        {
            if (_readerLight == null) yield break;
            float full = 6f;
            _readerLight.enabled = true;
            for (float t = 0f; t < 1f; t += Time.deltaTime / 0.8f) { _readerLight.intensity = full * (on ? t : 1f - t); yield return null; }
            _readerLight.enabled = on;
        }

        private IEnumerator Memory(float target)
        {
            if (_memoryVolume == null) yield break;
            while (!Mathf.Approximately(_memoryVolume.weight, target))
            {
                _memoryVolume.weight = Mathf.MoveTowards(_memoryVolume.weight, target, Time.deltaTime * 0.8f);
                yield return null;
            }
        }
    }
}
