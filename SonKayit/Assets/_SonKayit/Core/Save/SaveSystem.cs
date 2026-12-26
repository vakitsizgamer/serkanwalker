using System;
using System.Collections.Generic;
using System.IO;
using System.Security.Cryptography;
using System.Text;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;

namespace SonKayit.Core
{
    public sealed class PlayerSnapshot
    {
        public string Scene = "";
        public float X, Y, Z, Yaw;
        public List<string> Items = new List<string>();
        public List<string> Examined = new List<string>();
    }

    public sealed class SaveGame
    {
        public const int CurrentVersion = 1;
        public int Version = CurrentVersion;
        public string SavedAtUtc = "";
        public double PlaySeconds;
        public string PlaceName = "";
        public PlayerSnapshot Player = new PlayerSnapshot();
        public StoryData Story = StoryState.NewGame();
        public WorldState World = new WorldState();
    }

    public enum LoadStatus { Ok, NotFound, RecoveredFromBackup, Corrupt, FromNewerVersion }

    public interface ISaveStorage
    {
        bool Exists(string name);
        string Read(string name);
        /// <summary>Must replace the file in one step, so a crash or a flat battery can never leave half a save.</summary>
        void WriteAtomic(string name, string content);
        void Delete(string name);
    }

    public sealed class FileSaveStorage : ISaveStorage
    {
        private readonly string _folder;
        public FileSaveStorage(string folder) { _folder = folder; Directory.CreateDirectory(folder); }
        private string PathOf(string name) => Path.Combine(_folder, name);
        public bool Exists(string name) => File.Exists(PathOf(name));
        public string Read(string name) => File.ReadAllText(PathOf(name), Encoding.UTF8);
        public void Delete(string name) => File.Delete(PathOf(name));

        public void WriteAtomic(string name, string content)
        {
            string target = PathOf(name), temp = target + ".tmp";
            using (var stream = new FileStream(temp, FileMode.Create, FileAccess.Write, FileShare.None))
            {
                byte[] bytes = Encoding.UTF8.GetBytes(content);
                stream.Write(bytes, 0, bytes.Length);
                stream.Flush(true);
            }
            if (File.Exists(target)) File.Replace(temp, target, null);
            else File.Move(temp, target);
        }
    }

    /// <summary>
    /// Versioned saves with a checksum and one backup per slot. The checksum detects damage; it is not meant to stop cheating.
    /// </summary>
    public sealed class SaveSystem
    {
        private static readonly JsonSerializerSettings Settings = new JsonSerializerSettings
        {
            NullValueHandling = NullValueHandling.Ignore,
            FloatFormatHandling = FloatFormatHandling.Symbol,
            Culture = System.Globalization.CultureInfo.InvariantCulture
        };

        private readonly ISaveStorage _storage;
        /// <summary>Migration i turns a version i save into version i + 1.</summary>
        private readonly Dictionary<int, Action<JObject>> _migrations;

        public SaveSystem(ISaveStorage storage, Dictionary<int, Action<JObject>> migrations = null)
        {
            _storage = storage;
            _migrations = migrations ?? new Dictionary<int, Action<JObject>>();
        }

        public void Save(string slot, SaveGame game)
        {
            string body = JsonConvert.SerializeObject(game, Settings);
            string file = Checksum(body) + "\n" + body;
            string name = slot + ".kayit";
            if (_storage.Exists(name) && TryParse(_storage.Read(name), out _, out _)) _storage.WriteAtomic(slot + ".yedek", _storage.Read(name));
            _storage.WriteAtomic(name, file);
        }

        public (LoadStatus status, SaveGame game) Load(string slot)
        {
            string main = slot + ".kayit", backup = slot + ".yedek";
            if (!_storage.Exists(main) && !_storage.Exists(backup)) return (LoadStatus.NotFound, null);
            SaveGame game;
            if (_storage.Exists(main))
            {
                if (TryParse(_storage.Read(main), out game, out bool newer)) return (LoadStatus.Ok, game);
                if (newer) return (LoadStatus.FromNewerVersion, null);
            }
            if (_storage.Exists(backup) && TryParse(_storage.Read(backup), out game, out _)) return (LoadStatus.RecoveredFromBackup, game);
            return (LoadStatus.Corrupt, null);
        }

        public bool HasSave(string slot) => _storage.Exists(slot + ".kayit") || _storage.Exists(slot + ".yedek");

        private bool TryParse(string file, out SaveGame game, out bool newer)
        {
            game = null;
            newer = false;
            int split = file.IndexOf('\n');
            if (split <= 0) return false;
            string body = file.Substring(split + 1);
            if (file.Substring(0, split) != Checksum(body)) return false;
            try
            {
                JObject json;
                using (var reader = new JsonTextReader(new StringReader(body)) { DateParseHandling = DateParseHandling.None })
                    json = JObject.Load(reader);
                int version = json.Value<int>("Version");
                if (version > SaveGame.CurrentVersion) { newer = true; return false; }
                for (; version < SaveGame.CurrentVersion; version++)
                {
                    if (!_migrations.TryGetValue(version, out Action<JObject> migrate)) return false;
                    migrate(json);
                    json["Version"] = version + 1;
                }
                // Lists that have default contents must be replaced, not appended to.
                game = json.ToObject<SaveGame>(JsonSerializer.Create(new JsonSerializerSettings { ObjectCreationHandling = ObjectCreationHandling.Replace }));
                return game != null;
            }
            catch (JsonException) { return false; }
        }

        private static string Checksum(string body)
        {
            using (SHA256 sha = SHA256.Create())
                return BitConverter.ToString(sha.ComputeHash(Encoding.UTF8.GetBytes(body))).Replace("-", "").ToLowerInvariant();
        }
    }
}
