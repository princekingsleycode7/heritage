import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Imperial Treasures — Crafted for Presence",
  description:
    "One-of-one imperial crowns and traditional headwear for men, hand-beaded in Okrika, Rivers State. Niger Delta craft for the diaspora — crafted for presence.",
  keywords: [
    "imperial crowns",
    "beaded crown",
    "ade",
    "traditional caps",
    "African headwear",
    "diaspora fashion",
    "black owned",
    "luxury headwear",
  ],
  authors: [{ name: "Imperial Treasures" }],
  openGraph: {
    title: "Imperial Treasures — Crafted for Presence",
    description:
      "One-of-one imperial crowns, hand-beaded in Okrika, Rivers State. Crowned at home, worn worldwide.",
    siteName: "Imperial Treasures",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-cosmic text-cream font-sans`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
