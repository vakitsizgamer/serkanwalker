using System;

namespace SonKayit.Core
{
    /// <summary>Story time in minutes since midnight of day 0 (the night of the collapse).</summary>
    public static class GameTime
    {
        public const double MinutesPerDay = 1440.0;
        /// <summary>The game opens on day 31. Every wall clock shows 03:12, but real time has moved on.</summary>
        public const double StoryStart = 31 * MinutesPerDay + 7 * 60 + 40;

        public static int Day(double t) => (int)Math.Floor(t / MinutesPerDay);
        public static double MinuteOfDay(double t) => t - Day(t) * MinutesPerDay;
        public static double At(int day, int hour, int minute = 0) => day * MinutesPerDay + hour * 60 + minute;

        public static int ParseClock(string hhmm)
        {
            string[] p = hhmm.Split(':');
            if (p.Length != 2) throw new FormatException("Saat 'SS:DD' biçiminde olmalı: " + hhmm);
            int h = int.Parse(p[0]), m = int.Parse(p[1]);
            if (h < 0 || h > 24 || m < 0 || m > 59) throw new FormatException("Geçersiz saat: " + hhmm);
            return h * 60 + m;
        }

        /// <summary>True if the clock minute is in [start, end), including ranges that cross midnight.</summary>
        public static bool InRange(double minuteOfDay, int start, int end) =>
            start <= end ? minuteOfDay >= start && minuteOfDay < end : minuteOfDay >= start || minuteOfDay < end;

        public static string Format(double t)
        {
            int m = (int)MinuteOfDay(t);
            return $"{Day(t)}. gün {m / 60:00}.{m % 60:00}";
        }
    }
}
