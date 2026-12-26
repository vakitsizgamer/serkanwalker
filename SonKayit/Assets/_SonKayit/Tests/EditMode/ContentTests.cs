using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
using NUnit.Framework;
using SonKayit.Core;

namespace SonKayit.Tests
{
    /// <summary>Checks the written game itself: broken references, unreachable lines, spoilers and Turkish spelling mistakes.</summary>
    public class ContentTests
    {
        private static GameContent C => TestWorld.Content;
        private static IEnumerable<DialogueLine> Lines => C.Dialogue.Values.SelectMany(d => d.Lines);
        private static IEnumerable<PlayerReply> Replies => Lines.SelectMany(l => l.Replies).Concat(C.Dialogue.Values.SelectMany(d => d.CommonReplies));

        [Test]
        public void EveryConditionCanBeEvaluated()
        {
            var w = new TestWorld();
            w.World.PlayerPlace = "b1_koridor";
            foreach (string id in GameContent.Speakers)
            {
                Conversation talk = w.Talk(id);
                DialogueFile d = C.Dialogue[id];
                foreach (string when in d.Lines.Select(l => l.When).Concat(d.CommonReplies.Concat(d.Lines.SelectMany(l => l.Replies)).Select(r => r.When)))
                    Assert.DoesNotThrow(() => Condition.Parse(when).Test(talk), id + ": " + when);
            }
            foreach (ObjectiveDefinition o in C.Missions.SelectMany(m => m.Objectives))
            {
                Condition.Parse(o.ShowWhen).Test(w.Story);
                Condition.Parse(o.DoneWhen).Test(w.Story);
            }
        }

        [Test]
        public void EveryIntentAndTopicUsedInDialogueExists()
        {
            var special = new HashSet<string> { "ani", "takip", "anlamadim", "bilmiyorum", "gecistir", "yalan_yakaladi", "tekrar", "konu", "soru_genel" };
            var intents = new HashSet<string>(C.Language.Intents.Select(i => i.Intent).Concat(special));
            var topics = new HashSet<string>(C.Language.Topics.Select(t => t.Topic)) { "", "aci" };
            foreach (DialogueLine l in Lines)
            {
                foreach (string on in l.On) Assert.Contains(on, intents.ToList(), l.Id);
                Assert.Contains(l.Topic, topics.ToList(), l.Id);
                if (l.On.Contains("ani")) Assert.IsTrue(Enum.TryParse(l.Memory, out EventKind _), l.Id);
            }
            foreach (PlayerReply r in Replies)
            {
                Assert.Contains(r.Intent, intents.ToList(), r.Text);
                Assert.Contains(r.Topic, topics.ToList(), r.Text);
            }
        }

        [Test]
        public void EverySpeakerCanAlwaysAnswer()
        {
            string[] needed = { "selam", "veda", "anlamadim", "bilmiyorum", "gecistir", "tekrar", "yalan_yakaladi", "ozur", "tehdit", "hakaret", "teselli", "tesekkur", "saka", "soz_ver", "itiraf", "anlat", "evet", "hayir", "yardim_iste", "yardim_teklif", "soru_sen", "hal_hatir", "soru_zaman" };
            foreach (DialogueFile d in C.Dialogue.Values)
                foreach (string i in needed)
                    Assert.IsTrue(d.Lines.Any(l => l.On.Contains(i) && l.Topic == "" && !l.Once && (l.When == "" || i == "hal_hatir" || i == "yardim_iste")), $"{d.Speaker}: '{i}' için koşulsuz replik yok");
        }

        [Test]
        public void EveryFactAConditionWaitsForCanBeLearned()
        {
            var produced = new HashSet<string>(C.Items.SelectMany(i => i.Teaches).Select(t => "bilgi." + t));
            foreach (string e in Lines.SelectMany(l => l.Effects).Concat(Replies.SelectMany(r => r.Effects))
                         .Concat(C.Interactions.SelectMany(i => i.Effects)).Concat(C.Scenes.SelectMany(x => x.Steps).SelectMany(x => x.Effects)))
            {
                string[] p = e.Split(':');
                if (p[0] == "bilgi" || p[0] == "bayrak") produced.Add(p[0] + "." + p[1]);
            }
            // "yanki_insan" is learned in Chapter 5, which is not written as data yet. "kod_hatasi" is counted by GameModel.
            produced.UnionWith(new[] { "bilgi.yanki_insan", "sayac.kod_hatasi" });
            produced.UnionWith(C.Interactions.Select(i => "bayrak.kullanildi." + i.Id));
            var names = Lines.Select(l => l.When).Concat(Replies.Select(r => r.When)).Concat(C.Missions.SelectMany(m => m.Objectives).SelectMany(o => new[] { o.ShowWhen, o.DoneWhen }))
                .Concat(C.Interactions.Select(i => i.When)).Concat(C.Scenes.Select(x => x.When)).Concat(C.Achievements.Select(x => x.When)).Concat(C.Scenes.SelectMany(x => x.Steps).Select(x => x.When))
                .SelectMany(w => Condition.Parse(w).Names).Where(n => n.StartsWith("bilgi.") || n.StartsWith("bayrak.") || n.StartsWith("sayac.")).Distinct();
            CollectionAssert.IsEmpty(names.Where(n => !produced.Contains(n)).ToList(), "Hiçbir yerde kazanılmayan bilgiye bağlı koşul var");
        }

        [Test]
        public void NobodySpoilsTheSecret()
        {
            foreach (DialogueFile d in C.Dialogue.Values)
                foreach (DialogueLine l in d.Lines)
                    Assert.AreNotEqual(GuardVerdict.ForbiddenFact, UtteranceGuard.Check(l.Text, C.Characters.Get(d.Speaker), 400), l.Id);
        }

        [Test]
        public void ChapterOneCodeFollowsFromItsClues()
        {
            string locker = Regex.Match(C.Items.Single(i => i.Id == "dolap_etiketi").Body, @"(\d+) Z\. Ulu").Groups[1].Value;
            string lastDose = Regex.Match(C.Items.Single(i => i.Id == "ilac_karti").Body, @"Gece (\d+)\.00").Groups[1].Value;
            Assert.AreEqual(ChapterOne.ClinicCode, locker + lastDose);
        }

        [Test]
        public void IdsAreUniqueAndLinesHaveVoiceableLength()
        {
            CollectionAssert.AllItemsAreUnique(Lines.Select(l => l.Id));
            CollectionAssert.AllItemsAreUnique(C.Items.Select(i => i.Id));
            foreach (DialogueLine l in Lines) Assert.LessOrEqual(l.Text.Length, 170, l.Id + " altyazı için çok uzun");
        }

        [Test]
        public void RelationshipsAndRoutinesPointToRealThings()
        {
            var people = new HashSet<string>(C.Characters.Characters.Select(c => c.Id)) { NpcMind.Player };
            var places = new HashSet<string>(C.World.Places.Select(p => p.Id));
            foreach (CharacterProfile c in C.Characters.Characters)
            {
                foreach (RelationshipSeed r in c.Relationships) Assert.IsTrue(people.Contains(r.With), c.Id + " → " + r.With);
                foreach (RoutineSlot s in c.Routine) Assert.IsTrue(places.Contains(s.Place), c.Id + " → " + s.Place);
                foreach (BackstoryMemory b in c.Backstory) Assert.IsTrue(Enum.TryParse(b.Kind, out EventKind _), b.Id);
            }
            foreach (PlaceDefinition p in C.World.Places)
                foreach (string link in p.Links)
                    Assert.IsTrue(C.World.Places.Single(q => q.Id == link).Links.Contains(p.Id), $"{p.Id} ↔ {link} tek yönlü");
        }

        [Test]
        public void TurkishSpellingRules()
        {
            var all = Lines.Select(l => (l.Id, l.Text)).Concat(Replies.Select(r => ("yanıt", r.Text)))
                .Concat(C.Items.Select(i => (i.Id, i.Name + ". " + i.Description + " " + i.Body)))
                .Concat(C.Missions.SelectMany(m => m.Objectives).SelectMany(o => o.Hints.Concat(new[] { o.Text }).Select(t => (o.Id, t))))
                .Concat(C.Interactions.SelectMany(i => new[] { i.Prompt, i.Blocked, i.Thought, i.Again }.Select(t => (i.Id, t))))
                .Concat(C.Scenes.SelectMany(x => x.Steps.Select(t => (x.Id, t.Text))))
                .Concat(C.Achievements.Select(x => (x.Id, x.Title + ". " + x.Description))).Where(x => x.Item2.Length > 0);
            // Common mistakes: joined question particle, "ki/de" errors, missing Turkish letters, frequent misspellings.
            string[] wrong = { @"\bherşey", @"\bbirşey", @"\bhiçbirşey", @"\byanlız", @"\byalnış", @"\bherkez", @"\bşuan\b", @"\bbirgün\b", @"\btabi\b", @"\bdeğilmi\b", @"\bvarmı\b", @"\byokmu\b", @"\biyimi(sin)?\b", @"\borjinal", @"\bkapali\b", @"\bgec\b", @"\bdogru\b", @"\bsoyle", @"\bdegil\b", @"\bicin\b", @"\bhersey", @"  ", @"\s[,.!?]", @",,", @"\.\.\.", "â€" };
            foreach ((string id, string text) in all)
                foreach (string w in wrong)
                    Assert.IsFalse(Regex.IsMatch(text, w, RegexOptions.CultureInvariant), $"{id}: '{w}' → {text}");
            foreach (DialogueLine l in Lines)
            {
                Assert.IsTrue(".!?…".Contains(l.Text.Last()), l.Id + " noktalama ile bitmiyor");
                Assert.IsTrue(char.IsUpper(l.Text.First(ch => char.IsLetter(ch))), l.Id + " küçük harfle başlıyor");
            }
        }

        [Test]
        public void EveryEffectInTheDataCanBeApplied()
        {
            var ownedByConversation = new HashSet<string> { "guven", "duygu", "konu", "soz", "bitir", "anlat" };
            var g = new GameModel(C, QualityProfile.PcHigh(), 3);
            foreach (string e in Lines.SelectMany(l => l.Effects).Concat(Replies.SelectMany(r => r.Effects))
                         .Concat(C.Interactions.SelectMany(i => i.Effects)).Concat(C.Scenes.SelectMany(x => x.Steps).SelectMany(x => x.Effects)))
            {
                string[] p = e.Split(':');
                if (!ownedByConversation.Contains(p[0])) Assert.DoesNotThrow(() => g.Apply(e), e);
                else if (p[0] == "duygu") Assert.IsTrue(Enum.TryParse(p[1], out Emotion _), e);
                if (p[0] == "duygu" || p[0] == "guven") StoryEffects.Number(p[p.Length - 1]);
                if (p[0] == "soz") Assert.AreEqual(3, p.Length, e);
            }
        }

        [Test]
        public void InteractionsAndScenesReferToRealThings()
        {
            var places = new HashSet<string>(C.World.Places.Select(p => p.Id));
            var items = new HashSet<string>(C.Items.Select(i => i.Id));
            CollectionAssert.AllItemsAreUnique(C.Interactions.Select(i => i.Id));
            foreach (InteractionDefinition i in C.Interactions)
            {
                Assert.IsTrue(places.Contains(i.Place), i.Id);
                Assert.IsNotEmpty(i.Prompt, i.Id);
                Assert.IsTrue(i.Item.Length == 0 || items.Contains(i.Item), i.Id);
                Assert.IsTrue(i.Needs.Length == 0 || items.Contains(i.Needs) && i.Blocked.Length > 0, i.Id);
            }
            foreach (SceneScript s in C.Scenes)
                foreach (SceneStep t in s.Steps)
                {
                    Assert.IsTrue(t.Cue.Length == 0 || SceneCues.All.Contains(t.Cue), s.Id + ": " + t.Cue);
                    Assert.IsTrue(t.Talk.Length == 0 || C.Dialogue.ContainsKey(t.Talk), s.Id);
                    Assert.LessOrEqual(t.Text.Length, 170, s.Id);
                    Assert.IsTrue(t.Text.Length == 0 || new[] { "yanki", "elif", "hasan", "oyuncu", "ani", "kaset" }.Contains(t.Speaker), s.Id);
                }
            var needed = C.Interactions.Select(i => i.Needs).Where(n => n.Length > 0);
            foreach (string n in needed) Assert.IsTrue(C.Interactions.Any(i => i.Item == n && i.Takes), n + " hiçbir yerden alınamıyor");
        }
    }
}
