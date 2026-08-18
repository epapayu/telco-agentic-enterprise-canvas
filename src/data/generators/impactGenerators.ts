import type { BusinessImpactMetrics, OperatingProcessJourney } from '../types.ts';

export function getJourneyBusinessImpact(
  journey: Partial<OperatingProcessJourney> & { id: string; title?: string; name?: string }
): BusinessImpactMetrics {
  const idStr = journey.id || 'j-01';
  let hash = 0;
  for (let i = 0; i < idStr.length; i++) {
    hash = (hash << 5) - hash + idStr.charCodeAt(i);
    hash |= 0;
  }
  const posHash = Math.abs(hash);

  const mttrVal = 25 + (posHash % 41); // 25% - 65%
  const opexVal = 85000 + (posHash % 37) * 12500; // $85,000 - $535,000
  const churnVal = (1.2 + ((posHash % 35) / 10)).toFixed(1); // 1.2% - 4.6%
  const csatVal = (8.5 + ((posHash % 140) / 10)).toFixed(1); // 8.5 - 22.5

  return {
    mttrReductionPercent: mttrVal,
    opexSavingsUSD: opexVal,
    churnReductionPercent: parseFloat(churnVal),
    csatUpliftPoints: parseFloat(csatVal),
    mttrReduction: `-${mttrVal}%`,
    opexSavings: `$${opexVal.toLocaleString()}/yr`,
    churnReduction: `-${churnVal}%`,
    csatUplift: `+${csatVal}%`,
  };
}
