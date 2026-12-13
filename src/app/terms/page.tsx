import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <article className="max-w-3xl space-y-4 text-sm text-slate-300 leading-relaxed">
      <h1 className="text-2xl font-black text-white">Terms of Service</h1>
      <p>
        SilverCalc is provided &ldquo;as is&rdquo; for informational and planning purposes. Exact
        in-game drop rates and redeem code availability are controlled by the game&apos;s official
        servers.
      </p>
    </article>
  );
}
