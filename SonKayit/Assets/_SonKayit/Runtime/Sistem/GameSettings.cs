using System;
using System.Collections.Generic;
using System.IO;
using Newtonsoft.Json;
using UnityEngine;

namespace SonKayit
{
    /// <summary>Everything the player can change in the settings menu. Saved as readable JSON next to the save slots.</summary>
    [Serializable]
    public sealed class GameSettings
    {
        // Graphics
        public string Quality = "";
        public float RenderScale = 1f;
        public bool AdaptiveResolution = Application.isMobilePlatform;
        public int FpsLimit = Application.isMobilePlatform ? 30 : 60;
        public bool VSync = !Application.isMobilePlatform;
        public int Width, Height;
        public int WindowMode = (int)FullScreenMode.FullScreenWindow;
        public float Brightness = 0f;
        public bool BatterySaver;

        // Sound
        public float Master = 1f, Voice = 1f, Effects = 0.85f, Music = 0.7f;

        // Language
        public string TextLanguage = "tr", VoiceLanguage = "tr";
        public bool RemoteDialogue;

        // Controls
        public float MouseSensitivity = 1f, StickSensitivity = 1f, TouchSensitivity = 1f;
        public bool InvertY;
        public bool ToggleRun, ToggleCrouch = true;
        public string BindingOverrides = "";
        public float TouchScale = 1f, TouchOpacity = 0.55f;
        public bool TouchLeftHanded;

        // Accessibility
        public bool Subtitles = true, SpeakerNames = true, SubtitleBackground = true;
        public float TextScale = 1f;
        public bool ReducedMotion, ReducedFlashes, PressInsteadOfHold, HighlightInteractions;

        public HashSet<string> Achievements = new HashSet<string>();

        private static string FilePath => Path.Combine(Application.persistentDataPath, "ayarlar.json");

        public static GameSettings Load()
        {
            try { if (File.Exists(FilePath)) return JsonConvert.DeserializeObject<GameSettings>(File.ReadAllText(FilePath)) ?? new GameSettings(); }
            catch (Exception e) when (e is IOException || e is JsonException) { Debug.LogWarning("Ayarlar okunamadı, varsayılanlar kullanılıyor: " + e.Message); }
            return new GameSettings();
        }

        public void Save()
        {
            try { File.WriteAllText(FilePath, JsonConvert.SerializeObject(this, Formatting.Indented)); }
            catch (IOException e) { Debug.LogWarning("Ayarlar kaydedilemedi: " + e.Message); }
        }
    }
}
