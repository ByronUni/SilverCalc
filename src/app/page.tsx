import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Silver Palace Stamina Timer (240 Cap), Redeem Codes & Pity Calculator",
  description:
    "Silver Palace (白银之城) Version 1.0 toolkit: live Stamina (Vitality) timer (240 cap, 6 min/pt), 7 active Dec 2026 redeem codes, and 100-pull character / 80-pull motive pity calculator.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomeClient />;
}
