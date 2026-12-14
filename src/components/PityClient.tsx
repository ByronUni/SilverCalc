"use client";

import { useMemo, useState } from "react";
import { GACHA_RULES, calculateSilverFeaturedOdds } from "@/lib/silver-config";
import { useLang } from "@/lib/i18n";

export function PityClient() {
  const { lang } = useLang();
  const [bannerType, setBannerType] = useState<"character" | "motive">("character");
  const [currency, setCurrency] = useState<number>(8000);
  const [tickets, setTickets] = useState<number>(20);
  const [currentPity, setCurrentPity] = useState<number>(0);
  const [isGuaranteedMotive, setIsGuaranteedMotive] = useState<boolean>(false);

  const hardCap = bannerType === "character" ? GACHA_RULES.hardPity : GACHA_RULES.motiveHardPity;

  const result = useMemo(() => {
    const pullsFromCurrency = Math.floor(Math.max(0, currency) / GACHA_RULES.currencyPerPull);
    const totalPulls = pullsFromCurrency + Math.max(0, tickets);
    const odds = calculateSilverFeaturedOdds(totalPulls, currentPity, bannerType, isGuaranteedMotive);
    const shortfall = Math.max(0, odds.pullsToHardGuarantee - totalPulls);
    return { totalPulls, shortfall, isSafe: totalPulls >= odds.pullsToHardGuarantee, ...odds };
  }, [bannerType, currency, currentPity, isGuaranteedMotive, tickets]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setBannerType("character");
            setCurrentPity((p) => Math.min(p, GACHA_RULES.hardPity - 1));
          }}
          className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
            bannerType === "character"
              ? "bg-silver-accent text-black"
              : "border border-silver-border bg-silver-card text-slate-300 hover:text-white"
          }`}
        >
          {lang === "zh"
            ? "限定角色池（100抽必出不歪）"
            : lang === "ja"
            ? "限定キャラ（100連確定・すり抜けリセット無）"
            : "Limited Character (100-Pull Guarantee)"}
        </button>
        <button
          type="button"
          onClick={() => {
            setBannerType("motive");
            setCurrentPity((p) => Math.min(p, GACHA_RULES.motiveHardPity - 1));
          }}
          className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
            bannerType === "motive"
              ? "bg-silver-accent text-black"
              : "border border-silver-border bg-silver-card text-slate-300 hover:text-white"
          }`}
        >
          {lang === "zh"
            ? "限定动机/专武池（80抽 50/50）"
            : lang === "ja"
            ? "限定動機・武器（80連 50/50）"
            : "Limited Motive / Weapon (80-Pull 50/50)"}
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5 rounded-xl border border-silver-border bg-silver-card p-5 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-silver-accent">
            {lang === "zh" ? "输入当前库存与垫抽" : lang === "ja" ? "所持数・天井入力" : "Savings & Pity"}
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
              <label className="text-xs text-slate-300">{GACHA_RULES.ticketName[lang]}</label>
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
                ? `当前已垫抽数 (0–${hardCap - 1}，跨池继承)`
                : lang === "ja"
                ? `現在カウント (0-${hardCap - 1}・引継ぎあり)`
                : `Current Pity (0–${hardCap - 1}, carries over)`}
            </label>
            <input
              type="number"
              min={0}
              max={hardCap - 1}
              value={currentPity}
              onChange={(e) =>
                setCurrentPity(Math.max(0, Math.min(hardCap - 1, Number(e.target.value) || 0)))
              }
              className="w-full rounded-lg border border-silver-border bg-silver-surface px-3 py-2 text-sm font-bold text-white focus:border-silver-accent focus:outline-none"
            />
          </div>

          {bannerType === "motive" && (
            <label className="flex items-center gap-2 pt-1 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={isGuaranteedMotive}
                onChange={(e) => setIsGuaranteedMotive(e.target.checked)}
                className="h-4 w-4 accent-amber-300"
              />
              <span>
                {lang === "zh"
                  ? "大保底状态（上次武器 50/50 已歪）"
                  : lang === "ja"
                  ? "次回PU確定（前回すり抜け済み）"
                  : "Guaranteed Featured Next (Lost previous 50/50)"}
              </span>
            </label>
          )}
        </div>

        <div className="md:col-span-7 flex flex-col justify-between rounded-xl border border-silver-border bg-silver-card p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-silver-mist">
                {lang === "zh"
                  ? "拿下当期限定 UP 概率"
                  : lang === "ja"
                  ? "ピックアップ獲得確率"
                  : "Featured Drop Probability"}
              </p>
              <p className="mt-1 text-5xl font-black text-silver-accent">
                {(result.probFeatured * 100).toFixed(2)}%
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {lang === "zh"
                  ? `当前总预算：${result.totalPulls} 抽 · 距必得硬保底还差 ${result.shortfall} 抽`
                  : lang === "ja"
                  ? `合計予算：${result.totalPulls} 連 · 天井まで残り ${result.shortfall} 連`
                  : `Total budget: ${result.totalPulls} pulls · ${result.shortfall} pulls short of guarantee`}
              </p>
            </div>
            <span
              className={`rounded-lg px-3 py-1.5 text-xs font-bold border ${
                result.isSafe
                  ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                  : "bg-amber-500/15 text-amber-200 border-amber-500/40"
              }`}
            >
              {result.isSafe
                ? lang === "zh"
                  ? "稳吃硬保底（必得）"
                  : lang === "ja"
                  ? "天井確定圏内"
                  : "GUARANTEED"
                : lang === "zh"
                ? `还差 ${result.crystalsNeededForGuarantee.toLocaleString()} 反应晶体`
                : lang === "ja"
                ? `残り ${result.crystalsNeededForGuarantee.toLocaleString()} 結晶`
                : `${result.crystalsNeededForGuarantee.toLocaleString()} Crystals Short`}
            </span>
          </div>

          <div className="h-3 w-full overflow-hidden rounded-full bg-silver-surface">
            <div
              className="h-full bg-silver-accent transition-all duration-300"
              style={{ width: `${Math.min(100, result.probFeatured * 100)}%` }}
            />
          </div>

          <div className="rounded-lg border border-silver-border bg-silver-bg/70 p-3.5 text-xs text-slate-300 leading-relaxed">
            {bannerType === "character" ? (
              lang === "zh" ? (
                <>
                  <strong className="text-white">《白银之城》1.0 角色池实测规则：</strong>单抽 160 反应晶体，限定 5★ 基础概率 0.4%，<strong>100 抽必出当期限定</strong>且歪出常驻 5★ 不会重置 100 抽计数，保底跨池继承！
                </>
              ) : (
                <>
                  <strong className="text-white">Verified Version 1.0 Character Rule:</strong> 160 Reactor Crystals/pull, 0.4% base featured rate, <strong>100-pull hard guarantee</strong> with no standard 5★ reset penalty, and pity carries over across limited banners.
                </>
              )
            ) : lang === "zh" ? (
              <>
                <strong className="text-white">《白银之城》1.0 动机/专武池规则：</strong>80 抽硬保底，含 50/50 机制，保底跨池继承。
              </>
            ) : (
              <>
                <strong className="text-white">Verified Version 1.0 Motive Rule:</strong> 80-pull hard pity with a 50/50 featured split; pity carries over across limited weapon banners.
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
