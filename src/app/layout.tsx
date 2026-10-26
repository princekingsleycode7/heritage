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
  title: "KÚFÍ NOIR — Traditional Caps for the Diaspora",
  description:
    "One-of-one traditional kufis, hand-finished in celestial gold. Lagos craft for the diaspora — wear your crown.",
  keywords: [
    "kufi",
    "traditional caps",
    "African headwear",
    "diaspora fashion",
    "black owned",
    "luxury headwear",
  ],
  authors: [{ name: "Kúfí Noir" }],
  openGraph: {
    title: "KÚFÍ NOIR — Wear Your Crown",
    description:
      "Traditional kufis, hand-finished in celestial gold. Crowned in Lagos, worn worldwide.",
    siteName: "Kúfí Noir",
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
