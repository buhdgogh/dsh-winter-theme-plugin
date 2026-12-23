using System;
using System.Diagnostics;
using System.IO;
using System.Media;
using System.Net.Http;
using System.Runtime.InteropServices;
using System.Threading;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Interop;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Threading;
using Forms = System.Windows.Forms;

namespace WinterDesktopPets
{
    enum PetKind { Usagi, Lulu, SpinCat, Nailong }

    static class Program
    {
        [DllImport("user32.dll")]
        static extern bool SetProcessDPIAware();

        [STAThread]
        static int Main(string[] args)
        {
            SetProcessDPIAware();
            var app = new Application { ShutdownMode = ShutdownMode.OnExplicitShutdown };
            if (args.Length == 1 && args[0] == "--smoke-test")
                return RunSmokeTest(app, null);
            if (args.Length == 2 && args[0] == "--smoke-test-petdex")
                return RunSmokeTest(app, args[1]);

            int parentId;
            var selected = (args.Length == 4 || args.Length == 6 && args[4] == "--audio-dir") && args[2] == "--pet"
                ? Array.Find(PetdexPet.Featured, pet => pet.Slug == args[3]) : null;
            if (selected == null || args[0] != "--dsh-parent" || !int.TryParse(args[1], out parentId) || parentId <= 0)
            {
                MessageBox.Show("请在 DSH 的冬日工作台中开启桌宠。", "冬日桌宠");
                return 0;
            }
            Process parent;
            try { parent = Process.GetProcessById(parentId); }
            catch (ArgumentException) { return 0; }

            using (parent)
            using (var desktop = new PetDesktop(selected, soundDirectory: args.Length == 6 ? args[5] : null))
            {
                int stopping = 0;
                Action stop = () => {
                    if (Interlocked.Exchange(ref stopping, 1) != 0) return;
                    app.Dispatcher.BeginInvoke(DispatcherPriority.Send, new Action(() => {
                        if (!app.Dispatcher.HasShutdownStarted) app.Shutdown();
                    }));
                };
                parent.Exited += (sender, eventArgs) => stop();
                try { parent.EnableRaisingEvents = true; }
                catch (InvalidOperationException) { return 0; }
                catch (System.ComponentModel.Win32Exception) { return 0; }
                if (parent.HasExited) return 0;

                // Workbench commands arrive on stdin. EOF or parent exit closes the pet.
                var pipeWatcher = new Thread(() => {
                    try
                    {
                        using (var input = new StreamReader(Console.OpenStandardInput()))
                        {
                            string line;
                            while ((line = input.ReadLine()) != null)
                            {
                                var command = line;
                                app.Dispatcher.BeginInvoke(new Action(() => desktop.Command(command)));
                            }
                        }
                    }
                    catch (IOException) { }
                    stop();
                }) { IsBackground = true };
                pipeWatcher.Start();
                return app.Run();
            }
        }

        static int RunSmokeTest(Application app, string testRoot)
        {
            int result = 1;
            using (var desktop = new PetDesktop(PetdexPet.Featured[0], true))
            {
                app.Dispatcher.BeginInvoke(new Action(() =>
                {
                    try { result = desktop.Check(testRoot) ? 0 : 2; }
                    finally { app.Shutdown(result); }
                }), DispatcherPriority.ApplicationIdle);
                return app.Run();
            }
        }
    }

    sealed class PetDesktop : IDisposable
    {
        readonly PetdexPet selected;
        PetWindow pet;
        readonly CancellationTokenSource lifetime = new CancellationTokenSource();
        readonly DispatcherTimer clock;
        readonly Stopwatch time = Stopwatch.StartNew();
        readonly PetSounds sounds = new PetSounds();
        readonly PetSoundLibrary soundLibrary;
        readonly string outfitDirectory;
        TimeSpan lastTick;
        bool loading;
        bool walking;
        bool sound = true;

        public PetDesktop(PetdexPet selected, bool testing = false, string soundDirectory = null)
        {
            this.selected = selected;
            soundDirectory = soundDirectory ?? Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "WinterDesktopPets", "ClickSounds");
            soundLibrary = new PetSoundLibrary(soundDirectory);
            outfitDirectory = Path.Combine(Path.GetDirectoryName(soundDirectory), "Outfits");

            clock = new DispatcherTimer { Interval = TimeSpan.FromMilliseconds(32) };
            clock.Tick += (sender, args) => {
                var now = time.Elapsed;
                var step = Math.Min((now - lastTick).TotalSeconds, 0.08);
                lastTick = now;
                if (pet != null) pet.Advance(step, walking);
            };
            clock.Start();
            if (!testing)
                Dispatcher.CurrentDispatcher.BeginInvoke(new Action(async () => await LoadSelectedPet()), DispatcherPriority.Background);
        }

        async Task LoadSelectedPet()
        {
            if (lifetime.IsCancellationRequested || pet != null || loading) return;
            loading = true;
            Report("loading");
            var cancellation = lifetime.Token;
            try
            {
                var atlas = await Task.Run(() => selected.FindLocal(), cancellation);
                if (atlas == null) atlas = await selected.Download(cancellation);
                if (cancellation.IsCancellationRequested) return;
                pet = new PetWindow(selected, atlas, Play, outfitDirectory);
                pet.Place();
                pet.Show();
                Report("ready");
            }
            catch (Exception error)
            {
                if (!(error is OperationCanceledException) && !PetdexPet.IsAssetError(error) && !(error is HttpRequestException)) throw;
                if (!cancellation.IsCancellationRequested) Report("missing");
            }
            finally
            {
                loading = false;
            }
        }

        static void Report(string status)
        {
            try { Console.WriteLine(status); }
            catch (IOException) { /* The host can close its side of the pipe during shutdown. */ }
        }

        public async void Command(string command)
        {
            if (lifetime.IsCancellationRequested) return;
            var parts = command.Split(' ');
            if (parts.Length == 3 && parts[0] == "settings")
            {
                walking = parts[1] == "1";
                sound = parts[2] != "1";
                if (!sound) sounds.Stop();
                return;
            }
            switch (command)
            {
                case "retry": await LoadSelectedPet(); break;
                case "greet": Greet(); break;
                case "reload-audio":
                    try { soundLibrary.Reload(); }
                    catch (IOException) { }
                    catch (UnauthorizedAccessException) { }
                    break;
                case "clear-audio":
                    sounds.Stop();
                    try { soundLibrary.Clear(); Report("audio-cleared"); }
                    catch (IOException) { Report("audio-clear-failed"); }
                    catch (UnauthorizedAccessException) { Report("audio-clear-failed"); }
                    break;
            }
        }

        void Greet()
        {
            if (pet == null) return;
            if (!pet.IsVisible) pet.Show();
            pet.React(true);
        }

        void Play(PetKind kind) { if (sound) sounds.Play(kind, soundLibrary.TakeNext()); }

        internal bool Check(string testRoot)
        {
            if (testRoot == null) return pet == null && !walking;
            foreach (var spec in PetdexPet.Featured)
            {
                var atlas = spec.FindLocal(testRoot);
                if (atlas == null) return false;
                var sample = new PetWindow(spec, atlas, Play);
                try
                {
                    sample.Place();
                    var area = SystemParameters.WorkArea;
                    if (area.Width >= sample.Width + 16 && Math.Abs(area.Right - sample.Left - sample.Width - 16) > 0.1) return false;
                    sample.Show();
                    if (!sample.IsVisible || !sample.HasSprite || !sounds.HasClip(sample.Kind)) return false;
                    var outfitMenu = (MenuItem)sample.ContextMenu.Items[1];
                    var hatMenu = (MenuItem)outfitMenu.Items[0];
                    var scarfMenu = (MenuItem)outfitMenu.Items[1];
                    var beanie = (MenuItem)hatMenu.Items[1];
                    var blueScarf = (MenuItem)scarfMenu.Items[2];
                    beanie.RaiseEvent(new RoutedEventArgs(MenuItem.ClickEvent));
                    blueScarf.RaiseEvent(new RoutedEventArgs(MenuItem.ClickEvent));
                    if (!beanie.IsChecked || !blueScarf.IsChecked) return false;
                    ((MenuItem)hatMenu.Items[0]).RaiseEvent(new RoutedEventArgs(MenuItem.ClickEvent));
                    if (beanie.IsChecked || !blueScarf.IsChecked) return false;
                    beanie.RaiseEvent(new RoutedEventArgs(MenuItem.ClickEvent));
                    var resting = sample.Frame;
                    var position = new Point(sample.Left, sample.Top);
                    for (int tick = 0; tick < 320; tick++)
                    {
                        sample.Advance(0.032, walking);
                        if (!ReferenceEquals(sample.Frame, resting) || new Point(sample.Left, sample.Top) != position) return false;
                    }
                    sample.React(false);
                    if (!sample.IsReacting) return false;
                    var first = sample.Frame;
                    sample.Advance(0.25, false);
                    if (ReferenceEquals(sample.Frame, first)) return false;
                }
                finally { sample.Close(); }
            }
            return true;
        }

        public void Dispose()
        {
            lifetime.Cancel();
            clock.Stop();
            sounds.Dispose();
            lifetime.Dispose();
        }
    }

    sealed class PetWindow : Window
    {
        const double PetWidth = 116;
        const double PetHeight = 129;
        const double SpriteHeight = 97;
        const int ExtendedStyle = -20;
        const int NoActivate = 0x08000000;
        static readonly Random random = new Random();
        [DllImport("user32.dll", EntryPoint = "GetWindowLongW")]
        static extern int GetWindowLong(IntPtr window, int index);
        [DllImport("user32.dll", EntryPoint = "SetWindowLongW")]
        static extern int SetWindowLong(IntPtr window, int index, int value);
        readonly Image image;
        readonly PetWinterOutfit outfit;
        readonly Action<PetKind> play;
        readonly PetdexAtlas atlas;
        readonly double speed;
        IntPtr handle;
        Rect workArea;
        Point pressedAt;
        Point windowAtPress;
        bool pressed;
        bool dragged;
        int direction = 1;
        double timeToRest = 3;
        double timeToWalk = 2;
        double turnCooldown;
        DateTime reactionEnds;
        int atlasRow = -1;
        double atlasTimeMs;

        public PetKind Kind { get; private set; }
        public bool HasSprite { get { return image.Source != null; } }
        public ImageSource Frame { get { return image.Source; } }
        public bool IsReacting { get { return DateTime.UtcNow < reactionEnds; } }

        public PetWindow(PetdexPet spec, PetdexAtlas atlas, Action<PetKind> play, string outfitDirectory = null)
        {
            Kind = spec.Kind;
            Title = spec.Title;
            speed = spec.Speed;
            this.atlas = atlas;
            this.play = play;
            Width = PetWidth;
            Height = PetHeight;
            WindowStyle = WindowStyle.None;
            AllowsTransparency = true;
            Background = Brushes.Transparent;
            ShowActivated = false;
            ShowInTaskbar = false;
            Topmost = true;
            ResizeMode = ResizeMode.NoResize;
            image = new Image {
                Stretch = Stretch.Uniform, Width = 110, Height = SpriteHeight,
                HorizontalAlignment = HorizontalAlignment.Center, VerticalAlignment = VerticalAlignment.Bottom,
            };
            var root = new Grid();
            root.Children.Add(image);
            outfit = new PetWinterOutfit(spec, SpriteHeight, outfitDirectory);
            root.Children.Add(outfit);
            Content = root;
            Cursor = Cursors.Hand;
            SourceInitialized += (sender, args) => {
                handle = new WindowInteropHelper(this).Handle;
                SetWindowLong(handle, ExtendedStyle, GetWindowLong(handle, ExtendedStyle) | NoActivate);
            };
            MouseLeftButtonDown += BeginMove;
            MouseMove += MovePet;
            MouseLeftButtonUp += ReleasePet;
            LostMouseCapture += (sender, args) => { pressed = false; Cursor = Cursors.Hand; };
            var context = new ContextMenu();
            var perform = new MenuItem { Header = "做个动作" };
            perform.Click += (sender, args) => React(true);
            var hide = new MenuItem { Header = "让它休息（隐藏）" };
            hide.Click += (sender, args) => Hide();
            context.Items.Add(perform);
            context.Items.Add(outfit.CreateMenu());
            context.Items.Add(hide);
            ContextMenu = context;
            IsVisibleChanged += (sender, args) => { if (IsVisible && handle != IntPtr.Zero) KeepInWorkArea(); };
            AnimateSprite(0, 0);
        }

        void AnimateSprite(int row, double step)
        {
            if (atlasRow != row)
            {
                atlasRow = row;
                atlasTimeMs = 0;
            }
            else atlasTimeMs += step * 1000;
            int column;
            var next = atlas.Frame(row, atlasTimeMs, out column);
            if (!ReferenceEquals(image.Source, next)) image.Source = next;
            outfit.SetFrame(row, column);
        }

        public void Place()
        {
            var area = SystemParameters.WorkArea;
            Left = Math.Max(area.Left, area.Right - Width - 16);
            Top = Math.Max(area.Top, area.Bottom - Height - 4);
        }

        Point ScreenPoint(MouseEventArgs args)
        {
            var point = PointToScreen(args.GetPosition(this));
            return PresentationSource.FromVisual(this).CompositionTarget.TransformFromDevice.Transform(point);
        }

        void BeginMove(object sender, MouseButtonEventArgs args)
        {
            pressedAt = ScreenPoint(args);
            windowAtPress = new Point(Left, Top);
            dragged = false;
            pressed = CaptureMouse();
            args.Handled = pressed;
        }

        void MovePet(object sender, MouseEventArgs args)
        {
            if (!pressed || args.LeftButton != MouseButtonState.Pressed) return;
            var distance = ScreenPoint(args) - pressedAt;
            if (!dragged && distance.Length < 5) return;
            dragged = true;
            Cursor = Cursors.SizeAll;
            var next = windowAtPress.X + distance.X;
            if (next != Left) direction = next < Left ? -1 : 1;
            Left = next;
            Top = windowAtPress.Y + distance.Y;
        }

        void ReleasePet(object sender, MouseButtonEventArgs args)
        {
            if (!pressed) return;
            pressed = false;
            ReleaseMouseCapture();
            Cursor = Cursors.Hand;
            KeepInWorkArea();
            if (!dragged) React(true);
            else timeToWalk = 3;
            args.Handled = true;
        }

        void KeepInWorkArea()
        {
            if (handle == IntPtr.Zero) return;
            var area = Forms.Screen.FromHandle(handle).WorkingArea;
            var fromDevice = PresentationSource.FromVisual(this).CompositionTarget.TransformFromDevice;
            var origin = fromDevice.Transform(new Point(area.Left, area.Top));
            var end = fromDevice.Transform(new Point(area.Right, area.Bottom));
            workArea = new Rect(origin, end);
            Left = Limit(Left, workArea.Left, workArea.Right - Width);
            Top = Limit(Top, workArea.Top, workArea.Bottom - Height);
        }

        static double Limit(double value, double min, double max)
        {
            return Math.Max(min, Math.Min(value, max));
        }

        public void Advance(double step, bool walking)
        {
            if (!IsVisible) return;
            if (pressed) { AnimateSprite(dragged ? (direction > 0 ? 1 : 2) : 6, step); return; }
            turnCooldown -= step;
            if (turnCooldown <= 0)
            {
                KeepInWorkArea();
                turnCooldown = 1;
            }
            if (IsReacting) { AnimateSprite(atlas.ActionRow, step); return; }
            if (!walking || timeToWalk > 0)
            {
                if (walking) timeToWalk -= step;
                AnimateSprite(0, 0);
                return;
            }
            timeToRest -= step;
            if (timeToRest <= 0)
            {
                timeToWalk = 1 + random.NextDouble() * 3;
                timeToRest = 3 + random.NextDouble() * 5;
                if (random.Next(3) == 0) direction *= -1;
                return;
            }
            var next = Left + direction * step * speed;
            Left = Limit(next, workArea.Left, workArea.Right - Width);
            if (Left != next) direction *= -1;
            // The cat's walk rows turn its whole body. Pace those turns during automatic walks.
            AnimateSprite(direction > 0 ? 1 : 2, Kind == PetKind.SpinCat ? step * 0.5 : step);
        }

        public void React(bool audible)
        {
            timeToWalk = 1.6;
            reactionEnds = DateTime.UtcNow.AddMilliseconds(PetdexAtlas.Duration(atlas.ActionRow));
            atlasRow = -1;
            AnimateSprite(atlas.ActionRow, 0);
            if (audible) play(Kind);
        }
    }

    sealed class PetSounds : IDisposable
    {
        readonly MemoryStream[] clips;
        readonly SoundPlayer[] players;
        SoundPlayer current;
        MediaPlayer custom;

        public PetSounds()
        {
            // Short synthesized sounds. There is no playback during automatic walking.
            clips = new[] {
                Clip(new[] { 440.0, 620.0, 510.0, 740.0 }, 0.085, 0.015, 0.30),
                Clip(new[] { 320.0, 392.0 }, 0.15, 0.03, 0.10),
                Clip(new[] { 505.0, 380.0, 505.0, 380.0 }, 0.075, 0.02, -0.23),
                Clip(new[] { 370.0, 430.0, 490.0 }, 0.08, 0.025, 0.27),
            };
            players = Array.ConvertAll(clips, clip => new SoundPlayer(clip));
        }

        internal bool HasClip(PetKind kind)
        {
            var player = players[(int)kind];
            player.Load();
            return player.IsLoadCompleted && clips[(int)kind].Length > 44;
        }

        public void Play(PetKind kind, string path)
        {
            Stop();
            if (path == null || !File.Exists(path))
            {
                PlayDefault(kind);
                return;
            }
            var player = new MediaPlayer();
            custom = player;
            player.MediaOpened += (sender, args) => {
                if (custom != player) return;
                if (player.HasAudio) player.Play();
                else
                {
                    Stop();
                    PlayDefault(kind);
                }
            };
            player.MediaEnded += (sender, args) => { if (custom == player) Stop(); };
            player.MediaFailed += (sender, args) => {
                if (custom != player) return;
                Stop();
                PlayDefault(kind);
            };
            player.Open(new Uri(path, UriKind.Absolute));
        }

        void PlayDefault(PetKind kind)
        {
            current = players[(int)kind];
            try { current.Play(); }
            catch (InvalidOperationException) { current = null; }
        }

        public void Stop()
        {
            var player = custom;
            custom = null;
            if (player != null) player.Close();
            if (current != null) current.Stop();
            current = null;
        }

        static MemoryStream Clip(double[] notes, double noteLength, double gapLength, double bend)
        {
            const int sampleRate = 22050;
            int noteSamples = (int)(sampleRate * noteLength);
            int stride = noteSamples + (int)(sampleRate * gapLength);
            int bytes = notes.Length * stride * sizeof(short);
            var stream = new MemoryStream();
            var writer = new BinaryWriter(stream);
            writer.Write(0x46464952); writer.Write(36 + bytes); writer.Write(0x45564157); // RIFF / WAVE
            writer.Write(0x20746D66); writer.Write(16); writer.Write((short)1); writer.Write((short)1);
            writer.Write(sampleRate); writer.Write(sampleRate * 2); writer.Write((short)2); writer.Write((short)16);
            writer.Write(0x61746164); writer.Write(bytes); // data
            foreach (var note in notes)
            {
                for (int i = 0; i < stride; i++)
                {
                    double progress = i / (double)noteSamples;
                    if (progress >= 1) { writer.Write((short)0); continue; }
                    double phase = Math.PI * 2 * note * i / sampleRate * (1 + bend * progress / 2);
                    double envelope = Math.Min(1, progress * 18) * Math.Pow(1 - progress, 1.7);
                    writer.Write((short)((Math.Sin(phase) + 0.2 * Math.Sin(phase * 2)) * envelope * 4300));
                }
            }
            writer.Flush();
            stream.Position = 0;
            return stream;
        }

        public void Dispose()
        {
            Stop();
            foreach (var player in players) player.Dispose();
            foreach (var clip in clips) clip.Dispose();
        }
    }
}
