import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Silver Palace Redeem Codes, Pity Calculator & Stamina Timer",
  description:
    "Version 1.0 launch hub for Silver Palace (白银之城): verified redeem codes, gacha pity probability calculator, and stamina recovery timer.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomeClient />;
}
