using System;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.InputSystem;

namespace SonKayit
{
    /// <summary>Keyboard, mouse, gamepad and touch behind one interface. Actions are built in code so rebinding needs no asset.</summary>
    public sealed class GameInput : IDisposable
    {
        private readonly GameSettings _settings;
        private readonly InputActionMap _play = new InputActionMap("Oyun");
        private readonly InputAction _move, _lookMouse, _lookStick;
        private bool _runToggled, _crouchToggled;

        public readonly InputAction Run, Crouch, Interact, Call, Radio, Bag, Pause;

        /// <summary>Written every frame by the on-screen controls.</summary>
        public Vector2 TouchMove, TouchLook;
        public bool TouchRun, TouchInteract;

        public bool UsingGamepad { get; private set; }
        public static bool TouchFirst => Application.isMobilePlatform;

        /// <summary>Actions offered in the rebinding menu, with their Turkish names.</summary>
        public IReadOnlyList<(string name, InputAction action)> Rebindable { get; }

        public GameInput(GameSettings settings)
        {
            _settings = settings;
            _move = _play.AddAction("Yuru", InputActionType.Value);
            _move.AddCompositeBinding("2DVector").With("Up", "<Keyboard>/w").With("Down", "<Keyboard>/s").With("Left", "<Keyboard>/a").With("Right", "<Keyboard>/d");
            _move.AddCompositeBinding("2DVector").With("Up", "<Keyboard>/upArrow").With("Down", "<Keyboard>/downArrow").With("Left", "<Keyboard>/leftArrow").With("Right", "<Keyboard>/rightArrow");
            _move.AddBinding("<Gamepad>/leftStick").WithProcessor("stickDeadzone");
            _lookMouse = _play.AddAction("BakFare", InputActionType.Value, "<Mouse>/delta");
            _lookStick = _play.AddAction("BakCubuk", InputActionType.Value);
            _lookStick.AddBinding("<Gamepad>/rightStick").WithProcessor("stickDeadzone");
            Run = Button("Kos", "<Keyboard>/leftShift", "<Gamepad>/leftStickPress");
            Crouch = Button("Egil", "<Keyboard>/c", "<Gamepad>/buttonEast");
            Interact = Button("Etkilesim", "<Keyboard>/e", "<Gamepad>/buttonSouth");
            Call = Button("Seslen", "<Keyboard>/q", "<Gamepad>/buttonNorth");
            Radio = Button("Telsiz", "<Keyboard>/r", "<Gamepad>/dpad/left");
            Bag = Button("Canta", "<Keyboard>/tab", "<Gamepad>/select");
            Pause = Button("Duraklat", "<Keyboard>/escape", "<Gamepad>/start");
            Rebindable = new (string, InputAction)[]
            {
                ("Yürü", _move), ("Koş", Run), ("Eğil", Crouch), ("Etkileşim", Interact), ("YANKI'ye seslen", Call), ("Telsiz", Radio), ("Çanta", Bag), ("Duraklat", Pause)
            };
            if (!string.IsNullOrEmpty(settings.BindingOverrides)) _play.LoadBindingOverridesFromJson(settings.BindingOverrides);
            InputSystem.onActionChange += OnActionChange;
        }

        private InputAction Button(string name, params string[] bindings)
        {
            InputAction a = _play.AddAction(name, InputActionType.Button);
            foreach (string b in bindings) a.AddBinding(b);
            return a;
        }

        private void OnActionChange(object source, InputActionChange change)
        {
            if (change == InputActionChange.ActionPerformed && source is InputAction a && a.activeControl != null) UsingGamepad = a.activeControl.device is Gamepad;
        }

        /// <summary>Off while a menu, a note or a conversation is open.</summary>
        public bool Enabled
        {
            get => _play.enabled;
            set
            {
                if (value == _play.enabled) return;
                if (value) _play.Enable(); else { _play.Disable(); TouchMove = TouchLook = Vector2.zero; TouchRun = TouchInteract = false; }
            }
        }

        public Vector2 Move => Vector2.ClampMagnitude(_move.ReadValue<Vector2>() + TouchMove, 1f);

        /// <summary>Camera turn for this frame in degrees: x = yaw, y = pitch, up positive.</summary>
        public Vector2 LookDegrees(float dt)
        {
            Vector2 d = _lookMouse.ReadValue<Vector2>() * (0.07f * _settings.MouseSensitivity)
                        + _lookStick.ReadValue<Vector2>() * (150f * _settings.StickSensitivity * dt)
                        + TouchLook * _settings.TouchSensitivity;
            if (_settings.InvertY) d.y = -d.y;
            return d;
        }

        public bool RunHeld
        {
            get
            {
                if (!_settings.ToggleRun) return Run.IsPressed() || TouchRun;
                if (Run.WasPressedThisFrame()) _runToggled = !_runToggled;
                if (Move.sqrMagnitude < 0.01f) _runToggled = false;
                return _runToggled || TouchRun;
            }
        }

        public void ToggleCrouch() => _crouchToggled = !_crouchToggled;
        public void StandUp() => _crouchToggled = false;

        public bool CrouchHeld
        {
            get
            {
                if (Crouch.WasPressedThisFrame()) _crouchToggled = !_crouchToggled;
                return _settings.ToggleCrouch || GameInput.TouchFirst ? _crouchToggled : Crouch.IsPressed();
            }
        }

        public bool InteractHeld => Interact.IsPressed() || TouchInteract;

        /// <summary>Moves on from the current line. Works while the play controls are off.</summary>
        public static bool SkipPressed =>
            Keyboard.current != null && Keyboard.current.spaceKey.wasPressedThisFrame && !UIRoot.Typing
            || Mouse.current != null && Mouse.current.rightButton.wasPressedThisFrame
            || Gamepad.current != null && Gamepad.current.buttonWest.wasPressedThisFrame
            || UIRoot.SkipTapped;

        /// <summary>Name of the key or button for on-screen hints, for the device used last.</summary>
        public string Hint(InputAction action)
        {
            string group = UsingGamepad ? "Gamepad" : "Keyboard";
            foreach (InputBinding b in action.bindings)
                if (!b.isComposite && b.effectivePath != null && b.effectivePath.Contains(group)) return b.ToDisplayString().ToUpperInvariant();
            return "";
        }

        public void SaveOverrides() { _settings.BindingOverrides = _play.SaveBindingOverridesAsJson(); _settings.Save(); }
        public void ResetBindings() { _play.RemoveAllBindingOverrides(); SaveOverrides(); }

        public void Dispose()
        {
            InputSystem.onActionChange -= OnActionChange;
            _play.Dispose();
        }
    }
}
