"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { lang } = useLang();

  return (
    <footer className="mt-16 border-t border-silver-border bg-silver-surface/70">
      <div className="mx-auto max-w-5xl px-4 py-8 text-xs text-silver-mist">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-slate-200">
              {lang === "zh"
                ? "SilverCalc — 《白银之城》独立数值与兑换码工具站"
                : lang === "ja"
                ? "SilverCalc — 白銀の城（Silver Palace）攻略・計算ツール"
                : "SilverCalc — Independent Silver Palace Utility & Codes Hub"}
            </p>
            <p className="mt-1">
              {lang === "zh"
                ? "100% 纯浏览器本地运行，无需登录，不上传任何账号信息。"
                : lang === "ja"
                ? "100% ブラウザ完結。ログイン不要で安全にご利用いただけます。"
                : "100% browser-side tools. No login required, no account data uploaded."}
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/about/" className="hover:text-silver-accent">
              {lang === "zh" ? "关于本站" : lang === "ja" ? "サイトについて" : "About"}
            </Link>
            <Link href="/contact/" className="hover:text-silver-accent">
              {lang === "zh" ? "联系我们" : lang === "ja" ? "お問い合わせ" : "Contact"}
            </Link>
            <Link href="/privacy-policy/" className="hover:text-silver-accent">
              {lang === "zh" ? "隐私政策" : lang === "ja" ? "プライバシー" : "Privacy Policy"}
            </Link>
            <Link href="/terms/" className="hover:text-silver-accent">
              {lang === "zh" ? "服务条款" : lang === "ja" ? "利用規約" : "Terms of Service"}
            </Link>
          </div>
        </div>
        <p className="mt-5 border-t border-silver-border/60 pt-4 text-[11px] text-slate-500">
          Disclaimer: SilverCalc is an unofficial fan-made utility for Silver Palace and is not affiliated with Silver Studio, Happy Elements, or Elementa.
        </p>
      </div>
    </footer>
  );
}
