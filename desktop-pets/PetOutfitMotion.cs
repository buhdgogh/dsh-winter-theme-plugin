using System.Windows;

namespace WinterDesktopPets
{
    // Registration marks for the Petdex sprite cells used by the window.
    // Calibrate the crown and collar separately so costumes stay fitted when
    // the head tilts, the body squashes, or the character turns in profile.
    struct PetOutfitPose
    {
        public readonly Point Crown;
        public readonly Point Collar;
        public readonly int Tilt;
        public readonly double Width;
        public readonly int Facing;

        // Facing is -1 for left, 1 for right, and 2 for a rear view.
        public PetOutfitPose(int headX, int headY, int neckX, int neckY, int tilt = 0, double width = 1, int facing = 0)
        {
            Crown = new Point(headX, headY);
            Collar = new Point(neckX, neckY);
            Tilt = tilt;
            Width = width;
            Facing = facing;
        }

        public PetOutfitPose Mirror()
        {
            return new PetOutfitPose(192 - (int)Crown.X, (int)Crown.Y,
                192 - (int)Collar.X, (int)Collar.Y, -Tilt, Width, -Facing);
        }
    }

    sealed class PetOutfitMotion
    {
        public static readonly PetOutfitMotion Lulu = new PetOutfitMotion(1.08, 1, 1,
            new PetOutfitPose(96, 43, 96, 129),
            new[] {
                new PetOutfitPose(93, 42, 93, 125, 5, .92, 1), new PetOutfitPose(96, 40, 90, 126, 8, .92, 1),
                new PetOutfitPose(85, 40, 80, 124, 8, .92, 1), new PetOutfitPose(94, 42, 91, 125, 4, .92, 1),
                new PetOutfitPose(86, 42, 84, 126, 3, .92, 1), new PetOutfitPose(96, 41, 97, 125, 5, .92, 1),
                new PetOutfitPose(89, 41, 88, 126, 6, .92, 1), new PetOutfitPose(94, 42, 91, 125, 4, .92, 1),
            }, null,
            new[] {
                new PetOutfitPose(96, 43, 96, 129), new PetOutfitPose(93, 44, 96, 130, -4),
                new PetOutfitPose(89, 46, 97, 131, -9), new PetOutfitPose(96, 46, 96, 130),
                new PetOutfitPose(94, 45, 96, 130, -5), new PetOutfitPose(96, 43, 96, 129),
            }, new[] {
                new PetOutfitPose(96, 43, 96, 129), new PetOutfitPose(102, 43, 102, 129, -2),
                new PetOutfitPose(106, 43, 104, 128, 3), new PetOutfitPose(96, 43, 96, 129),
            });

        public static readonly PetOutfitMotion Usagi = new PetOutfitMotion(.92, .98, .57,
            new PetOutfitPose(97, 60, 97, 145),
            new[] {
                new PetOutfitPose(103, 59, 103, 145, -5, .93, 1), new PetOutfitPose(104, 58, 97, 143, -2, .93, 1),
                new PetOutfitPose(111, 57, 103, 143, -3, .93, 1), new PetOutfitPose(98, 58, 99, 144, -6, .93, 1),
                new PetOutfitPose(114, 58, 106, 148, -7, .93, 1), new PetOutfitPose(98, 58, 95, 144, -4, .93, 1),
                new PetOutfitPose(115, 58, 108, 145, -4, .93, 1), new PetOutfitPose(98, 58, 96, 144, -7, .93, 1),
            }, new[] {
                new PetOutfitPose(86, 58, 87, 145, 5, .93, -1), new PetOutfitPose(77, 58, 84, 145, 4, .93, -1),
                new PetOutfitPose(94, 58, 97, 144, 4, .93, -1), new PetOutfitPose(78, 58, 86, 148, 7, .93, -1),
                new PetOutfitPose(93, 59, 95, 145, 6, .93, -1), new PetOutfitPose(81, 57, 89, 143, 3, .93, -1),
                new PetOutfitPose(88, 56, 94, 142, 3, .93, -1), new PetOutfitPose(87, 58, 89, 144, 6, .93, -1),
            }, new[] {
                new PetOutfitPose(97, 59, 96, 144), new PetOutfitPose(96, 60, 96, 145),
                new PetOutfitPose(103, 60, 93, 147, 9), new PetOutfitPose(96, 60, 96, 144),
                new PetOutfitPose(87, 60, 99, 145, -8), new PetOutfitPose(96, 64, 96, 155, 0, 1.12),
            }, new[] {
                new PetOutfitPose(97, 68, 96, 177, 0, 1.2), new PetOutfitPose(97, 55, 96, 128, 0, .94),
                new PetOutfitPose(96, 56, 96, 137), new PetOutfitPose(96, 54, 96, 128, 0, .94),
                new PetOutfitPose(97, 68, 96, 177, 0, 1.2),
            });

        static readonly PetOutfitPose[] catTurn = {
            new PetOutfitPose(96, 42, 96, 121), new PetOutfitPose(132, 46, 128, 118, 5, .86, 1),
            new PetOutfitPose(145, 52, 136, 112, 12, .76, 1), new PetOutfitPose(96, 41, 96, 99, 0, 1, 2),
            new PetOutfitPose(47, 52, 56, 112, -12, .76, -1), new PetOutfitPose(60, 46, 64, 118, -5, .86, -1),
        };
        public static readonly PetOutfitMotion Cat = new PetOutfitMotion(.83, .79, 1,
            new PetOutfitPose(128, 43, 118, 125), catTurn,
            new[] { catTurn[0], catTurn[5], catTurn[4], catTurn[3], catTurn[2], catTurn[1] },
            null, catTurn);

        public static readonly PetOutfitMotion Nailong = new PetOutfitMotion(.65, .61, 1,
            new PetOutfitPose(95, 12, 93, 57),
            new[] {
                new PetOutfitPose(116, 12, 104, 55, 13, .84, 1), new PetOutfitPose(116, 12, 106, 55, 11, .84, 1),
                new PetOutfitPose(123, 13, 110, 57, 14, .84, 1), new PetOutfitPose(122, 12, 110, 56, 12, .84, 1),
                new PetOutfitPose(120, 12, 107, 56, 12, .84, 1), new PetOutfitPose(122, 13, 109, 55, 14, .84, 1),
                new PetOutfitPose(116, 12, 106, 55, 11, .84, 1), new PetOutfitPose(114, 13, 103, 55, 12, .84, 1),
            }, new[] {
                new PetOutfitPose(76, 12, 85, 56, -12, .84, -1), new PetOutfitPose(76, 12, 86, 55, -12, .84, -1),
                new PetOutfitPose(64, 13, 77, 57, -14, .84, -1), new PetOutfitPose(67, 12, 79, 56, -12, .84, -1),
                new PetOutfitPose(78, 13, 87, 56, -10, .84, -1), new PetOutfitPose(79, 13, 87, 56, -11, .84, -1),
                new PetOutfitPose(68, 13, 82, 56, -13, .84, -1), new PetOutfitPose(78, 13, 89, 55, -12, .84, -1),
            }, new[] {
                new PetOutfitPose(94, 12, 94, 57), new PetOutfitPose(81, 12, 88, 57, -8, .9, -1),
                new PetOutfitPose(103, 12, 100, 57, 3), new PetOutfitPose(94, 13, 92, 57, 7),
                new PetOutfitPose(100, 13, 100, 56, 6), new PetOutfitPose(91, 12, 91, 56, -3),
            }, new[] {
                new PetOutfitPose(83, 17, 92, 55, -13, .9, -1), new PetOutfitPose(118, 14, 106, 66, 15, .92, 1),
                new PetOutfitPose(124, 17, 110, 69, 16, .92, 1), new PetOutfitPose(109, 13, 101, 62, 9),
                new PetOutfitPose(72, 39, 81, 82, -16, .94, -1),
            });

        public readonly double HatScale;
        public readonly double ScarfScale;
        public readonly double HatHeight;
        readonly PetOutfitPose idle;
        readonly PetOutfitPose[] right;
        readonly PetOutfitPose[] left;
        readonly PetOutfitPose[] held;
        readonly PetOutfitPose[] action;

        PetOutfitMotion(double hatScale, double scarfScale, double hatHeight, PetOutfitPose idle,
            PetOutfitPose[] right, PetOutfitPose[] left, PetOutfitPose[] held, PetOutfitPose[] action)
        {
            HatScale = hatScale;
            ScarfScale = scarfScale;
            HatHeight = hatHeight;
            this.idle = idle;
            this.right = right;
            this.left = left;
            this.held = held;
            this.action = action;
        }

        public PetOutfitPose At(int row, int column, int actionRow)
        {
            if (row == 1) return right[column % right.Length];
            if (row == 2) return left == null
                ? right[right.Length - 1 - column].Mirror()
                : left[column % left.Length];
            if (row == 6 && held != null) return held[column];
            if (row == actionRow) return action[column];
            return idle;
        }
    }
}
