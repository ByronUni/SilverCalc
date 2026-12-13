"use client";

import { useEffect, useMemo, useState } from "react";
import {
  SILVER_LAUNCH_META,
  STAMINA_RULES,
  formatDuration,
} from "@/lib/silver-config";
import { useLang } from "@/lib/i18n";

export function StaminaClient() {
  const { lang, locale } = useLang();
  const [current, setCurrent] = useState<number>(60);
  const [cap, setCap] = useState<number>(STAMINA_RULES.defaultCap);
  const [anchorMs, setAnchorMs] = useState<number>(() => Date.now());
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const stats = useMemo(() => {
    const elapsed = Math.max(0, Math.floor((nowMs - anchorMs) / 1000));
    const gained = Math.floor(elapsed / STAMINA_RULES.regenSecondsPerPoint);
    const live = Math.min(cap, current + gained);
    const secToNext =
      live >= cap ? 0 : STAMINA_RULES.regenSecondsPerPoint - (elapsed % STAMINA_RULES.regenSecondsPerPoint);
    const missing = Math.max(0, cap - live);
    const secToFull =
      missing === 0 ? 0 : secToNext + Math.max(0, missing - 1) * STAMINA_RULES.regenSecondsPerPoint;
    const fullDate = new Date(nowMs + secToFull * 1000);
    return { live, secToNext, secToFull, fullDate, pct: cap > 0 ? Math.min(100, Math.round((live / cap) * 100)) : 0 };
  }, [anchorMs, cap, current, nowMs]);

  return (
    <div className="space-y-5">
      {!SILVER_LAUNCH_META.verifiedOnLaunch && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-200">
          {lang === "zh"
            ? "开服前预设参数（6分钟/点），12 月 14 日公测开服后第一时间同步官方精确回复速率。"
            : lang === "ja"
            ? "リリース前仮設定（6分/1回復）。12月14日配信後に公式値へ同期します。"
            : "Pre-launch placeholder (6m/pt). Exact Version 1.0 regen rate will be synced on Dec 14 launch."}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5 rounded-xl border border-silver-border bg-silver-card p-5 space-y-4">
          <div className="space-y-1">
            <label className="text-xs text-slate-300">
              {lang === "zh" ? "当前体力" : lang === "ja" ? "現在のスタミナ" : "Current Stamina"}
            </label>
            <input
              type="number"
              min={0}
              max={cap}
              value={current}
              onChange={(e) => {
                setCurrent(Math.max(0, Number(e.target.value) || 0));
                setAnchorMs(Date.now());
              }}
              className="w-full rounded-lg border border-silver-border bg-silver-surface px-3 py-2 text-lg font-bold text-white focus:border-silver-accent focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-300">
              {lang === "zh" ? "体力上限" : lang === "ja" ? "スタミナ上限" : "Max Stamina Cap"}
            </label>
            <input
              type="number"
              min={60}
              max={500}
              value={cap}
              onChange={(e) => setCap(Math.max(60, Number(e.target.value) || 240))}
              className="w-full rounded-lg border border-silver-border bg-silver-surface px-3 py-2 text-base font-bold text-white focus:border-silver-accent focus:outline-none"
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {STAMINA_RULES.presets.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setCap(p)}
                  className={`rounded px-2.5 py-1 text-xs font-semibold ${
                    cap === p ? "bg-silver-accent text-black" : "bg-silver-surface text-slate-300"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col justify-between rounded-xl border border-silver-border bg-silver-card p-6 space-y-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-silver-mist">
              {lang === "zh" ? "实时估算体力" : lang === "ja" ? "現在の推定スタミナ" : "Live Estimated Stamina"}
            </p>
            <p className="mt-1 text-4xl font-black text-white">
              {stats.live} <span className="text-xl text-silver-mist">/ {cap}</span>
            </p>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-silver-surface">
            <div className="h-full bg-silver-accent transition-all" style={{ width: `${stats.pct}%` }} />
          </div>
          <div className="rounded-lg border border-silver-border bg-silver-surface p-4">
            <p className="text-xs text-silver-mist">
              {lang === "zh" ? "距离回满时间" : lang === "ja" ? "全回復まで" : "Time Until Full"}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-silver-accent">
              {formatDuration(stats.secToFull)}
            </p>
            <p className="mt-1 text-xs text-slate-300">
              {lang === "zh" ? "满体钟点：" : lang === "ja" ? "全回復時刻：" : "Full at: "}
              <strong className="text-white">
                {stats.fullDate.toLocaleString(locale, { weekday: "short", hour: "2-digit", minute: "2-digit" })}
              </strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
