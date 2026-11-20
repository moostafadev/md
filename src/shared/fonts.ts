import { IBM_Plex_Sans_Arabic, Space_Grotesk } from "next/font/google";

export const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ar",
  display: "swap",
});

export const englishFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-en",
  display: "swap",
});
