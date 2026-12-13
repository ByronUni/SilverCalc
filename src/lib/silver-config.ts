// ============================================================================
// SILVER PALACE (白银之城 / 白銀の城) — SINGLE-FILE 1.0 LAUNCH CONFIG
// Update ONLY this file on Dec 14, 2026 launch day, then git push to deploy!
// ============================================================================

export const SILVER_LAUNCH_META = {
  version: "1.0 — Burned to Cinders",
  launchDateIso: "2026-12-14T02:00:00Z", // Dec 14, 2026 10:00 UTC+8
  verifiedOnLaunch: false, // flip to true right after verifying 1.0 in-game rules
  lastUpdated: "2026-12-13",
};

export interface RedeemCode {
  code: string;
  rewards: { en: string; zh: string; ja: string };
  status: "active" | "pending" | "expired";
  added: string;
}

// Replace/append verified 1.0 launch codes on Dec 14!
export const REDEEM_CODES: RedeemCode[] = [
  {
    code: "LAUNCH-DAY-UPDATING",
    rewards: {
      en: "Version 1.0 launch codes will be verified & published here live on Dec 14, 2026",
      zh: "1.0 公测有效兑换码将于 2026-12-14 开服第一时间实测更新",
      ja: "Ver1.0リリース記念コードは12月14日の配信直後に検証・掲載予定",
    },
    status: "pending",
    added: "2026-12-14",
  },
];

// Modular gacha rules — update with exact 1.0 published rates on launch day
export const GACHA_RULES = {
  currencyName: { en: "Premium Currency", zh: "抽卡代币", ja: "ガチャ通貨" },
  currencyPerPull: 160,
  baseRate: 0.008, // 0.8% placeholder — verify 1.0 in-game notice!
  softPityStart: 65,
  softPityStep: 0.06,
  hardPity: 80,
  hasNextGuaranteeOn5050Loss: true, // standard 50/50 -> next 100% guarantee (max 160)
};

// Modular stamina rules — update with exact 1.0 regen rate & cap on launch day
export const STAMINA_RULES = {
  resourceName: { en: "Stamina", zh: "体力", ja: "スタミナ" },
  regenSecondsPerPoint: 360, // 6m/pt placeholder — verify 1.0 in-game!
  defaultCap: 240,
  presets: [160, 200, 240, 300],
};

export function getRateAtPity(pityBeforePull: number): number {
  const pullNum = pityBeforePull + 1;
  if (pullNum >= GACHA_RULES.hardPity) return 1.0;
  if (pullNum <= GACHA_RULES.softPityStart) return GACHA_RULES.baseRate;
  return Math.min(
    1.0,
    GACHA_RULES.baseRate + (pullNum - GACHA_RULES.softPityStart) * GACHA_RULES.softPityStep
  );
}

/**
 * Exact Markov DP for obtaining at least 1 featured SSR/5★/6★ character.
 */
export function calculateSilverFeaturedOdds(
  pulls: number,
  currentPity: number,
  isGuaranteedNext: boolean
): { probFeatured: number; probAnyTop: number; pullsToHardGuarantee: number } {
  const cap = GACHA_RULES.hardPity;
  const p0 = Math.max(0, Math.min(cap - 1, Math.floor(currentPity)));
  const n = Math.max(0, Math.min(400, Math.floor(pulls)));

  const pullsToHardGuarantee = isGuaranteedNext
    ? cap - p0
    : GACHA_RULES.hasNextGuaranteeOn5050Loss
    ? cap - p0 + cap
    : cap - p0;

  // State: (pity 0..cap-1, guaranteeFlag 0 or 1)
  let dp0 = new Float64Array(cap); // 50/50 state
  let dp1 = new Float64Array(cap); // guaranteed featured state
  if (isGuaranteedNext) dp1[p0] = 1.0;
  else dp0[p0] = 1.0;

  let probNoAny = 1.0;
  let pityAny = p0;

  for (let i = 1; i <= n; i++) {
    if (probNoAny > 0) {
      const rA = getRateAtPity(pityAny);
      probNoAny *= 1 - rA;
      pityAny = Math.min(cap - 1, pityAny + 1);
    }

    const next0 = new Float64Array(cap);
    const next1 = new Float64Array(cap);

    for (let p = 0; p < cap; p++) {
      const r = getRateAtPity(p);
      const m0 = dp0[p];
      if (m0 > 0) {
        if (r < 1.0) next0[p + 1] += m0 * (1 - r);
        // 50% featured (done), 50% off-banner
        if (GACHA_RULES.hasNextGuaranteeOn5050Loss) next1[0] += m0 * r * 0.5;
        else next0[0] += m0 * r * 0.5;
      }
      const m1 = dp1[p];
      if (m1 > 0) {
        if (r < 1.0) next1[p + 1] += m1 * (1 - r);
        // 100% featured (done)
      }
    }

    dp0 = next0;
    dp1 = next1;
  }

  let probNotFeatured = 0;
  for (let p = 0; p < cap; p++) probNotFeatured += dp0[p] + dp1[p];

  return {
    probFeatured: Math.max(0, Math.min(1, 1 - probNotFeatured)),
    probAnyTop: Math.max(0, Math.min(1, 1 - probNoAny)),
    pullsToHardGuarantee,
  };
}

export function formatDuration(totalSeconds: number): string {
  if (totalSeconds <= 0) return "00h 00m 00s";
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${String(hrs).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`;
}
