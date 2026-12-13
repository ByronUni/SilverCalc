import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPage() {
  return (
    <article className="max-w-3xl space-y-4 text-sm text-slate-300 leading-relaxed">
      <h1 className="text-2xl font-black text-white">Privacy Policy</h1>
      <p>
        All SilverCalc tools run 100% locally in your web browser. We do not collect or upload game
        account credentials, pull histories, or personal information. Standard analytics or
        advertising partners (such as Google AdSense) may use cookies to serve relevant ads.
      </p>
    </article>
  );
}
