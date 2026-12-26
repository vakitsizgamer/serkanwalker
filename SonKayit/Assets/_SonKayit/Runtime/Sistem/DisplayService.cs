using System;
using SonKayit.Core;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.Rendering.Universal;

namespace SonKayit
{
    /// <summary>Applies graphics settings and keeps the frame rate steady. Quality levels and their URP assets are made by the project setup.</summary>
    public sealed class DisplayService : MonoBehaviour
    {
        private GameSettings _settings;
        private PerformanceGovernor _governor;
        private float _nextHeatCheck;

        public PerformanceGovernor Governor => _governor;
        public event Action Applied;

        public void Init(GameSettings settings) { _settings = settings; Apply(); }

        public void Apply()
        {
            string[] names = QualitySettings.names;
            int level = Array.IndexOf(names, _settings.Quality);
            if (level < 0)
            {
                level = Mathf.Clamp(QualitySettings.GetQualityLevel(), 0, names.Length - 1);
                _settings.Quality = names[level];
            }
            QualitySettings.SetQualityLevel(level, true);
            QualitySettings.vSyncCount = _settings.VSync && !Application.isMobilePlatform ? 1 : 0;
            int fps = _settings.BatterySaver ? 30 : _settings.FpsLimit;
            Application.targetFrameRate = fps <= 0 ? -1 : fps;
            if (!Application.isMobilePlatform)
            {
                int w = _settings.Width > 0 ? _settings.Width : Screen.currentResolution.width, h = _settings.Height > 0 ? _settings.Height : Screen.currentResolution.height;
                var mode = (FullScreenMode)_settings.WindowMode;
                if (Screen.width != w || Screen.height != h || Screen.fullScreenMode != mode) Screen.SetResolution(w, h, mode);
            }
            _governor = new PerformanceGovernor(fps <= 0 ? 60 : fps) { MaxScale = _settings.BatterySaver ? Mathf.Min(0.8f, _settings.RenderScale) : _settings.RenderScale };
            SetScale(_governor.MaxScale);
            Applied?.Invoke();
        }

        private static void SetScale(float scale)
        {
            if (GraphicsSettings.currentRenderPipeline is UniversalRenderPipelineAsset urp) urp.renderScale = Mathf.Clamp(scale, 0.5f, 1.5f);
        }

        private void Update()
        {
            if (_settings == null || !_settings.AdaptiveResolution) return;
            if (Time.unscaledTime >= _nextHeatCheck) { _nextHeatCheck = Time.unscaledTime + 10f; _governor.Heat = DeviceHeat.Read(); }
            if (_governor.Tick(Time.unscaledDeltaTime * 1000f, Time.unscaledDeltaTime)) SetScale(_governor.Scale);
        }
    }

    /// <summary>Asks Android how close the phone is to throttling. Other platforms report 0, because Unity cannot tell.</summary>
    internal static class DeviceHeat
    {
#if UNITY_ANDROID && !UNITY_EDITOR
        private static AndroidJavaObject _power;
        private static bool _unsupported;

        public static float Read()
        {
            if (_unsupported) return 0f;
            try
            {
                if (_power == null)
                {
                    using var player = new AndroidJavaClass("com.unity3d.player.UnityPlayer");
                    using var activity = player.GetStatic<AndroidJavaObject>("currentActivity");
                    _power = activity.Call<AndroidJavaObject>("getSystemService", "power");
                }
                // PowerManager.THERMAL_STATUS_*: 0 none, 1 light, 2 moderate, 3 severe, 4 critical. Needs Android 10.
                return Mathf.Clamp01(_power.Call<int>("getCurrentThermalStatus") / 3f);
            }
            catch (AndroidJavaException) { _unsupported = true; return 0f; }
        }
#else
        public static float Read() => 0f;
#endif
    }
}
