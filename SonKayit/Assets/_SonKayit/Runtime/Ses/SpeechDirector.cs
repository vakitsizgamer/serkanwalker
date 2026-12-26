using SonKayit.Core;
using UnityEngine;

namespace SonKayit
{
    /// <summary>Joins voice, subtitle and lips for one spoken line. Without a recording the line lasts as long as it takes to say it.</summary>
    public static class SpeechDirector
    {
        /// <returns>Seconds until the line has been said.</returns>
        public static float Say(string speaker, string lineId, string text, string tone)
        {
            GameApp app = GameApp.Instance;
            NpcBody body = NpcBody.All.Find(n => n.MindId == speaker);
            bool overRadio = speaker == "elif" && body == null, ceiling = speaker == "yanki";
            Vector3? at = null;
            if (body != null) at = body.Head.position;
            else if (ceiling && ChapterStage.Current != null) at = SoundSpot.Nearest("hoparlor", ChapterStage.Current.Player.transform.position)?.position;

            float seconds = app.Audio.Say(lineId, at, overRadio || ceiling);
            if (seconds <= 0f) seconds = SpeechTiming.Duration(text);
            var lips = VisemeTrack.Build(text, seconds);
            if (body != null) body.Performer.Speak(lips);
            else if (speaker == "oyuncu" && ChapterStage.Current != null) ChapterStage.Current.PlayerPerformer?.Speak(lips);
            app.UI.Hud.Subtitle(NameOf(speaker), text, tone, seconds);
            return seconds;
        }

        public static string NameOf(string speaker)
        {
            switch (speaker)
            {
                case "yanki": return "YANKI";
                case "oyuncu": case "ani": return "";
                case "kaset": return "Kaset";
                default: return GameApp.Instance.Content.Characters.Get(speaker).Name;
            }
        }
    }
}
