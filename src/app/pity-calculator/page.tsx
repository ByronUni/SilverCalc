import type { Metadata } from "next";
import { PityClient } from "@/components/PityClient";

export const metadata: Metadata = {
  title: "Silver Palace Pity & Gacha Probability Calculator",
  description:
    "Calculate your Silver Palace (白银之城) featured character gacha odds, soft pity, and worst-case hard guarantee pulls.",
  alternates: { canonical: "/pity-calculator/" },
};

export default function PityPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-silver-accent">
          Silver Palace Gacha Engine
        </p>
        <h1 className="text-2xl font-black text-white sm:text-3xl">
          Silver Palace Pity & Gacha Calculator
        </h1>
        <p className="max-w-3xl text-sm text-slate-300">
          Enter your saved currency, tickets, and pity count to compute exact featured drop odds.
        </p>
      </header>
      <PityClient />
    </div>
  );
}
