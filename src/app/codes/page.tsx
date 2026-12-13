import type { Metadata } from "next";
import { CodesClient } from "@/components/CodesClient";

export const metadata: Metadata = {
  title: "Silver Palace Redeem Codes (December 2026 — Version 1.0 Launch)",
  description:
    "Active Silver Palace (白银之城) Version 1.0 redeem codes for December 2026. One-click copy rewards and step-by-step redemption guide.",
  alternates: { canonical: "/codes/" },
};

export default function CodesPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-silver-accent">
          Silver Palace · Version 1.0 Launch Codes
        </p>
        <h1 className="text-2xl font-black text-white sm:text-3xl">
          Silver Palace Redeem Codes (Dec 2026)
        </h1>
        <p className="max-w-3xl text-sm text-slate-300">
          Bookmark this page for verified Version 1.0 global launch redeem codes, free currency, and
          launch milestone rewards.
        </p>
      </header>
      <CodesClient />
    </div>
  );
}
