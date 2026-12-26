using System;
using System.Collections.Generic;
using System.Linq;

namespace SonKayit.Core
{
    public enum EngramStatus { InMatrix, Read, WrittenBack }

    public sealed class EngramRecord
    {
        public int Number;
        public EngramStatus Status;
        /// <summary>The player told YANKI about it in words. Unlike reading, telling costs nobody anything.</summary>
        public bool Told;
        public double ReadAt;
    }

    public enum EndingId { None, Telling, WriteBack, Complete, ShutDown, Specimen, Silence }

    public sealed class StoryData
    {
        public int Version = 1;
        public int Chapter = 1;
        public List<string> Flags = new List<string>();
        public Dictionary<string, float> Counters = new Dictionary<string, float>();
        public List<string> Knowledge = new List<string>();
        public List<EngramRecord> Engrams = new List<EngramRecord>();
        public List<string> CoresDown = new List<string>();
        public string Ending = "";
    }

    /// <summary>
    /// Everything the plot depends on. Names readable by conditions: bayrak.*, sayac.*, bilgi.*, kayit.N.okundu,
    /// kayit.N.anlatildi, okunan, anlatilan, butunluk, bolum, cekirdek.*, yanki.bilir.N.
    /// </summary>
    public sealed class StoryState : IVariables
    {
        public const int EngramCount = 7;
        public static readonly string[] Cores = { "hava", "su", "nabiz" };

        public StoryData Data { get; private set; }
        public event Action<string> Changed;

        public StoryState() => Data = NewGame();

        public static StoryData NewGame()
        {
            var d = new StoryData();
            for (int i = 1; i <= EngramCount; i++) d.Engrams.Add(new EngramRecord { Number = i });
            return d;
        }

        public bool Flag(string name) => Data.Flags.Contains(name);
        public bool Knows(string fact) => Data.Knowledge.Contains(fact);
        public EngramRecord Engram(int number) => Data.Engrams[number - 1];
        public int ReadCount => Data.Engrams.Count(e => e.Status == EngramStatus.Read);
        public int ToldCount => Data.Engrams.Count(e => e.Told);

        public void Set(string flag, bool value = true)
        {
            if (value == Flag(flag)) return;
            if (value) Data.Flags.Add(flag); else Data.Flags.Remove(flag);
            Changed?.Invoke("bayrak." + flag);
        }

        public void Add(string counter, float amount)
        {
            Data.Counters.TryGetValue(counter, out float v);
            Data.Counters[counter] = v + amount;
            Changed?.Invoke("sayac." + counter);
        }

        public void Learn(string fact)
        {
            if (Knows(fact)) return;
            Data.Knowledge.Add(fact);
            Changed?.Invoke("bilgi." + fact);
        }

        /// <summary>Destructive read: the player gains the memory and YANKI loses it. Returns false if there is nothing left to read.</summary>
        public bool ReadEngram(int number, double now)
        {
            EngramRecord e = Engram(number);
            if (e.Status == EngramStatus.Read) return false;
            e.Status = EngramStatus.Read;
            e.ReadAt = now;
            Changed?.Invoke("kayit." + number + ".okundu");
            return true;
        }

        /// <summary>Only a memory the player holds can be told, and a memory YANKI still has needs no telling.</summary>
        public bool TellEngram(int number)
        {
            EngramRecord e = Engram(number);
            if (e.Status != EngramStatus.Read || e.Told) return false;
            e.Told = true;
            Changed?.Invoke("kayit." + number + ".anlatildi");
            return true;
        }

        public bool WriteBack(int number)
        {
            EngramRecord e = Engram(number);
            if (e.Status != EngramStatus.Read) return false;
            e.Status = EngramStatus.WrittenBack;
            Changed?.Invoke("kayit." + number + ".geri");
            return true;
        }

        public void ShutDownCore(string core)
        {
            if (Array.IndexOf(Cores, core) < 0) throw new ArgumentException("Bilinmeyen çekirdek: " + core);
            if (Data.CoresDown.Contains(core)) return;
            Data.CoresDown.Add(core);
            Changed?.Invoke("cekirdek." + core);
        }

        public void RestartCore(string core)
        {
            if (Data.CoresDown.Remove(core)) Changed?.Invoke("cekirdek." + core);
        }

        /// <summary>
        /// Health of the Matrix, 0..1. Drives flickering lights, water level and pump sound across the whole facility, so the
        /// cost of reading is visible long before it is explained. The first, unavoidable read costs least.
        /// </summary>
        public float Integrity
        {
            get
            {
                float v = 1f;
                foreach (EngramRecord e in Data.Engrams)
                    if (e.Status == EngramStatus.Read) v -= (e.Number == 1 ? 0.04f : 0.11f) - (e.Told ? 0.03f : 0f);
                return MathK.Clamp01(v - 0.12f * Data.CoresDown.Count);
            }
        }

        /// <summary>YANKI still has the memory herself, or has at least been told about it.</summary>
        public bool YankiKnows(int number) => Engram(number).Status != EngramStatus.Read || Engram(number).Told;

        public bool TryRead(string name, out float value)
        {
            value = 0f;
            string[] p = name.Split('.');
            switch (p[0])
            {
                case "bayrak": value = Flag(name.Substring(7)) ? 1f : 0f; return true;
                case "bilgi": value = Knows(name.Substring(6)) ? 1f : 0f; return true;
                case "sayac": Data.Counters.TryGetValue(name.Substring(6), out value); return true;
                case "okunan": value = ReadCount; return true;
                case "anlatilan": value = ToldCount; return true;
                case "butunluk": value = Integrity; return true;
                case "bolum": value = Data.Chapter; return true;
                case "cekirdek":
                    if (p.Length < 2) return false;
                    if (p[1] == "kapali") { value = Data.CoresDown.Count; return true; }
                    if (Array.IndexOf(Cores, p[1]) < 0) return false;
                    value = Data.CoresDown.Contains(p[1]) ? 1f : 0f;
                    return true;
                case "kayit":
                    if (p.Length != 3 || !int.TryParse(p[1], out int n) || n < 1 || n > EngramCount) return false;
                    if (p[2] == "okundu") value = Engram(n).Status == EngramStatus.Read ? 1f : 0f;
                    else if (p[2] == "anlatildi") value = Engram(n).Told ? 1f : 0f;
                    else if (p[2] == "geri") value = Engram(n).Status == EngramStatus.WrittenBack ? 1f : 0f;
                    else return false;
                    return true;
                case "yanki":
                    if (p.Length != 3 || p[1] != "bilir" || !int.TryParse(p[2], out int k) || k < 1 || k > EngramCount) return false;
                    value = YankiKnows(k) ? 1f : 0f;
                    return true;
            }
            return false;
        }

        public void Import(StoryData data)
        {
            Data = data;
            while (Data.Engrams.Count < EngramCount) Data.Engrams.Add(new EngramRecord { Number = Data.Engrams.Count + 1 });
        }
    }

    /// <summary>Which endings are open. Rules match section 10 of Docs/02_Hikaye_ve_Bolumler.md.</summary>
    public static class EndingEvaluator
    {
        public const int MemoriesToTell = 3;
        public const float HelpTrust = 0.6f;
        public const float SilenceTrust = 0.12f;

        public static List<EndingId> Available(StoryState s, SocialGraph social)
        {
            var open = new List<EndingId>();
            float Trust(string id) => social.Get(id, NpcMind.Player).Trust;
            bool knowsTruth = s.Knows("yanki_insan");
            bool lastRead = s.Engram(StoryState.EngramCount).Status == EngramStatus.Read;

            if (!knowsTruth && s.Data.CoresDown.Count == StoryState.Cores.Length) return new List<EndingId> { EndingId.ShutDown };
            if (Trust("tarik") < SilenceTrust && s.Flag("cem_gercegi_saklandi")) return new List<EndingId> { EndingId.Silence };
            if (s.ReadCount == StoryState.EngramCount) return new List<EndingId> { EndingId.Complete };
            if (s.Flag("kereme_teslim")) open.Add(EndingId.Specimen);
            if (knowsTruth && !lastRead)
            {
                open.Add(EndingId.WriteBack);
                if (s.ToldCount >= MemoriesToTell && s.Data.CoresDown.Count == 0 &&
                    Trust("elif") >= HelpTrust && Trust("tarik") >= HelpTrust && Trust("hasan") >= HelpTrust)
                    open.Add(EndingId.Telling);
            }
            if (knowsTruth) open.Add(EndingId.Complete); // Reading the rest is always possible, and always a choice.
            return open;
        }
    }
}
