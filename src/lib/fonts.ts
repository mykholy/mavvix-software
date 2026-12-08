import { Tajawal, Manrope } from "next/font/google";

// Next self-hosts the optimized font files at build time. No browser requests to Google.
export const arabicFont = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800", "900"],
  display: "swap",
  variable: "--font-mavvix-arabic",
});
export const englishFont = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mavvix-english",
});
