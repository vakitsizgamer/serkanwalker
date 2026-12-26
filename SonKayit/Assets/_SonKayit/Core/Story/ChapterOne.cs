namespace SonKayit.Core
{
    /// <summary>Constants shared by the Chapter 1 scene and its tests.</summary>
    public static class ChapterOne
    {
        /// <summary>Zeynep Ulu's locker (23), then the hour of Hasan's last dose (21).</summary>
        public const string ClinicCode = "2321";
        public const string StartPlace = "b1_uyanis";
        /// <summary>The lift has no power at first, so nobody from the lower levels can come up.</summary>
        public static readonly string[] ClosedLinks = { "gecit:b1_asansor:b2_koridor:0" };
    }
}
