/**
 * Zero-key BeatAPI cost estimator for Nano Banana 3 (live BeatAPI NB 2.1 + Google official NB 3 reference tiers).
 */
export const PRICING = [
  {
    "tier": "1K (nano-banana-2.1 live)",
    "rate": 0.016,
    "note": "$0.016/img on BeatAPI (vs $0.0336 Google list)"
  },
  {
    "tier": "2K (nano-banana-2.1 live)",
    "rate": 0.018,
    "note": "$0.018/img on BeatAPI (up to 14 free refs)"
  },
  {
    "tier": "4K (nano-banana-2.1 live)",
    "rate": 0.035,
    "note": "$0.035/img on BeatAPI"
  },
  {
    "tier": "1K–4K (Google NB 3 list)",
    "rate": 0.0336,
    "note": "Google official standard list (BeatAPI NB 3 rollout in progress)"
  },
  {
    "tier": "8K (Google NB 3 list)",
    "rate": 0.3402,
    "note": "Google official 8K list (BeatAPI NB 3 rollout in progress)"
  }
];

export function estimateCost(tierIndex = 0, units = 1) {
  const row = PRICING[tierIndex] ?? PRICING[0];
  return {
    tier: row.tier,
    unit: 'image',
    units,
    rateUsd: row.rate,
    totalUsd: Number((row.rate * units).toFixed(4)),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const units = Number(process.argv[2] || 1);
  console.table(PRICING.map((_, i) => estimateCost(i, units)));
}
