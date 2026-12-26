using System;
using UnityEngine;
using UnityEngine.UIElements;

namespace SonKayit
{
    /// <summary>
    /// On-screen stick, look area and buttons. Each element captures its own finger, so walking, looking and using work together.
    /// </summary>
    public sealed class TouchControls : View
    {
        private readonly VisualElement _pad, _stick, _knob, _look;
        private Vector2 _lookDelta;
        private bool _visible;

        public TouchControls(GameApp app, VisualElement parent) : base(app, parent, "Dokunma")
        {
            _pad = Q<VisualElement>("dokunma"); _stick = Q<VisualElement>("cubuk"); _knob = Q<VisualElement>("topuz"); _look = Q<VisualElement>("bakis");
            Drag(_stick, (local, _) => MoveKnob(local), () => { App.Input.TouchMove = Vector2.zero; _knob.style.translate = new Translate(0, 0); });
            Drag(_look, (_, delta) => _lookDelta += delta, null);
            Hold("dKullan", v => App.Input.TouchInteract = v);
            Hold("dKos", v => App.Input.TouchRun = v);
            Tap("dEgil", () => App.Input.ToggleCrouch());
            Tap("dSeslen", () => ChapterStage.Current?.CallYanki());
            Tap("dTelsiz", () => ChapterStage.Current?.CallElif());
            Tap("dCanta", () => App.UI.OpenBag());
            Tap("dDuraklat", () => App.UI.OpenPause());
        }

        public void ApplySettings()
        {
            _pad.style.opacity = App.Settings.TouchOpacity;
            _pad.EnableInClassList("solak", App.Settings.TouchLeftHanded);
            foreach (VisualElement e in _pad.Children()) if (e != _look) e.style.scale = new Scale(Vector2.one * App.Settings.TouchScale);
        }

        public void SetVisible(bool on)
        {
            if (on != _visible) { _visible = on; if (on) { Show(); Root.SendToBack(); } else Hide(); }
            if (!on) return;
            // Half a screen width of swipe turns the camera about 180 degrees.
            float width = Mathf.Max(1f, _pad.resolvedStyle.width);
            App.Input.TouchLook = new Vector2(_lookDelta.x, -_lookDelta.y) * (360f / width);
            _lookDelta = Vector2.zero;
        }

        private void MoveKnob(Vector2 local)
        {
            float r = _stick.resolvedStyle.width * 0.5f;
            Vector2 v = Vector2.ClampMagnitude((local - new Vector2(r, r)) / r, 1f);
            _knob.style.translate = new Translate(v.x * r * 0.6f, v.y * r * 0.6f);
            App.Input.TouchMove = v.magnitude < 0.12f ? Vector2.zero : new Vector2(v.x, -v.y);
        }

        private static void Drag(VisualElement e, Action<Vector2, Vector2> move, Action end)
        {
            e.RegisterCallback<PointerDownEvent>(p => { e.CapturePointer(p.pointerId); move(p.localPosition, Vector2.zero); });
            e.RegisterCallback<PointerMoveEvent>(p => { if (e.HasPointerCapture(p.pointerId)) move(p.localPosition, p.deltaPosition); });
            e.RegisterCallback<PointerUpEvent>(p => e.ReleasePointer(p.pointerId));
            e.RegisterCallback<PointerCaptureOutEvent>(_ => end?.Invoke());
        }

        private void Hold(string name, Action<bool> set)
        {
            var e = Q<VisualElement>(name);
            e.RegisterCallback<PointerDownEvent>(p => { e.CapturePointer(p.pointerId); e.AddToClassList("dokunma__dugme--basili"); set(true); });
            e.RegisterCallback<PointerUpEvent>(p => e.ReleasePointer(p.pointerId));
            e.RegisterCallback<PointerCaptureOutEvent>(_ => { e.RemoveFromClassList("dokunma__dugme--basili"); set(false); });
        }

        private void Tap(string name, Action act) => Q<VisualElement>(name).RegisterCallback<PointerDownEvent>(p => { act(); p.StopPropagation(); });
    }
}
