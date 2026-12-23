using System;
using System.IO;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;

namespace WinterDesktopPets
{
    // Coordinates match the 192 × 208 sprite cell. Draw the clothes above the
    // sprite so each character keeps its original frames and interactions.
    sealed class PetWinterOutfit : FrameworkElement
    {
        static readonly Drawing beanie = DrawBeanie();
        static readonly Scarf redScarf = new Scarf("#B83147", "#7F2039", "#F48B95", "#FFF1DD");
        static readonly Scarf blueScarf = new Scarf("#77C5EB", "#3274A3", "#C5EEFF", "#E5FAFF");
        static readonly int[] strideSway = { 10, 16, 22, 15, 9, 15, 22, 15 };

        readonly PetOutfitMotion motion;
        readonly int actionRow;
        readonly string savePath;
        readonly double spriteHeight;
        int hat;
        int scarf;
        int row;
        int column;

        public PetWinterOutfit(PetdexPet pet, double spriteHeight, string outfitDirectory)
        {
            actionRow = pet.ActionRow;
            switch (pet.Kind)
            {
                case PetKind.Usagi: motion = PetOutfitMotion.Usagi; break;
                case PetKind.SpinCat: motion = PetOutfitMotion.Cat; break;
                case PetKind.Nailong: motion = PetOutfitMotion.Nailong; break;
                default: motion = PetOutfitMotion.Lulu; break;
            }
            this.spriteHeight = spriteHeight;
            IsHitTestVisible = false;
            if (outfitDirectory == null) return;
            savePath = Path.Combine(outfitDirectory, pet.Slug + ".txt");
            try
            {
                var values = File.ReadAllText(savePath).Split(',');
                int stored;
                if (values.Length == 2 && int.TryParse(values[0], out stored) && stored == 1) hat = stored;
                if (values.Length == 2 && int.TryParse(values[1], out stored) && (stored == 1 || stored == 2)) scarf = stored;
            }
            catch (IOException) { }
            catch (UnauthorizedAccessException) { }
        }

        public MenuItem CreateMenu()
        {
            var options = new MenuItem { Header = "冬季装饰" };
            options.Items.Add(CreateChoices("帽子", new[] { "不戴帽子", "红白针织帽" }, () => hat, value => hat = value));
            options.Items.Add(CreateChoices("围巾", new[] { "不戴围巾", "莓红围巾", "冰蓝围巾" }, () => scarf, value => scarf = value));
            return options;
        }

        MenuItem CreateChoices(string title, string[] names, Func<int> selected, Action<int> select)
        {
            var group = new MenuItem { Header = title };
            for (int index = 0; index < names.Length; index++)
            {
                int choice = index;
                var item = new MenuItem { Header = names[index], IsCheckable = true, IsChecked = selected() == index };
                item.Click += (sender, args) => {
                    select(choice);
                    for (int sibling = 0; sibling < group.Items.Count; sibling++)
                        ((MenuItem)group.Items[sibling]).IsChecked = sibling == choice;
                    InvalidateVisual();
                    Save();
                };
                group.Items.Add(item);
            }
            return group;
        }

        public void SetFrame(int nextRow, int nextColumn)
        {
            if (row == nextRow && column == nextColumn) return;
            row = nextRow;
            column = nextColumn;
            if (hat != 0 || scarf != 0) InvalidateVisual();
        }

        void Save()
        {
            if (savePath == null) return;
            var temporary = savePath + "." + Guid.NewGuid().ToString("N") + ".tmp";
            try
            {
                Directory.CreateDirectory(Path.GetDirectoryName(savePath));
                try
                {
                    File.WriteAllText(temporary, hat + "," + scarf);
                    if (File.Exists(savePath)) File.Replace(temporary, savePath, null);
                    else File.Move(temporary, savePath);
                }
                finally { File.Delete(temporary); }
            }
            catch (IOException) { }
            catch (UnauthorizedAccessException) { }
        }

        protected override void OnRender(DrawingContext context)
        {
            if (hat == 0 && scarf == 0) return;
            double scale = spriteHeight / 208;
            context.PushTransform(new MatrixTransform(scale, 0, 0, scale,
                (ActualWidth - 192 * scale) / 2, ActualHeight - spriteHeight));

            var pose = motion.At(row, column, actionRow);
            if (scarf != 0) DrawScarf(context, scarf == 1 ? redScarf : blueScarf, pose);
            if (hat != 0)
            {
                context.PushTransform(Placement(pose.Crown, motion.HatScale * pose.Width,
                    motion.HatScale * motion.HatHeight, pose.Tilt));
                context.DrawDrawing(beanie);
                context.Pop();
            }
            context.Pop();
        }

        void DrawScarf(DrawingContext context, Scarf design, PetOutfitPose pose)
        {
            bool walking = row == 1 || row == 2;
            bool rear = pose.Facing == 2;
            double side = pose.Facing == 1 ? -1 : 1;
            context.PushTransform(Placement(pose.Collar, motion.ScarfScale * pose.Width * side,
                motion.ScarfScale, pose.Tilt * .55));
            if (!rear)
            {
                double swing = walking ? -strideSway[column] : pose.Tilt * side * .8;
                // Tuck the loose end up when the character lands close to the ground.
                double tailHeight = Math.Min(1, (203 - pose.Collar.Y) / (48 * motion.ScarfScale));
                var tail = Matrix.Identity;
                tail.ScaleAt(1, tailHeight, 22, 9);
                tail.RotateAt(swing - (1 - tailHeight) * 35, 22, 9);
                context.PushTransform(new MatrixTransform(tail));
                context.DrawDrawing(design.Tail);
                context.Pop();
            }
            context.DrawDrawing(design.Wrap);
            if (!rear) context.DrawDrawing(design.Knot);
            context.Pop();
        }

        static Transform Placement(Point point, double width, double height, double tilt)
        {
            var matrix = new Matrix(width, 0, 0, height, 0, 0);
            matrix.Rotate(tilt);
            matrix.Translate(point.X, point.Y);
            return new MatrixTransform(matrix);
        }

        static SolidColorBrush ColorBrush(string value)
        {
            return new SolidColorBrush((Color)ColorConverter.ConvertFromString(value));
        }

        static Drawing DrawBeanie()
        {
            var drawing = new DrawingGroup();
            var outline = new Pen(ColorBrush("#77213B"), 2.4);
            var cream = ColorBrush("#FFF3E4");
            var red = new LinearGradientBrush((Color)ColorConverter.ConvertFromString("#EF6272"),
                (Color)ColorConverter.ConvertFromString("#B62448"), 95);
            using (var c = drawing.Open())
            {
                c.DrawGeometry(red, outline, Geometry.Parse("M -34,-3 C -33,-42 -21,-56 0,-56 C 22,-56 33,-39 34,-3 Z"));
                var knit = new Pen(ColorBrush("#F78992"), 1.7) { StartLineCap = PenLineCap.Round, EndLineCap = PenLineCap.Round };
                for (int x = -18; x <= 18; x += 9)
                    c.DrawGeometry(null, knit, Geometry.Parse("M " + x + ",-35 l 3,5 -2,5"));
                c.DrawRoundedRectangle(cream, outline, new Rect(-38, -11, 76, 17), 7, 7);
                var rib = new Pen(ColorBrush("#E7A3A4"), 1.2);
                for (int x = -27; x <= 27; x += 9)
                    c.DrawLine(rib, new Point(x, -7), new Point(x, 1));
                c.DrawEllipse(cream, outline, new Point(3, -56), 10, 9);
                c.DrawEllipse(Brushes.White, null, new Point(0, -59), 3.5, 2.5);
            }
            drawing.Freeze();
            return drawing;
        }

        sealed class Scarf
        {
            public readonly DrawingGroup Tail = new DrawingGroup();
            public readonly DrawingGroup Wrap = new DrawingGroup();
            public readonly GeometryDrawing Knot;

            public Scarf(string baseColor, string edge, string highlight, string stripe)
            {
                var outline = new Pen(ColorBrush(edge), 2.4);
                var fabric = ColorBrush(baseColor);
                var stitch = new Pen(ColorBrush(stripe), 2.0);
                using (var c = Tail.Open())
                {
                    c.DrawGeometry(fabric, outline, Geometry.Parse("M 23,4 Q 38,12 36,40 L 23,43 Q 25,24 14,11 Z"));
                    for (int x = 24; x <= 35; x += 4)
                        c.DrawLine(outline, new Point(x, 39), new Point(x - 1, 47));
                }
                using (var c = Wrap.Open())
                {
                    c.DrawGeometry(fabric, outline, Geometry.Parse("M -44,-9 Q 0,2 44,-9 L 43,7 Q 0,20 -43,7 Z"));
                    c.DrawGeometry(null, stitch, Geometry.Parse("M -39,-4 Q 0,7 39,-4 M -39,2 Q 0,13 39,2"));
                }
                Knot = new GeometryDrawing(ColorBrush(highlight), outline, new EllipseGeometry(new Point(22, 9), 9, 8));
                Tail.Freeze();
                Wrap.Freeze();
                Knot.Freeze();
            }
        }
    }
}
