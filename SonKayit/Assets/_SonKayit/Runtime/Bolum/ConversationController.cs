using System.Collections;
using System.Threading;
using System.Threading.Tasks;
using SonKayit.Core;
using UnityEngine;

namespace SonKayit
{
    /// <summary>Stages a conversation: camera, eyes, pauses, voice and the reply panel. What is said is decided by <see cref="Conversation"/>.</summary>
    public sealed class ConversationController : MonoBehaviour
    {
        private ChapterStage _stage;
        private GuardedRemoteDialogue _remote;
        private CancellationTokenSource _cancel;
        private PlayerReply _chosen;
        private string _typed;
        private bool _leave;

        public bool Active { get; private set; }

        private void Awake()
        {
            _stage = GetComponent<ChapterStage>();
            HttpRemoteDialogue http = HttpRemoteDialogue.FromConfig();
            if (http != null) _remote = new GuardedRemoteDialogue(http, () => Time.realtimeSinceStartupAsDouble);
        }

        private void OnDestroy() => _cancel?.Cancel();

        public IEnumerator Open(string who)
        {
            GameModel model = GameApp.Instance.Model;
            Conversation talk = Active ? null : model.Talk(who);
            if (talk == null) yield break;
            Active = true;
            _leave = false;
            _cancel = new CancellationTokenSource();
            NpcBody body = NpcBody.All.Find(n => n.MindId == who);
            DialogueView view = GameApp.Instance.UI.Dialogue;
            view.Begin(talk.Mind.Profile.Name, r => _chosen = r, t => _typed = t, () => _leave = true);
            if (body != null)
            {
                body.StartTalk();
                _stage.Player.Facing = body.transform;
                _stage.Camera.Frame(body.Head);
                _stage.PlayerPerformer?.LookAt(body.Head.position);
            }

            yield return Speak(talk, talk.Begin(), body);
            while (!talk.Ended && !_leave)
            {
                _chosen = null;
                _typed = null;
                view.Ask(_last?.Replies);
                yield return new WaitUntil(() => _chosen != null || _typed != null || _leave);
                if (_leave) break;
                string said = _chosen != null ? _chosen.Text : _typed;
                view.PlayerSaid(said);
                Utterance answer = _chosen != null ? talk.Choose(_chosen) : talk.Say(said);
                if (_chosen == null && answer != null) yield return MaybeRephrase(talk, said, answer);
                yield return Speak(talk, answer, body);
            }

            talk.End();
            view.Close();
            GameApp.Instance.UI.Hud.ClearSubtitle();
            if (body != null)
            {
                body.EndTalk();
                _stage.Player.Facing = null;
                _stage.Camera.Frame(null);
                _stage.PlayerPerformer?.LookAhead();
            }
            _cancel.Cancel();
            _cancel = null;
            Active = false;
        }

        private Utterance _last;

        private IEnumerator Speak(Conversation talk, Utterance u, NpcBody body)
        {
            _last = u;
            for (; u != null; u = u.Then)
            {
                if (body != null)
                {
                    // Looking away while thinking, back while speaking if at ease with the player.
                    if (u.Pause > 0.9f) body.Performer.LookAt(body.Head.position + body.transform.forward * 2f + body.transform.right * 0.7f + Vector3.down * 0.5f);
                    body.Performer.Gesture(u.Gesture);
                }
                yield return new WaitForSeconds(u.Pause);
                Vector3 eyes = _stage.Camera.transform.position;
                if (body != null) body.Performer.LookAt(Random.value < u.EyeContact ? Vector3.Lerp(_stage.Player.Eyes, eyes, 0.25f) : _stage.Player.Eyes + body.transform.right * 0.8f + Vector3.down * 0.6f);
                float left = SpeechDirector.Say(u.Speaker, u.LineId, u.Text, u.Tone);
                yield return null;
                for (; left > 0f && !_leave && !GameInput.SkipPressed; left -= Time.deltaTime) yield return null;
                if (left > 0f) GameApp.Instance.Audio.StopSpeech();
                if (_leave) yield break;
                if (u.Then != null) yield return new WaitForSeconds(0.35f);
            }
        }

        /// <summary>Only typed sentences are ever sent, only when the player allowed it, and the written line is used if anything fails.</summary>
        private IEnumerator MaybeRephrase(Conversation talk, string said, Utterance answer)
        {
            GameApp app = GameApp.Instance;
            if (_remote == null || !app.Settings.RemoteDialogue || !app.Model.Quality.AllowRemoteDialogue) yield break;
            Task<(string text, bool remote)> task = _remote.RephraseAsync(RemoteDialogueRequest.From(talk.Mind, said, answer.Text, app.Model.World.Now), talk.Mind.Profile, _cancel.Token);
            yield return new WaitUntil(() => task.IsCompleted);
            if (task.Status != TaskStatus.RanToCompletion || !task.Result.remote) yield break;
            answer.Text = task.Result.text;
            answer.FromRemoteModel = true;
            answer.LineId = ""; // No recording matches new words.
        }
    }
}
