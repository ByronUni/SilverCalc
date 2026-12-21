import type { Metadata } from "next";
import Link from "next/link";
import { CodesClient } from "@/components/CodesClient";

export const metadata: Metadata = {
  title: "Silver Palace Redeem Codes (Updated Dec 21, 2026 — 7 Active Codes)",
  description:
    "7 active Silver Palace (白银之城) Version 1.0 redeem codes updated Dec 21, 2026: SILVERPALACE1214 (1,600 Reactor Crystals), SILVERPALACESPB, SP1214, SP777, SP888, SILVERGIFT & JPOOH.",
  alternates: { canonical: "/codes/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What are the active Silver Palace redeem codes in December 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Active Version 1.0 launch codes include SILVERPALACE1214 (1,600 Reactor Crystals / 10-pull, expires Dec 21, 2026), SILVERPALACESPB, SP1214, SP777, SP888, SILVERGIFT, and JPOOH.",
      },
    },
    {
      "@type": "Question",
      name: "How do I redeem codes in Silver Palace?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open the in-game Menu → Settings → Account → Redemption Code, enter the code in uppercase, and claim your rewards from your in-game Mail. You can also redeem via the official Silver Palace gift web portal.",
      },
    },
  ],
};

export default function CodesPage() {
  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <header className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-silver-accent">
          Silver Palace · Version 1.0 Launch Codes (Updated Dec 21, 2026)
        </p>
        <h1 className="text-2xl font-black text-white sm:text-3xl">
          Silver Palace Redeem Codes (Dec 2026 — 7 Active)
        </h1>
        <p className="max-w-3xl text-sm text-slate-300">
          Verified Version 1.0 launch redeem codes for Reactor Crystals, Ounces, and upgrade
          materials. Enter codes in exact uppercase and collect rewards from your in-game mailbox.
        </p>
      </header>
      <CodesClient />

      <section className="grid gap-6 md:grid-cols-2 rounded-xl border border-silver-border bg-silver-surface p-6 text-sm text-slate-300">
        <div className="space-y-2">
          <h2 className="text-base font-bold text-white">How to Redeem Silver Palace Codes</h2>
          <ol className="list-decimal pl-4 space-y-1 text-xs leading-relaxed">
            <li>Finish the opening tutorial to unlock your in-game Menu and Mailbox.</li>
            <li>
              Go to <strong>Settings → Account → Redemption Code</strong> and paste any active code
              above.
            </li>
            <li>
              Playing on iOS or mobile without an in-game box? Use the official gift portal at{" "}
              <a
                href="https://silverpalace.elementagames.com/special/gift/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-silver-accent hover:underline"
              >
                silverpalace.elementagames.com/special/gift/
              </a>
              .
            </li>
          </ol>
        </div>
        <div className="space-y-2">
          <h2 className="text-base font-bold text-white">More Silver Palace Tools</h2>
          <ul className="space-y-1.5 text-xs">
            <li>
              <Link href="/stamina-timer/" className="text-silver-accent hover:underline">
                → Silver Palace Stamina (Vitality) Recovery Timer (240 Cap, 6 min/pt)
              </Link>
            </li>
            <li>
              <Link href="/pity-calculator/" className="text-silver-accent hover:underline">
                → Silver Palace 100-Pull Character &amp; 80-Pull Motive Pity Calculator
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
