import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <article className="max-w-3xl space-y-4 text-sm text-slate-300 leading-relaxed">
      <h1 className="text-2xl font-black text-white">Contact SilverCalc</h1>
      <p>
        Found a new Silver Palace redeem code or a patch balance update? Reach out via our GitHub
        repository issues page or site email (configured upon custom domain launch).
      </p>
    </article>
  );
}
