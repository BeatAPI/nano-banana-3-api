/**
 * Zero-key BeatAPI cost estimator for Nano Banana 3 (live baseline: nano-banana-2.1).
 */
export const PRICING = [
  {
    "tier": "1K (nano-banana-2.1, live)",
    "rate": 0.016,
    "note": "$0.016 per image (up to 14 free refs)"
  },
  {
    "tier": "2K (nano-banana-2.1, live)",
    "rate": 0.018,
    "note": "$0.018 per image (up to 14 free refs)"
  },
  {
    "tier": "4K (nano-banana-2.1, live)",
    "rate": 0.035,
    "note": "$0.035 per image (up to 14 free refs)"
  },
  {
    "tier": "4K (nano-banana-pro, live)",
    "rate": 0.044,
    "note": "$0.044 per image (Pro tier)"
  }
];

export function estimateCost(tierIndex = 0, units = 1) {
  const row = PRICING[tierIndex] ?? PRICING[0];
  return {
    tier: row.tier,
    unit: "image",
    units,
    rateUsd: row.rate,
    totalUsd: Number((row.rate * units).toFixed(4)),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const units = Number(process.argv[2] || 1);
  console.table(PRICING.map((_, i) => estimateCost(i, units)));
}
