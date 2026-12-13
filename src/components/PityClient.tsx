"use client";

import { useMemo, useState } from "react";
import {
  GACHA_RULES,
  SILVER_LAUNCH_META,
  calculateSilverFeaturedOdds,
} from "@/lib/silver-config";
import { useLang } from "@/lib/i18n";

export function PityClient() {
  const { lang } = useLang();
  const [currency, setCurrency] = useState<number>(12800);
  const [tickets, setTickets] = useState<number>(10);
  const [currentPity, setCurrentPity] = useState<number>(0);
  const [isGuaranteed, setIsGuaranteed] = useState<boolean>(false);

  const result = useMemo(() => {
    const pullsFromCurrency = Math.floor(Math.max(0, currency) / GACHA_RULES.currencyPerPull);
    const totalPulls = pullsFromCurrency + Math.max(0, tickets);
    const odds = calculateSilverFeaturedOdds(totalPulls, currentPity, isGuaranteed);
    const shortfall = Math.max(0, odds.pullsToHardGuarantee - totalPulls);
    return { totalPulls, shortfall, ...odds };
  }, [currency, currentPity, isGuaranteed, tickets]);

  return (
    <div className="space-y-5">
      {!SILVER_LAUNCH_META.verifiedOnLaunch && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-200">
          {lang === "zh"
            ? "开服前预览模板：当前使用预设参数（0.8% / 65软保底 / 80硬保底），12 月 14 日公测开服后将第一时间对齐官方最终概率！"
            : lang === "ja"
            ? "リリース前テンプレート：12月14日の正式配信後、公式の最終確率ルールへ即時同期します。"
            : "Pre-launch template: Placeholder rates active. Exact Version 1.0 rates will be verified and locked in on Dec 14, 2026 launch."}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5 rounded-xl border border-silver-border bg-silver-card p-5 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-silver-accent">
            {lang === "zh" ? "输入库存与保底" : lang === "ja" ? "所持数・天井入力" : "Savings & Pity"}
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                {GACHA_RULES.currencyName[lang]} ({GACHA_RULES.currencyPerPull}/pull)
              </label>
              <input
                type="number"
                min={0}
                value={currency}
                onChange={(e) => setCurrency(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-lg border border-silver-border bg-silver-surface px-3 py-2 text-sm font-bold text-white focus:border-silver-accent focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                {lang === "zh" ? "抽卡凭证" : lang === "ja" ? "チケット" : "Pull Tickets"}
              </label>
              <input
                type="number"
                min={0}
                value={tickets}
                onChange={(e) => setTickets(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-lg border border-silver-border bg-silver-surface px-3 py-2 text-sm font-bold text-white focus:border-silver-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-300">
              {lang === "zh"
                ? `当前已垫抽数 (0–${GACHA_RULES.hardPity - 1})`
                : lang === "ja"
                ? `現在カウント (0-${GACHA_RULES.hardPity - 1})`
                : `Current Pity (0–${GACHA_RULES.hardPity - 1})`}
            </label>
            <input
              type="number"
              min={0}
              max={GACHA_RULES.hardPity - 1}
              value={currentPity}
              onChange={(e) =>
                setCurrentPity(
                  Math.max(0, Math.min(GACHA_RULES.hardPity - 1, Number(e.target.value) || 0))
                )
              }
              className="w-full rounded-lg border border-silver-border bg-silver-surface px-3 py-2 text-sm font-bold text-white focus:border-silver-accent focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2 pt-1 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={isGuaranteed}
              onChange={(e) => setIsGuaranteed(e.target.checked)}
              className="h-4 w-4 accent-amber-300"
            />
            <span>
              {lang === "zh"
                ? "大保底状态（上次小保底已歪）"
                : lang === "ja"
                ? "次回ピックアップ確定（すり抜け済み）"
                : "Guaranteed Featured Next (Lost previous 50/50)"}
            </span>
          </label>
        </div>

        <div className="md:col-span-7 flex flex-col justify-between rounded-xl border border-silver-border bg-silver-card p-6 space-y-5">
          <div>
            <p className="text-xs uppercase tracking-wider text-silver-mist">
              {lang === "zh"
                ? "拿下当期 UP 角色概率"
                : lang === "ja"
                ? "ピックアップ獲得確率"
                : "Featured Character Probability"}
            </p>
            <p className="mt-1 text-5xl font-black text-silver-accent">
              {(result.probFeatured * 100).toFixed(2)}%
            </p>
            <p className="mt-1 text-xs text-slate-300">
              {lang === "zh"
                ? `总可用抽数：${result.totalPulls} 抽 · 距硬保底还差 ${result.shortfall} 抽`
                : lang === "ja"
                ? `合計回数：${result.totalPulls} 連 · 天井まで残り ${result.shortfall} 連`
                : `Total budget: ${result.totalPulls} pulls · ${result.shortfall} pulls short of hard guarantee`}
            </p>
          </div>

          <div className="h-3 w-full overflow-hidden rounded-full bg-silver-surface">
            <div
              className="h-full bg-silver-accent transition-all duration-300"
              style={{ width: `${Math.min(100, result.probFeatured * 100)}%` }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-silver-border bg-silver-surface p-3.5">
              <p className="text-silver-mist">
                {lang === "zh" ? "出任意高星概率" : lang === "ja" ? "任意最高レア確率" : "Any Top-Rarity Chance"}
              </p>
              <p className="mt-1 text-xl font-bold text-white">
                {(result.probAnyTop * 100).toFixed(2)}%
              </p>
            </div>
            <div className="rounded-lg border border-silver-border bg-silver-surface p-3.5">
              <p className="text-silver-mist">
                {lang === "zh" ? "最坏大保底需抽" : lang === "ja" ? "最悪天井必要数" : "Worst-Case Hard Guarantee"}
              </p>
              <p className="mt-1 text-xl font-bold text-white">{result.pullsToHardGuarantee}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
