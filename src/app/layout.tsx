import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://byronuni.github.io/SilverCalc"),
  verification: {
    google: "SDmSOb6NMc7qHD7aMaviEuX2sjaQn9iBXpslaeXDMyk",
  },
  title: {
    default: "SilverCalc — Silver Palace Redeem Codes, Pity Calculator & Stamina Timer",
    template: "%s | SilverCalc",
  },
  description:
    "Fast browser-side Silver Palace (白银之城) Version 1.0 tools: verified launch redeem codes, gacha pity probability calculator, and stamina recovery timer.",
  keywords: [
    "silver palace redeem codes",
    "silver palace codes",
    "silver palace pity calculator",
    "silver palace gacha calculator",
    "silver palace stamina timer",
    "白银之城 兑换码",
    "白銀の城 交換コード",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-silver-bg silver-grid text-slate-100 antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
