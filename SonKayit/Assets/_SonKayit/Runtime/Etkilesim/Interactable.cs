using System.Collections.Generic;
using SonKayit.Core;
using UnityEngine;

namespace SonKayit
{
    /// <summary>
    /// A thing in the room the player can use. All rules live in etkilesimler.json; this only says where it is.
    /// One object can carry several ids. The first one that is available now is offered.
    /// </summary>
    public sealed class Interactable : MonoBehaviour
    {
        public static readonly List<Interactable> All = new List<Interactable>();

        [SerializeField] private string[] _ids = System.Array.Empty<string>();
        [SerializeField] private Transform _focus;
        [SerializeField] private float _reach = 1.7f;

        public Vector3 Focus => _focus != null ? _focus.position : transform.position;
        public float Reach => _reach;

        public void Configure(string[] ids, Transform focus, float reach) { _ids = ids; _focus = focus; _reach = reach; }

        private void OnEnable() => All.Add(this);
        private void OnDisable() => All.Remove(this);

        public InteractionDefinition Offer(GameModel model)
        {
            foreach (string id in _ids) if (model.IsAvailable(id)) return model.Interaction(id);
            return null;
        }
    }
}
