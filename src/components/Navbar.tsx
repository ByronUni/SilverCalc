"use client";

import Link from "next/link";
import { useLang, type Lang } from "@/lib/i18n";

const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "zh", label: "中文" },
  { id: "ja", label: "日本語" },
];

export function Navbar() {
  const { lang, setLang } = useLang();

  const navItems = [
    { href: "/codes/", label: lang === "zh" ? "1.0 兑换码" : lang === "ja" ? "交換コード" : "Redeem Codes" },
    { href: "/pity-calculator/", label: lang === "zh" ? "抽卡保底计算" : lang === "ja" ? "ガチャ確率" : "Pity Calculator" },
    { href: "/stamina-timer/", label: lang === "zh" ? "体力倒计时" : lang === "ja" ? "スタミナ計算" : "Stamina Timer" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-silver-border bg-silver-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-wide text-white">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-silver-accent text-xs font-black text-black">
            SC
          </span>
          <span className="text-base sm:text-lg">
            Silver<span className="text-silver-accent">Calc</span>
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <nav className="flex items-center gap-1 text-xs sm:text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-2.5 py-1.5 font-medium text-slate-300 transition hover:bg-silver-card hover:text-silver-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center rounded-lg border border-silver-border bg-silver-surface p-0.5 text-[11px] font-semibold">
            {LANGS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLang(l.id)}
                className={`rounded-md px-2 py-1 transition ${
                  lang === l.id
                    ? "bg-silver-accent text-black font-bold"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
