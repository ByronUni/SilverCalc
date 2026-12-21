import type { Metadata } from "next";
import Link from "next/link";
import { StaminaClient } from "@/components/StaminaClient";

export const metadata: Metadata = {
  title: "Silver Palace Stamina (Vitality) Timer — 240 Cap & 6 Min Recharge Calculator",
  description:
    "Live Silver Palace stamina (Vitality) recovery timer & calculator. Max cap is 240 stamina regenerating at 1 point every 6 minutes (10/hour, 24 hours from 0 to 240). Check your exact local full-cap time.",
  alternates: { canonical: "/stamina-timer/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the max stamina (Vitality) cap in Silver Palace?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The standard maximum stamina (called Vitality in-game) cap in Silver Palace Version 1.0 is 240 points.",
      },
    },
    {
      "@type": "Question",
      name: "How fast does Silver Palace stamina regenerate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Silver Palace stamina (Vitality) regenerates at 1 point every 6 minutes (10 points per hour, or 240 points per 24 hours).",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to refill 240 stamina from 0 in Silver Palace?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "At 6 minutes per point, recharging from 0 to 240 Vitality takes exactly 24 hours.",
      },
    },
  ],
};

export default function StaminaPage() {
  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <header className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-silver-accent">
          Silver Palace Stamina (Vitality) Tool · 1 pt / 6 min
        </p>
        <h1 className="text-2xl font-black text-white sm:text-3xl">
          Silver Palace Stamina (Vitality) Recovery Timer &amp; Cap Calculator
        </h1>
        <p className="max-w-3xl text-sm text-slate-300">
          Track live Silver Palace stamina (Vitality) regeneration at{" "}
          <strong>1 point every 6 minutes</strong> (10/hr, <strong>240 cap = 24 hours</strong>) and
          see the exact local clock time before your stamina caps out.
        </p>
      </header>
      <StaminaClient />

      <section className="grid gap-6 md:grid-cols-2 rounded-xl border border-silver-border bg-silver-surface p-6 text-sm text-slate-300">
        <div className="space-y-2">
          <h2 className="text-base font-bold text-white">
            Silver Palace Stamina (Vitality) Recharge Rates
          </h2>
          <ul className="list-disc pl-4 space-y-1 text-xs leading-relaxed">
            <li>
              <strong>Recharge Speed:</strong> 1 Vitality every <strong>6 minutes</strong> (360
              seconds).
            </li>
            <li>
              <strong>Hourly / Daily Regen:</strong> <strong>10 per hour</strong> ·{" "}
              <strong>240 per 24 hours</strong>.
            </li>
            <li>
              <strong>Max Cap (Version 1.0):</strong> <strong>240 Vitality</strong> (0 → 240 takes
              exactly 24h 00m).
            </li>
            <li>
              <strong>Quick Reference:</strong> +60 stamina = 6h · +120 stamina = 12h · +180
              stamina = 18h.
            </li>
          </ul>
        </div>
        <div className="space-y-2">
          <h2 className="text-base font-bold text-white">More Silver Palace Calculators</h2>
          <ul className="space-y-1.5 text-xs">
            <li>
              <Link href="/codes/" className="text-silver-accent hover:underline">
                → 7 Active Silver Palace Redeem Codes (Updated Dec 21, 2026)
              </Link>
            </li>
            <li>
              <Link href="/pity-calculator/" className="text-silver-accent hover:underline">
                → 100-Pull Character &amp; 80-Pull Motive Pity Calculator
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
