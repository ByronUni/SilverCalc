// ============================================================================
// SILVER PALACE (白银之城 / 白銀の城) — VERIFIED VERSION 1.0 LAUNCH CONFIG
// Verified on Dec 14, 2026 Global Launch (Version 1.0: Burned to Cinders)
// ============================================================================

export const SILVER_LAUNCH_META = {
  version: "1.0 — Burned to Cinders",
  launchDateIso: "2026-12-14T02:00:00Z",
  verifiedOnLaunch: true,
  lastUpdated: "2026-12-21",
};

export interface RedeemCode {
  code: string;
  rewards: { en: string; zh: string; ja: string };
  status: "active" | "pending" | "expired";
  added: string;
  expires?: string;
}

export const REDEEM_CODES: RedeemCode[] = [
  {
    code: "SILVERPALACE1214",
    rewards: {
      en: "Reactor Crystal ×1,600 (10-pull), Ounce ×30,000, The Science of All Things Vol. I ×40, Paper Bookmark of Conspiracy ×40, Instinct Cache Crate ×10, Standard Polymerised Concentrate ×4, Everburning Chainsword ×1, Embryo in a Bottle ×1, Twin Argent Strands ×1",
      zh: "反应晶体 ×1,600（十连抽）、盎司 ×30,000、万物之理·卷一 ×40、阴谋纸书签 ×40、本能补给箱 ×10、标准聚合浓缩液 ×4、永燃链锯剑 ×1、瓶中胚胎 ×1、双生银丝 ×1",
      ja: "リアクタークリスタル ×1,600（10連分）、オンス ×30,000、育成素材・装備セット一式",
    },
    status: "active",
    added: "2026-12-14",
    expires: "2026-12-21 23:59 UTC+8 (Last Chance!)",
  },
  {
    code: "SILVERPALACESPB",
    rewards: {
      en: "Ounce ×20,000, The Science of All Things: Volume III ×3, Gold Bookmark of Simulation ×3",
      zh: "盎司 ×20,000、万物之理·卷三 ×3、模拟金书签 ×3",
      ja: "オンス ×20,000、万物の理・巻三 ×3、シミュレーション金しおり ×3",
    },
    status: "active",
    added: "2026-12-15",
  },
  {
    code: "SP1214",
    rewards: {
      en: "Ounce ×20,000, The Science of All Things: Volume III ×2, Gold Bookmark of Simulation ×2",
      zh: "盎司 ×20,000、万物之理·卷三 ×2、模拟金书签 ×2",
      ja: "オンス ×20,000、万物の理・巻三 ×2、シミュレーション金しおり ×2",
    },
    status: "active",
    added: "2026-12-15",
  },
  {
    code: "SP777",
    rewards: {
      en: "Ounce ×20,000, The Science of All Things: Volume III ×2, Gold Bookmark of Simulation ×2",
      zh: "盎司 ×20,000、万物之理·卷三 ×2、模拟金书签 ×2",
      ja: "オンス ×20,000、万物の理・巻三 ×2、シミュレーション金しおり ×2",
    },
    status: "active",
    added: "2026-12-15",
  },
  {
    code: "SP888",
    rewards: {
      en: "Ounce ×20,000, The Science of All Things: Volume III ×2, Gold Bookmark of Simulation ×2",
      zh: "盎司 ×20,000、万物之理·卷三 ×2、模拟金书签 ×2",
      ja: "オンス ×20,000、万物の理・巻三 ×2、シミュレーション金しおり ×2",
    },
    status: "active",
    added: "2026-12-15",
  },
  {
    code: "SILVERGIFT",
    rewards: {
      en: "Ounce ×20,000, The Science of All Things: Volume III ×2, Gold Bookmark of Simulation ×2",
      zh: "盎司 ×20,000、万物之理·卷三 ×2、模拟金书签 ×2",
      ja: "オンス ×20,000、万物の理・巻三 ×2、シミュレーション金しおり ×2",
    },
    status: "active",
    added: "2026-12-15",
  },
  {
    code: "JPOOH",
    rewards: {
      en: "Ounce ×20,000, The Science of All Things: Volume III ×2, Gold Bookmark of Simulation ×2 (Region-dependent)",
      zh: "盎司 ×20,000、万物之理·卷三 ×2、模拟金书签 ×2（部分区服可用）",
      ja: "オンス ×20,000、万物の理・巻三 ×2、シミュレーション金しおり ×2（一部地域対応）",
    },
    status: "active",
    added: "2026-12-15",
  },
];

// Official Version 1.0 Gacha Rules
export const GACHA_RULES = {
  currencyName: { en: "Reactor Crystals", zh: "反应晶体", ja: "リアクタークリスタル" },
  ticketName: { en: "Judgement Shots", zh: "审视弹（限定抽卡券）", ja: "審視弾（限定チケット）" },
  currencyPerPull: 160,
  // Limited Character Banner (Repertoire): 0.4% base featured 5★, 100-pull hard guarantee (no 50/50 loss reset!), carries over
  baseRate: 0.004,
  hardPity: 100,
  // Limited Motive / Weapon Banner (Monologue): 0.4% base, 80-pull hard pity with 50/50, carries over
  motiveHardPity: 80,
};

// Official Version 1.0 Stamina (Vitality) Rules
export const STAMINA_RULES = {
  resourceName: { en: "Vitality", zh: "活力 / 体力", ja: "バイタリティ（スタミナ）" },
  regenSecondsPerPoint: 360, // 1 Vitality every 6 minutes (240 / 24h)
  defaultCap: 240,
  presets: [120, 180, 240],
};

/**
 * Exact probability for Silver Palace Limited Character Banner (Repertoire):
 * - Base featured 5★ drop rate = 0.4% per pull
 * - Hard guarantee = 100 pulls (standard 5★ drops do NOT reset the 100-pull counter; pity carries over!)
 * Also supports Motive/Weapon Banner (80-pull 50/50 mode).
 */
export function calculateSilverFeaturedOdds(
  pulls: number,
  currentPity: number,
  bannerType: "character" | "motive" = "character",
  isGuaranteedMotive: boolean = false
): { probFeatured: number; pullsToHardGuarantee: number; crystalsNeededForGuarantee: number } {
  const n = Math.max(0, Math.min(400, Math.floor(pulls)));

  if (bannerType === "character") {
    const cap = GACHA_RULES.hardPity; // 100
    const p0 = Math.max(0, Math.min(cap - 1, Math.floor(currentPity)));
    const pullsToHardGuarantee = Math.max(0, cap - p0);
    const shortfall = Math.max(0, pullsToHardGuarantee - n);

    if (n >= pullsToHardGuarantee) {
      return {
        probFeatured: 1.0,
        pullsToHardGuarantee,
        crystalsNeededForGuarantee: 0,
      };
    }

    const probFeatured = 1 - Math.pow(1 - GACHA_RULES.baseRate, n);
    return {
      probFeatured: Math.max(0, Math.min(1, probFeatured)),
      pullsToHardGuarantee,
      crystalsNeededForGuarantee: shortfall * GACHA_RULES.currencyPerPull,
    };
  }

  // Limited Motive / Weapon Banner: 80 hard pity, 50/50 split
  const cap = GACHA_RULES.motiveHardPity; // 80
  const p0 = Math.max(0, Math.min(cap - 1, Math.floor(currentPity)));
  const pullsToHardGuarantee = isGuaranteedMotive ? cap - p0 : cap - p0 + cap;
  const shortfall = Math.max(0, pullsToHardGuarantee - n);

  let dp0 = new Float64Array(cap);
  let dp1 = new Float64Array(cap);
  if (isGuaranteedMotive) dp1[p0] = 1.0;
  else dp0[p0] = 1.0;

  for (let i = 1; i <= n; i++) {
    const next0 = new Float64Array(cap);
    const next1 = new Float64Array(cap);
    for (let p = 0; p < cap; p++) {
      const r = p + 1 >= cap ? 1.0 : GACHA_RULES.baseRate;
      const m0 = dp0[p];
      if (m0 > 0) {
        if (r < 1.0) next0[p + 1] += m0 * (1 - r);
        next1[0] += m0 * r * 0.5; // 50% off-banner -> next guaranteed
      }
      const m1 = dp1[p];
      if (m1 > 0) {
        if (r < 1.0) next1[p + 1] += m1 * (1 - r);
      }
    }
    dp0 = next0;
    dp1 = next1;
  }

  let probNot = 0;
  for (let p = 0; p < cap; p++) probNot += dp0[p] + dp1[p];

  return {
    probFeatured: Math.max(0, Math.min(1, 1 - probNot)),
    pullsToHardGuarantee,
    crystalsNeededForGuarantee: shortfall * GACHA_RULES.currencyPerPull,
  };
}

export function formatDuration(totalSeconds: number): string {
  if (totalSeconds <= 0) return "00h 00m 00s";
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${String(hrs).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`;
}
