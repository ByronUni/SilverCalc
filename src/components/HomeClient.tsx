"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SILVER_LAUNCH_META, formatDuration } from "@/lib/silver-config";
import { useLang } from "@/lib/i18n";

export function HomeClient() {
  const { lang } = useLang();
  const [secLeft, setSecLeft] = useState<number>(0);

  useEffect(() => {
    const target = new Date(SILVER_LAUNCH_META.launchDateIso).getTime();
    const tick = () => setSecLeft(Math.max(0, Math.floor((target - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const cards = [
    {
      href: "/codes/",
      badge: lang === "zh" ? "开服首日必领" : lang === "ja" ? "リリース記念" : "LAUNCH DAY LIVE",
      title: lang === "zh" ? "1.0 公测兑换码汇总" : lang === "ja" ? "Ver1.0 交換コード一覧" : "Silver Palace Redeem Codes",
      desc:
        lang === "zh"
          ? "一键复制 1.0 公测有效兑换码与奖励说明，开服第一时间持续核验更新。"
          : lang === "ja"
          ? "Ver1.0の最新交換コードをワンクリックでコピー。配信開始後に随時検証更新。"
          : "One-click copy list of active Version 1.0 redeem codes, rewards, and redemption steps updated for global launch.",
      cta: lang === "zh" ? "查看兑换码 →" : lang === "ja" ? "コードを見る →" : "Open Redeem Codes →",
    },
    {
      href: "/pity-calculator/",
      badge: lang === "zh" ? "精确马尔可夫引擎" : lang === "ja" ? "厳密確率計算" : "EXACT MARKOV MATH",
      title: lang === "zh" ? "抽卡概率与保底计算器" : lang === "ja" ? "ガチャ天井・確率計算機" : "Gacha & Pity Calculator",
      desc:
        lang === "zh"
          ? "输入当前代币、抽卡券与已垫抽数，精准计算拿下当期 UP 角色的概率与大保底缺口。"
          : lang === "ja"
          ? "所持通貨・チケット・天井カウントからピックアップ獲得確率と必要回数を算出。"
          : "Calculate your exact featured character probability, soft/hard pity thresholds, and remaining currency needed.",
      cta: lang === "zh" ? "进入抽卡计算 →" : lang === "ja" ? "確率を計算 →" : "Calculate Pull Odds →",
    },
    {
      href: "/stamina-timer/",
      badge: lang === "zh" ? "防爆体倒计时" : lang === "ja" ? "回復タイマー" : "LIVE RECOVERY TIMER",
      title: lang === "zh" ? "体力恢复倒计时" : lang === "ja" ? "スタミナ回復タイマー" : "Stamina Recovery Timer",
      desc:
        lang === "zh"
          ? "实时追踪体力回满倒计时与本地钟点，告别溢出浪费。"
          : lang === "ja"
          ? "スタミナ全回復までの時間と到達時刻をリアルタイム表示。"
          : "Track live stamina recovery and exact local clock time until full cap so you never waste daily regen.",
      cta: lang === "zh" ? "打开体力计时 →" : lang === "ja" ? "タイマーを開く →" : "Open Stamina Timer →",
    },
  ];

  return (
    <div className="space-y-12">
      <section className="rounded-2xl border border-silver-border bg-gradient-to-br from-silver-card via-silver-surface to-silver-bg p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded border border-silver-accent/40 bg-silver-accent/10 px-2.5 py-1 text-xs font-bold tracking-wider text-silver-accent">
            SILVER PALACE · {SILVER_LAUNCH_META.version}
          </span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-mono font-bold text-emerald-300">
            {secLeft > 0
              ? `${lang === "zh" ? "全球公测倒计时：" : lang === "ja" ? "配信まで：" : "Launch in "}${formatDuration(secLeft)}`
              : lang === "zh"
              ? "1.0 全球公测已上线"
              : lang === "ja"
              ? "Ver1.0 配信中"
              : "VERSION 1.0 LIVE"}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
          {lang === "zh"
            ? "《白银之城》1.0 开服兑换码与数值规划工具箱"
            : lang === "ja"
            ? "白銀の城（Silver Palace）交換コード＆計算ツール"
            : "Silver Palace Redeem Codes, Pity & Stamina Calculators"}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {lang === "zh"
            ? "面向 PC / PS5 / 移动端玩家的一站式轻量化工具：开服第一时间核验有效兑换码、精确抽卡保底概率引擎与防爆体倒计时，100% 浏览器本地秒开。"
            : lang === "ja"
            ? "PC / PS5 / モバイル対応の軽量ツール集。最新交換コード、ガチャ確率計算、スタミナ回復タイマーをブラウザだけで即座に使えます。"
            : "Fast, browser-side utilities for Silver Palace detectives across PC, PS5, and Mobile. Grab verified launch redeem codes, plan your pulls, and time your stamina."}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/codes/"
            className="rounded-lg bg-silver-accent px-5 py-2.5 text-sm font-bold text-black transition hover:brightness-110"
          >
            {lang === "zh" ? "抢先看 1.0 兑换码" : lang === "ja" ? "最新コードを見る" : "View Redeem Codes"}
          </Link>
          <Link
            href="/pity-calculator/"
            className="rounded-lg border border-silver-border bg-silver-card px-5 py-2.5 text-sm font-semibold text-white transition hover:border-silver-accent"
          >
            {lang === "zh" ? "抽卡保底计算器" : lang === "ja" ? "ガチャ計算機" : "Pity Calculator"}
          </Link>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group flex flex-col justify-between rounded-xl border border-silver-border bg-silver-card p-6 transition hover:border-silver-accent/70 hover:-translate-y-0.5"
          >
            <div>
              <span className="text-[11px] font-bold tracking-wider text-silver-accent">
                {c.badge}
              </span>
              <h2 className="mt-2 text-lg font-bold text-white group-hover:text-silver-accent">
                {c.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{c.desc}</p>
            </div>
            <p className="mt-5 text-xs font-bold text-silver-accent">{c.cta}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
