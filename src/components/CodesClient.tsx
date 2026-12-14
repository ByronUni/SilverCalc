"use client";

import { useState } from "react";
import { REDEEM_CODES, SILVER_LAUNCH_META } from "@/lib/silver-config";
import { useLang } from "@/lib/i18n";

export function CodesClient() {
  const { lang } = useLang();
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-silver-border bg-silver-surface px-4 py-3 text-xs text-slate-300">
        <span>
          {lang === "zh"
            ? `当前版本：${SILVER_LAUNCH_META.version} · 最近更新：${SILVER_LAUNCH_META.lastUpdated}`
            : lang === "ja"
            ? `対応バージョン：${SILVER_LAUNCH_META.version} · 最終更新：${SILVER_LAUNCH_META.lastUpdated}`
            : `Version: ${SILVER_LAUNCH_META.version} · Last checked: ${SILVER_LAUNCH_META.lastUpdated}`}
        </span>
        <span className="rounded bg-silver-accent/15 px-2 py-0.5 font-semibold text-silver-accent">
          {SILVER_LAUNCH_META.verifiedOnLaunch
            ? lang === "zh"
              ? "1.0 公测已实测核验"
              : lang === "ja"
              ? "Ver1.0 検証済み"
              : "1.0 Verified"
            : lang === "zh"
            ? "12 月 14 日开服实时更新中"
            : lang === "ja"
            ? "12月14日配信後に随時更新"
            : "Updating Live on Dec 14 Launch"}
        </span>
      </div>

      <div className="space-y-3">
        {REDEEM_CODES.map((item) => (
          <div
            key={item.code}
            className="flex flex-col justify-between gap-4 rounded-xl border border-silver-border bg-silver-card p-5 sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <code className="rounded bg-silver-surface px-2.5 py-1 font-mono text-base font-bold text-silver-accent">
                  {item.code}
                </code>
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-bold uppercase ${
                    item.status === "active"
                      ? "bg-emerald-500/15 text-emerald-300"
                      : item.status === "pending"
                      ? "bg-amber-500/15 text-amber-200"
                      : "bg-slate-700 text-slate-400"
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <p className="text-xs text-slate-300">{item.rewards[lang]}</p>
              {item.expires && (
                <p className="text-[11px] text-amber-300">
                  {lang === "zh" ? `有效期至：${item.expires}` : lang === "ja" ? `有効期限：${item.expires}` : `Valid until: ${item.expires}`}
                </p>
              )}
            </div>

            {item.status === "active" && (
              <button
                type="button"
                onClick={() => handleCopy(item.code)}
                className="rounded-lg bg-silver-accent px-4 py-2 text-xs font-bold text-black transition hover:brightness-110"
              >
                {copied === item.code
                  ? lang === "zh"
                    ? "已复制！"
                    : lang === "ja"
                    ? "コピー完了"
                    : "Copied!"
                  : lang === "zh"
                  ? "一键复制"
                  : lang === "ja"
                  ? "コピー"
                  : "Copy Code"}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
