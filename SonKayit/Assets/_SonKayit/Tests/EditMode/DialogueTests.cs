using System;
using System.Collections.Generic;
using System.Linq;
using NUnit.Framework;
using SonKayit.Core;

namespace SonKayit.Tests
{
    public class DialogueTests
    {
        [TestCase("Elif", TurkishCase.Dative, "Elif'e")]
        [TestCase("Tarık", TurkishCase.Ablative, "Tarık'tan")]
        [TestCase("Tarık", TurkishCase.Accusative, "Tarık'ı")]
        [TestCase("Nermin", TurkishCase.Genitive, "Nermin'in")]
        [TestCase("YANKI", TurkishCase.Genitive, "YANKI'nın")]
        [TestCase("YANKI", TurkishCase.Dative, "YANKI'ya")]
        [TestCase("Hasan", TurkishCase.Locative, "Hasan'da")]
        [TestCase("Zeynep", TurkishCase.Instrumental, "Zeynep'le")]
        [TestCase("Ömür", TurkishCase.Accusative, "Ömür'ü")]
        public void CaseEndingsFollowVowelHarmony(string name, TurkishCase c, string expected) => Assert.AreEqual(expected, TurkishText.Inflect(name, c));

        [Test]
        public void DottedAndDotlessIAreHandled()
        {
            Assert.AreEqual("ılık içki", TurkishText.ToLower("ILIK İÇKİ"));
            Assert.AreEqual(TurkishText.Fold("YANKI"), TurkishText.Fold("yanki"));
            CollectionAssert.AreEqual(new[] { "yanki", "sesi" }, TurkishText.Tokens("YANKI'nın sesi!"));
        }

        [TestCase("YANKI kim?", "soru_kim", "yanki")]
        [TestCase("yanki ne?", "soru_ne", "yanki")]
        [TestCase("Yukarıdaki o hoparlördeki kim", "soru_kim", "yanki")]
        [TestCase("Yukarıdaki ses kim?", "soru_kim", "yanki")]
        [TestCase("O bir sistem, adı YANKI", "duzelt", "yanki")]
        [TestCase("kapının kodunu arıyorum", "konu", "kod")]
        [TestCase("Merhaba", "selam", "")]
        [TestCase("nasılsın", "hal_hatir", "")]
        [TestCase("Sen kimsin?", "soru_sen", "")]
        [TestCase("Kapının şifresi ne?", "soru_ne", "kod")]
        [TestCase("asansör nerede", "soru_nerede", "cikis")]
        [TestCase("Kaza ne zaman oldu?", "soru_zaman", "kaza")]
        [TestCase("Özür dilerim", "ozur", "")]
        [TestCase("Korkma, yanındayım.", "teselli", "")]
        [TestCase("seni kapatırım", "tehdit", "")]
        [TestCase("Gitmem gerekiyor", "veda", "")]
        [TestCase("sana bir şey anlatayım", "anlat", "")]
        [TestCase("Tarık'ı tanıyor musun", "soru_ne", "tarik")]
        [TestCase("ilacını ne zaman içiyorsun", "soru_zaman", "ilac")]
        [TestCase("Hafızam yok, bana ne oldu?", "soru_ne", "ben")]
        [TestCase("teşekkürler", "tesekkur", "")]
        [TestCase("Bana yardım et", "yardim_iste", "")]
        [TestCase("Sana yalan söyledim", "itiraf", "")]
        public void UnderstandsTypedTurkish(string text, string intent, string topic)
        {
            ParsedUtterance p = new TestWorld().Parser.Parse(text);
            Assert.AreEqual(intent, p.Intent, text);
            Assert.AreEqual(topic, p.Topic, text);
        }

        [Test]
        public void FollowUpQuestionsKeepTheTopic()
        {
            ParsedUtterance p = new TestWorld().Parser.Parse("Peki neden?", "ninni");
            Assert.AreEqual("soru_neden", p.Intent);
            Assert.AreEqual("ninni", p.Topic);
            Assert.IsTrue(p.TopicInferred);
        }

        [Test]
        public void AskingWhoInsteadOfWhatOpensTheHiddenPath()
        {
            var w = new TestWorld();
            Conversation c = w.Talk("elif");
            c.Begin();
            c.Say("YANKI ne?");
            Assert.IsFalse(w.Story.Knows("elif_kim_sorusu"));
            Utterance u = c.Say("Peki YANKI kim?");
            Assert.IsTrue(w.Story.Knows("elif_kim_sorusu"), u.Text);
        }

        [Test]
        public void InsultsAreAnsweredAsInsultsWhateverTheTopic()
        {
            var w = new TestWorld();
            Conversation c = w.Talk("hasan");
            c.Begin();
            c.Say("İlacını ne zaman içiyorsun?");
            Assert.AreEqual("hasan.hakaret", c.Say("Bunak, sus artık").LineId);
        }

        [Test]
        public void TypingAnOfferedReplyCountsAsChoosingIt()
        {
            var w = new TestWorld();
            Conversation c = w.Talk("hasan");
            c.Begin();
            Utterance u = null;
            for (int i = 0; i < 12 && !(u?.Includes("hasan.deniz.soru") ?? false); i++) u = c.Say(i % 2 == 0 ? "Tuz ne?" : "Kaza ne?");
            Assert.IsTrue(u.Includes("hasan.deniz.soru"), "Hasan kızını hiç sormadı");
            c.Say("görmedim ama arayacağım");
            Assert.IsTrue(w.Story.Flag("hasana_soz"));
            Assert.AreEqual(1, w.World.Promises.Items.Count);
        }

        [Test]
        public void NonsenseGetsAnHonestAnswerNotAWrongOne()
        {
            var w = new TestWorld();
            Conversation c = w.Talk("hasan");
            c.Begin();
            Utterance first = c.Say("qwrt zxcv plm");
            Utterance second = c.Say("asdf gh jkl");
            StringAssert.StartsWith("hasan.anlamadim", first.LineId);
            StringAssert.StartsWith("hasan.anlamadim", second.LineId);
            Assert.AreNotEqual(first.Text, second.Text);
        }

        [Test]
        public void RepeatedQuestionsDoNotGetTheSameSentenceTwiceInARow()
        {
            var w = new TestWorld();
            Conversation c = w.Talk("elif");
            c.Begin();
            string last = "";
            int repeats = 0;
            for (int i = 0; i < 6; i++)
            {
                string id = c.Say("teşekkür ederim").LineId;
                if (id == last) repeats++;
                last = id;
            }
            Assert.LessOrEqual(repeats, 2);
        }

        [Test]
        public void ThreatsHurtTrustAndAreBroughtUpLater()
        {
            var w = new TestWorld();
            Conversation c = w.Talk("elif");
            c.Begin();
            float before = w.Elif.ToPlayer.Trust;
            c.Say("Söyle yoksa pişman olursun, canını yakarım");
            Assert.Less(w.Elif.ToPlayer.Trust, before);
            c.End();

            w.World.Advance(200);
            bool mentioned = false;
            for (int visit = 0; visit < 4 && !mentioned; visit++)
            {
                Conversation later = w.Talk("elif");
                later.Begin();
                foreach (string q in new[] { "Nasılsın?", "Tuz ne?", "Kerem kim?", "Hasan nasıl?", "teşekkürler", "Nermin kim?" })
                    mentioned |= later.Say(q)?.Includes("elif.ani.tehdit") ?? false;
                later.End();
                w.World.Advance(60);
            }
            Assert.IsTrue(mentioned, "Elif tehdidi bir daha hiç anmadı");
        }

        [Test]
        public void LyingToElifIsCaughtWhenSheAlreadyKnows()
        {
            var w = new TestWorld();
            w.Story.ReadEngram(1, w.World.Now);
            w.Elif.LearnFact("kayit.1.okundu", true, w.World.Now);
            Conversation c = w.Talk("elif");
            c.Begin();
            float before = w.Elif.ToPlayer.Trust;
            Utterance u = c.Say("Kristal nedir?");
            PlayerReply lie = u.Replies.Single(r => r.Claim == "kayit.1.okundu=false");
            Utterance caught = c.Choose(lie);
            Assert.AreEqual("elif.yalan", caught.LineId);
            Assert.Less(w.Elif.ToPlayer.Trust, before);
        }

        [Test]
        public void HonestyIsRewarded()
        {
            var w = new TestWorld();
            w.Story.ReadEngram(1, w.World.Now);
            Conversation c = w.Talk("elif");
            c.Begin();
            float before = w.Elif.ToPlayer.Trust;
            Utterance u = c.Say("Kristal nedir?");
            Utterance answer = c.Choose(u.Replies.Single(r => r.Claim == "kayit.1.okundu=true"));
            StringAssert.StartsWith("elif.kayit.itiraf", answer.LineId);
            Assert.Greater(w.Elif.ToPlayer.Trust, before);
        }

        [Test]
        public void TellingYankiHerNameRestoresIt()
        {
            var w = new TestWorld();
            w.World.PlayerPlace = "b1_hasan";
            Conversation c = w.Talk("yanki");
            Assert.IsTrue(w.Story.YankiKnows(1));
            w.Story.ReadEngram(1, w.World.Now);
            Assert.IsFalse(w.Story.YankiKnows(1));
            c.Begin();
            Utterance u = c.Say("Sana bir şey anlatayım, bir isim var");
            StringAssert.StartsWith("yanki.isim.anlatildi", u.LineId);
            Assert.IsTrue(w.Story.Engram(1).Told);
            Assert.IsTrue(w.Story.YankiKnows(1));
            Assert.IsTrue(w.Yanki.Memory.Records.Any(r => r.Kind == EventKind.ToldMemory && r.Pinned));
        }

        [Test]
        public void SayingGoodbyeEndsTheConversation()
        {
            var w = new TestWorld();
            Conversation c = w.Talk("hasan");
            c.Begin();
            Assert.IsTrue(w.Hasan.InConversation);
            StringAssert.StartsWith("hasan.veda", c.Say("Gitmem lazım, görüşürüz").LineId);
            Assert.IsTrue(c.Ended);
            Assert.IsFalse(w.Hasan.InConversation);
            Assert.IsNull(c.Say("hâlâ orada mısın"));
        }

        [Test]
        public void DistrustReducesEyeContact()
        {
            var w = new TestWorld();
            Conversation c = w.Talk("elif");
            c.Begin();
            float friendly = c.Say("Tuz ne?").EyeContact;
            w.Elif.ToPlayer.Trust = 0.05f;
            for (int i = 0; i < 4; i++) w.Elif.Emotions.Stimulate(Emotion.Suspicion, 0.9f);
            w.Elif.Emotions.Tick(5f);
            Assert.Less(c.Say("Saat ne?").EyeContact, friendly - 0.2f);
        }

        /// <summary>Drives long random conversations and fails on any exception, empty line or missing answer.</summary>
        [Test]
        public void HundredsOfRandomTurnsNeverBreak()
        {
            string[] typed = { "Merhaba", "YANKI kim?", "peki neden?", "Bunu bana neden söylemedin?", "aptal", "özür dilerim", "Deniz nerede", "kod ne", "???", "o", "evet", "hayır", "söz veriyorum", "sana bir şey anlatayım", "saat kaç", "ninni", "" };
            foreach (string who in GameContent.Speakers)
            {
                var w = new TestWorld(99);
                w.World.PlayerPlace = "b1_koridor";
                w.Story.ReadEngram(1, w.World.Now);
                var rng = new Rng(5);
                for (int talk = 0; talk < 30; talk++)
                {
                    Conversation c = w.Talk(who);
                    Utterance u = c.Begin();
                    for (int turn = 0; turn < 12 && !c.Ended; turn++)
                    {
                        Assert.IsNotNull(u);
                        Assert.IsNotEmpty(u.Text);
                        u = u.Replies.Count > 0 && rng.Chance(0.5f) ? c.Choose(u.Replies[rng.Range(0, u.Replies.Count)]) : c.Say(typed[rng.Range(0, typed.Length)]);
                        w.World.Tick(5f);
                    }
                    c.End();
                    w.World.Advance(20);
                }
            }
        }
    }
}
