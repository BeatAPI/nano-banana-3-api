/**
 * Zero-key BeatAPI cost estimator for live nano-banana-3-beta (26%–85% off Google official list).
 */
export const PRICING = [
  {
    "tier": "1K (nano-banana-3-beta)",
    "rate": 0.025,
    "note": "26% off Google list ($0.0336/img)"
  },
  {
    "tier": "2K (nano-banana-3-beta)",
    "rate": 0.025,
    "note": "50% off Google list ($0.0504/img)"
  },
  {
    "tier": "4K (nano-banana-3-beta)",
    "rate": 0.035,
    "note": "69% off Google list ($0.1130/img)"
  },
  {
    "tier": "8K (nano-banana-3-beta)",
    "rate": 0.05,
    "note": "85% off Google list ($0.3402/img · defaults to jpeg)"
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
