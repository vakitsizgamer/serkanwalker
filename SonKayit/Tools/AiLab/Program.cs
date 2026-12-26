using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using SonKayit.Core;

/// <summary>
/// AI Lab: runs the game's real character minds in a terminal, without Unity.
///   dotnet run -- gun [saat]                 a day in the facility, no player
///   dotnet run -- konus hasan "Merhaba" ...  scripted conversation, one turn per argument
///   dotnet run -- sohbet elif                type freely; "/bekle 120" skips time, "/oku 1" reads an engram, "/cik" quits
/// </summary>
internal static class Program
{
    private static int Main(string[] args)
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        GameContent content = GameContent.Load(n => File.ReadAllText(Path.Combine(DataFolder(), n + ".json")));
        var world = new WorldSimulation(content.World, content.Characters, QualityProfile.PcHigh(), 7);
        var story = new StoryState();
        var parser = new IntentParser(content.Language);
        string mode = args.Length > 0 ? args[0] : "";
        switch (mode)
        {
            case "gun":
                world.Log += Console.WriteLine;
                world.Advance((args.Length > 1 ? double.Parse(args[1]) : 24) * 60);
                foreach (NpcMind m in world.Minds) Console.WriteLine(Describe(m));
                return 0;
            case "konus" when args.Length > 2:
                return Run(args.Skip(2).ToList(), args[1]);
            case "sohbet" when args.Length > 1:
                return Run(null, args[1]);
            default:
                Console.WriteLine("Kullanım: gun [saat] | konus <kişi> \"cümle\" ... | sohbet <kişi>");
                return 1;
        }

        int Run(List<string> script, string who)
        {
            NpcMind mind = world.Mind(who);
            world.PlayerPlace = mind.Profile.Omnipresent ? "b1_koridor" : mind.Place;
            Conversation c = null;
            void Open() { c = new Conversation(mind, story, content.Dialogue[who], content.Language, parser, world); Show(c.Begin()); }
            void Show(Utterance u)
            {
                if (u == null) return;
                Console.WriteLine($"  {mind.Profile.Name} ({u.Tone}, göz teması {u.EyeContact:0.0}): {u.FullText}");
                Console.WriteLine($"      {Describe(mind)}");
            }
            Open();
            for (int i = 0; ; i++)
            {
                string line;
                if (script == null) { Console.Write("> "); line = Console.ReadLine(); if (line == null) return 0; }
                else if (i < script.Count) { line = script[i]; Console.WriteLine("> " + line); }
                else return 0;
                if (line == "/cik") return 0;
                if (line.StartsWith("/bekle ")) { c.End(); world.Advance(double.Parse(line.Substring(7))); Console.WriteLine($"  [{GameTime.Format(world.Now)}]"); world.PlayerPlace = mind.Profile.Omnipresent ? world.PlayerPlace : mind.Place; Open(); continue; }
                if (line.StartsWith("/oku ")) { int n = int.Parse(line.Substring(5)); story.ReadEngram(n, world.Now); Console.WriteLine($"  [{n}. kayıt okundu, bütünlük {story.Integrity:0.00}]"); continue; }
                Show(c.Say(line));
                world.Tick(6f);
                if (c.Ended && script == null) return 0;
            }
        }
    }

    private static string Describe(NpcMind m) =>
        $"[{m.Profile.Name}: duygu {(m.Emotions.Dominant()?.ToString() ?? "sakin")}, güven {m.ToPlayer.Trust:0.00}, şüphe {m.ToPlayer.Suspicion:0.00}, anı {m.Memory.Records.Count}]";

    private static string DataFolder()
    {
        for (var d = new DirectoryInfo(AppContext.BaseDirectory); d != null; d = d.Parent)
        {
            string p = Path.Combine(d.FullName, "Assets/_SonKayit/Resources/Veri");
            if (Directory.Exists(p)) return p;
        }
        throw new DirectoryNotFoundException("Veri klasörü bulunamadı");
    }
}
