using System;
using System.Threading;
using System.Threading.Tasks;
using Newtonsoft.Json;
using SonKayit.Core;
using UnityEngine;
using UnityEngine.Networking;

namespace SonKayit
{
    /// <summary>
    /// Talks to a relay server run by the developer. The relay holds the model vendor's key; this program never sees one.
    /// Off unless an address is set in Resources/Veri/baglanti.json and the player turns the option on.
    /// </summary>
    public sealed class HttpRemoteDialogue : IRemoteDialogue
    {
        private readonly string _url;
        public HttpRemoteDialogue(string url) => _url = url;

        private sealed class Reply { public string Text = ""; }
        private sealed class Endpoint { public string DialogueUrl = ""; }

        /// <summary>Returns null when no relay is configured.</summary>
        public static HttpRemoteDialogue FromConfig()
        {
            var file = Resources.Load<TextAsset>("Veri/baglanti");
            string url = file == null ? "" : JsonConvert.DeserializeObject<Endpoint>(file.text)?.DialogueUrl ?? "";
            return url.StartsWith("https://", StringComparison.Ordinal) ? new HttpRemoteDialogue(url) : null;
        }

        public async Task<string> CompleteAsync(RemoteDialogueRequest request, CancellationToken cancel)
        {
            using UnityWebRequest web = UnityWebRequest.Post(_url, JsonConvert.SerializeObject(request), "application/json");
            web.timeout = 5;
            using CancellationTokenRegistration _ = cancel.Register(web.Abort);
            await web.SendWebRequest();
            cancel.ThrowIfCancellationRequested();
            if (web.result != UnityWebRequest.Result.Success) throw new InvalidOperationException("Sunucu yanıtı: " + web.responseCode);
            return JsonConvert.DeserializeObject<Reply>(web.downloadHandler.text)?.Text ?? "";
        }
    }
}
