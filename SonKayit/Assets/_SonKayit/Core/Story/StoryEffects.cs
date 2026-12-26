using System;
using System.Globalization;

namespace SonKayit.Core
{
    /// <summary>
    /// State changes that dialogue, interactions and scenes share. Written in data as "name:argument", for example
    /// "bayrak:x", "bilgi:x", "sayac:x:+1", "esya:+x", "esya:-x", "kayit_oku:2", "gecit:a:b:1", "karanlik:yer:0".
    /// </summary>
    public static class StoryEffects
    {
        /// <returns>False if this effect belongs to someone else, such as a conversation.</returns>
        public static bool TryApply(string effect, StoryState story, WorldSimulation world, Inventory inventory)
        {
            string[] p = effect.Split(':');
            switch (p[0])
            {
                case "bayrak": story.Set(p[1], p.Length < 3 || p[2] != "0"); return true;
                case "sayac": story.Add(p[1], Number(p[2])); return true;
                case "bilgi": story.Learn(p[1]); return true;
                case "bolum": story.Data.Chapter = int.Parse(p[1], CultureInfo.InvariantCulture); return true;
                case "esya":
                    if (inventory == null) throw new InvalidOperationException("Envanter olmadan eşya etkisi: " + effect);
                    if (p[1][0] == '-') inventory.Remove(p[1].Substring(1)); else inventory.Add(p[1].TrimStart('+'));
                    return true;
                case "gecit": world.SetLinkOpen(p[1], p[2], p[3] == "1"); return true;
                case "karanlik":
                    if (p[2] == "1") world.DarkPlaces.Add(p[1]); else world.DarkPlaces.Remove(p[1]);
                    return true;
                case "kayit_oku":
                    int number = int.Parse(p[1], CultureInfo.InvariantCulture);
                    if (story.ReadEngram(number, world.Now))
                        world.Raise(new WorldEvent(EventKind.ReadEngram, NpcMind.Player, "yanki", 0.7f, "kayit", "kayit." + number)
                        {
                            Place = world.PlayerPlace, Time = world.Now, Pinned = true,
                            Summary = $"Oyuncu {number} numaralı kaydı okudu. İçinde bir ışık söndü."
                        });
                    return true;
                case "soz_tut":
                    WorldEvent kept = world.Promises.Settle(p[1], true, world.Now);
                    if (kept != null) world.Raise(kept);
                    return true;
                default: return false;
            }
        }

        public static float Number(string s) => float.Parse(s, CultureInfo.InvariantCulture);
    }
}
