using System;
using System.IO;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Media.Imaging;

namespace WinterDesktopPets
{
    sealed class PetdexPet
    {
        public static readonly PetdexPet[] Featured = {
            new PetdexPet(PetKind.Lulu, "噜噜", "lulu-capybara-2", "lulu-capybara-9f9107636ecc", 24, 3),
            new PetdexPet(PetKind.Usagi, "乌萨其", "usagi", "usagi-4e4254c223e6", 28, 4),
            new PetdexPet(PetKind.SpinCat, "OIIAI 转圈猫", "oiiai", "oiiai-23a48c92c83c", 28, 7),
            new PetdexPet(PetKind.Nailong, "奶蛙", "nailong-7", "nailong-e27bab24fb0d", 25, 4),
        };

        const int DownloadLimit = 12 * 1024 * 1024;
        static readonly HttpClient http = new HttpClient(new HttpClientHandler { AllowAutoRedirect = false }) {
            Timeout = TimeSpan.FromSeconds(20),
        };
        public readonly PetKind Kind;
        public readonly string Title;
        public readonly string Slug;
        public readonly double Speed;
        public readonly int ActionRow;
        readonly Uri source;

        PetdexPet(PetKind kind, string title, string slug, string path, double speed, int actionRow)
        {
            Kind = kind; Title = title; Slug = slug; Speed = speed; ActionRow = actionRow;
            source = new Uri("https://assets.petdex.dev/pets/" + path + "/sprite.webp");
        }

        string CacheDirectory
        {
            get { return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "WinterDesktopPets", "Petdex", Slug); }
        }

        public PetdexAtlas FindLocal(string testRoot = null)
        {
            var home = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
            var roots = testRoot == null
                ? new[] { CacheDirectory, Path.Combine(home, ".petdex", "pets", Slug), Path.Combine(home, ".codex", "pets", Slug) }
                : new[] { Path.Combine(testRoot, Slug) };
            foreach (var root in roots)
            foreach (var file in new[] { "spritesheet.png", "spritesheet.webp" })
            {
                var path = Path.Combine(root, file);
                if (!File.Exists(path)) continue;
                try
                {
                    using (var stream = File.OpenRead(path))
                        if (stream.Length <= DownloadLimit) return new PetdexAtlas(stream, ActionRow);
                }
                catch (Exception error) { if (!IsAssetError(error)) throw; }
            }
            return null;
        }

        internal static bool IsAssetError(Exception error)
        {
            return error is IOException || error is FileFormatException || error is NotSupportedException || error is UnauthorizedAccessException;
        }

        public async Task<PetdexAtlas> Download(CancellationToken cancellation)
        {
            using (var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellation))
            {
                timeout.CancelAfter(TimeSpan.FromSeconds(20));
                using (var response = await http.GetAsync(source, HttpCompletionOption.ResponseHeadersRead, timeout.Token).ConfigureAwait(false))
                {
                    response.EnsureSuccessStatusCode();
                    if (response.Content.Headers.ContentLength > DownloadLimit) throw new IOException("The pet atlas exceeds the download limit.");
                    using (var input = await response.Content.ReadAsStreamAsync().ConfigureAwait(false))
                    using (var data = new MemoryStream())
                    {
                        var buffer = new byte[8192];
                        int length;
                        while ((length = await input.ReadAsync(buffer, 0, buffer.Length, timeout.Token).ConfigureAwait(false)) != 0)
                        {
                            if (data.Length + length > DownloadLimit) throw new IOException("The pet atlas exceeds the download limit.");
                            data.Write(buffer, 0, length);
                        }
                        data.Position = 0;
                        var atlas = new PetdexAtlas(data, ActionRow);
                        cancellation.ThrowIfCancellationRequested();
                        Directory.CreateDirectory(CacheDirectory);
                        var destination = Path.Combine(CacheDirectory, "spritesheet.webp");
                        var temporary = Path.Combine(CacheDirectory, Guid.NewGuid().ToString("N") + ".tmp");
                        try
                        {
                            data.Position = 0;
                            using (var output = File.Create(temporary))
                                await data.CopyToAsync(output, 8192, cancellation).ConfigureAwait(false);
                            cancellation.ThrowIfCancellationRequested();
                            if (File.Exists(destination)) File.Replace(temporary, destination, null);
                            else File.Move(temporary, destination);
                        }
                        finally { File.Delete(temporary); }
                        return atlas;
                    }
                }
            }
        }
    }

    sealed class PetdexAtlas
    {
        static readonly int[][] Timings = {
            new[] { 1000 }, // Idle uses a single resting frame.
            new[] { 120, 120, 120, 120, 120, 120, 120, 220 },
            new[] { 120, 120, 120, 120, 120, 120, 120, 220 },
            new[] { 140, 140, 140, 280 },
            new[] { 140, 140, 140, 140, 280 },
            new[] { 140, 140, 140, 140, 140, 140, 140, 240 },
            new[] { 150, 150, 150, 150, 150, 260 },
            new[] { 120, 120, 120, 120, 120, 220 },
            new[] { 150, 150, 150, 150, 150, 280 },
        };
        static readonly int[] Durations = Array.ConvertAll(Timings, row => {
            int duration = 0;
            foreach (int time in row) duration += time;
            return duration;
        });
        readonly BitmapSource[][] frames = new BitmapSource[Timings.Length][];
        public readonly int ActionRow;

        public PetdexAtlas(Stream data, int actionRow)
        {
            var bitmap = BitmapDecoder.Create(data, BitmapCreateOptions.PreservePixelFormat, BitmapCacheOption.OnLoad).Frames[0];
            if (bitmap.PixelWidth != 1536 || (bitmap.PixelHeight != 1872 && bitmap.PixelHeight != 2288))
                throw new FileFormatException("Expected an 8-by-9 or 8-by-11 Petdex atlas with 192-by-208 cells.");
            bitmap.Freeze();
            for (int row = 0; row < Timings.Length; row++)
            {
                frames[row] = new BitmapSource[Timings[row].Length];
                for (int col = 0; col < frames[row].Length; col++)
                {
                    var frame = new CroppedBitmap(bitmap, new Int32Rect(col * 192, row * 208, 192, 208));
                    frame.Freeze();
                    frames[row][col] = frame;
                }
            }
            ActionRow = actionRow;
        }

        public static int Duration(int row) { return Durations[row]; }

        public BitmapSource Frame(int row, double elapsedMs, out int column)
        {
            column = 0;
            if (frames[row].Length == 1) return frames[row][0];
            var timeInLoop = elapsedMs % Durations[row];
            for (int col = 0; col < Timings[row].Length; col++)
            {
                timeInLoop -= Timings[row][col];
                if (timeInLoop < 0)
                {
                    column = col;
                    return frames[row][col];
                }
            }
            return frames[row][0];
        }
    }
}
