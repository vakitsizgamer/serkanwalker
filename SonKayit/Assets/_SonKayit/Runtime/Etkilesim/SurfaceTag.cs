using UnityEngine;

namespace SonKayit
{
    /// <summary>Which footstep sound a floor makes: tuz, fayans, beton, metal or linolyum.</summary>
    public sealed class SurfaceTag : MonoBehaviour
    {
        [SerializeField] private string _surface = "tuz";
        public string Surface => _surface;
        public void Configure(string surface) => _surface = surface;
    }
}
