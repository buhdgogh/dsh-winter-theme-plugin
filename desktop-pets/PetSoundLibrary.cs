using System;
using System.IO;
using System.Linq;

namespace WinterDesktopPets
{
    sealed class PetSoundLibrary
    {
        readonly string directory;
        string[] files = new string[0];
        int next;

        public PetSoundLibrary(string directory)
        {
            this.directory = directory;
            try { Reload(); }
            catch (IOException) { }
            catch (UnauthorizedAccessException) { }
        }

        static bool IsSupported(string path)
        {
            var extension = Path.GetExtension(path);
            return string.Equals(extension, ".wav", StringComparison.OrdinalIgnoreCase)
                || string.Equals(extension, ".mp3", StringComparison.OrdinalIgnoreCase);
        }

        string[] ReadFiles()
        {
            return Directory.Exists(directory)
                ? Directory.GetFiles(directory).Where(IsSupported).OrderBy(path => path, StringComparer.Ordinal).ToArray()
                : new string[0];
        }

        public void Reload()
        {
            files = ReadFiles();
            next = 0;
        }

        public string TakeNext()
        {
            if (files.Length == 0) return null;
            var file = files[next];
            next = (next + 1) % files.Length;
            return file;
        }

        public void Clear()
        {
            try
            {
                foreach (var path in ReadFiles()) File.Delete(path);
            }
            finally { Reload(); }
        }
    }
}
