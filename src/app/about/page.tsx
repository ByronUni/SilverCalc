import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About SilverCalc",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <article className="max-w-3xl space-y-4 text-sm text-slate-300 leading-relaxed">
      <h1 className="text-2xl font-black text-white">About SilverCalc</h1>
      <p>
        SilverCalc is an independent, browser-side utility hub for{" "}
        <strong>Silver Palace (白银之城)</strong> players, providing launch redeem codes, gacha
        probability calculators, and stamina recovery timers.
      </p>
      <p className="text-xs text-silver-mist">
        Unofficial fan-made site; not affiliated with Silver Studio, Happy Elements, or Elementa.
      </p>
    </article>
  );
}
