import type { Metadata } from "next";
import { StaminaClient } from "@/components/StaminaClient";

export const metadata: Metadata = {
  title: "Silver Palace Stamina Recovery Timer & Cap Calculator",
  description:
    "Live Silver Palace (白银之城) stamina recovery countdown timer and exact local full-cap clock.",
  alternates: { canonical: "/stamina-timer/" },
};

export default function StaminaPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-silver-accent">
          Silver Palace Stamina Tool
        </p>
        <h1 className="text-2xl font-black text-white sm:text-3xl">
          Silver Palace Stamina Timer
        </h1>
        <p className="max-w-3xl text-sm text-slate-300">
          Track live stamina regeneration and see the exact local time your stamina reaches cap.
        </p>
      </header>
      <StaminaClient />
    </div>
  );
}
