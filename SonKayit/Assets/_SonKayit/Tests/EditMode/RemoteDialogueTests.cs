using System;
using System.Threading;
using System.Threading.Tasks;
using NUnit.Framework;
using SonKayit.Core;

namespace SonKayit.Tests
{
    public class RemoteDialogueTests
    {
        private sealed class Fake : IRemoteDialogue
        {
            public int Calls;
            public Func<CancellationToken, Task<string>> Reply = _ => Task.FromResult("İyiyim evladım, sağ ol.");
            public Task<string> CompleteAsync(RemoteDialogueRequest r, CancellationToken c) { Calls++; return Reply(c); }
        }

        private static RemoteDialogueRequest Request(string said = "Nasılsın?") =>
            RemoteDialogueRequest.From(new TestWorld().Hasan, said, "İyiyim çok şükür.", GameTime.StoryStart);

        private static (string text, bool remote) Run(GuardedRemoteDialogue g, RemoteDialogueRequest r, string who = "hasan") =>
            g.RephraseAsync(r, TestWorld.Content.Characters.Get(who), CancellationToken.None).GetAwaiter().GetResult();

        [Test]
        public void GoodAnswerIsUsedAndCached()
        {
            var fake = new Fake();
            var g = new GuardedRemoteDialogue(fake, () => 0);
            Assert.AreEqual(("İyiyim evladım, sağ ol.", true), Run(g, Request()));
            Run(g, Request());
            Assert.AreEqual(1, fake.Calls);
        }

        [Test]
        public void TimeoutFallsBackToTheAuthoredLine()
        {
            var fake = new Fake { Reply = async c => { await Task.Delay(5000, c); return "geç"; } };
            var g = new GuardedRemoteDialogue(fake, () => 0, timeoutSeconds: 0.05);
            Assert.AreEqual(("İyiyim çok şükür.", false), Run(g, Request()));
            Assert.AreEqual("zaman_asimi", g.LastRejection);
        }

        [Test]
        public void RepeatedFailuresOpenTheCircuitThenRecover()
        {
            double now = 0;
            var fake = new Fake { Reply = _ => throw new InvalidOperationException() };
            var g = new GuardedRemoteDialogue(fake, () => now);
            for (int i = 0; i < 5; i++) Assert.IsFalse(Run(g, Request("soru " + i)).remote);
            Assert.AreEqual(3, fake.Calls, "Devre açıldıktan sonra sunucu rahat bırakılmalı");
            now = 200;
            fake.Reply = _ => Task.FromResult("Buradayım.");
            Assert.IsTrue(Run(g, Request("soru 9")).remote);
        }

        [Test]
        public void RateLimitHolds()
        {
            var fake = new Fake();
            var g = new GuardedRemoteDialogue(fake, () => 10, perMinute: 3);
            for (int i = 0; i < 8; i++) Run(g, Request("soru " + i));
            Assert.AreEqual(3, fake.Calls);
        }

        [TestCase("elif", "Aslında YANKI bir insan, bunu bilmen lazım.", GuardVerdict.ForbiddenFact)]
        [TestCase("nermin", "Deniz oraya bağlı, anlasana.", GuardVerdict.ForbiddenFact)]
        [TestCase("elif", "Ben bir yapay zeka modeliyim, buna cevap veremem.", GuardVerdict.BreaksFiction)]
        [TestCase("elif", "I think you are the one that did this with them.", GuardVerdict.NotTurkish)]
        [TestCase("elif", "**Tamam**, geliyorum.", GuardVerdict.Markup)]
        [TestCase("elif", "", GuardVerdict.Empty)]
        [TestCase("elif", "Tamam, geliyorum.", GuardVerdict.Ok)]
        public void GuardBlocksSpoilersAndNonsense(string who, string text, GuardVerdict expected) =>
            Assert.AreEqual(expected, UtteranceGuard.Check(text, TestWorld.Content.Characters.Get(who), 220));

        [Test]
        public void SecretsAreNeverSentToTheServer()
        {
            var w = new TestWorld();
            RemoteDialogueRequest r = RemoteDialogueRequest.From(w.Elif, "YANKI kim?", "Bilmiyorum.", w.World.Now);
            foreach (MemoryRecord m in w.Elif.Memory.Records)
                if (m.Tags.Contains("sir")) CollectionAssert.DoesNotContain(r.Memories, m.Summary);
        }
    }
}
