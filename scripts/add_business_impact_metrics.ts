import fs from 'fs';
import path from 'path';

const METRIC_RANGES: Record<string, { mttr: [number, number]; opex: [number, number]; churn: [number, number]; csat: [number, number] }> = {
  cx: { mttr: [35, 55], opex: [150000, 450000], churn: [3.5, 7.5], csat: [12.0, 18.5] },
  network: { mttr: [55, 85], opex: [400000, 950000], churn: [1.5, 4.0], csat: [6.0, 12.0] },
  bss_oss: { mttr: [40, 75], opex: [250000, 750000], churn: [2.0, 5.0], csat: [8.0, 14.0] },
  b2b: { mttr: [45, 80], opex: [500000, 1500000], churn: [2.5, 6.5], csat: [9.0, 16.0] },
  security: { mttr: [60, 90], opex: [300000, 1000000], churn: [1.0, 3.5], csat: [5.0, 10.0] },
  cloud_it: { mttr: [45, 75], opex: [250000, 800000], churn: [1.5, 4.5], csat: [7.0, 13.0] },
  product: { mttr: [30, 60], opex: [150000, 500000], churn: [3.0, 8.0], csat: [10.0, 20.0] },
  finance: { mttr: [35, 65], opex: [450000, 1800000], churn: [1.2, 3.8], csat: [6.0, 12.0] },
  regulatory: { mttr: [35, 70], opex: [200000, 750000], churn: [1.0, 3.0], csat: [5.0, 10.0] },
  sales_marketing: { mttr: [25, 55], opex: [200000, 650000], churn: [4.0, 9.5], csat: [12.0, 22.0] },
  data_ai: { mttr: [45, 80], opex: [300000, 850000], churn: [2.0, 5.0], csat: [8.0, 15.0] },
  field_ops: { mttr: [40, 75], opex: [350000, 900000], churn: [2.0, 5.5], csat: [8.0, 15.0] },
  wholesale: { mttr: [35, 65], opex: [400000, 1200000], churn: [1.5, 4.0], csat: [6.0, 12.0] },
  hr_workforce: { mttr: [30, 60], opex: [100000, 400000], churn: [1.0, 3.0], csat: [7.0, 14.0] },
  partner_ecosystem: { mttr: [40, 75], opex: [200000, 700000], churn: [2.0, 5.0], csat: [8.0, 16.0] }
};

const dirDir = path.resolve(process.cwd(), 'src/data/directorates');
const files = fs.readdirSync(dirDir).filter(f => f.endsWith('.ts'));

let totalUpdatedJourneys = 0;

for (const file of files) {
  const dirId = file.replace('.ts', '');
  const filePath = path.join(dirDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');

  const range = METRIC_RANGES[dirId] || { mttr: [35, 65], opex: [200000, 600000], churn: [2.0, 5.0], csat: [8.0, 15.0] };

  // Match journey blocks by id: 'j-...'
  const journeyIdMatches = Array.from(content.matchAll(/id:\s*'(j-[a-z0-9_-]+)'/g));
  console.log(`File ${file}: found ${journeyIdMatches.length} journey IDs`);

  let journeyIndex = 0;

  // We can insert businessImpactMetrics into each journey block right before samplePayload:
  // Split content by "samplePayload:"
  const parts = content.split('samplePayload:');

  if (parts.length - 1 !== journeyIdMatches.length) {
    console.warn(`Mismatch in ${file}: ${journeyIdMatches.length} journey IDs vs ${parts.length - 1} samplePayload occurrences`);
  }

  let newContent = parts[0];
  for (let i = 1; i < parts.length; i++) {
    const idx = i - 1;
    const mttr = Math.round((range.mttr[0] + (idx / 9) * (range.mttr[1] - range.mttr[0])) * 10) / 10;
    const opex = Math.round((range.opex[0] + (idx / 9) * (range.opex[1] - range.opex[0])) / 5000) * 5000;
    const churn = Math.round((range.churn[0] + ((9 - idx) / 9) * (range.churn[1] - range.churn[0])) * 10) / 10;
    const csat = Math.round((range.csat[0] + (idx / 9) * (range.csat[1] - range.csat[0])) * 10) / 10;

    const metricsBlock = `businessImpactMetrics: {\n        mttrReductionPercent: ${mttr},\n        opexSavingsUSD: ${opex},\n        churnReductionPercent: ${churn},\n        csatUpliftPoints: ${csat},\n        mttrReduction: '-${mttr}%',\n        opexSavings: '$${opex.toLocaleString()}',\n        churnReduction: '-${churn}%',\n        csatUplift: '+${csat} pts'\n      },\n      samplePayload:`;

    newContent += metricsBlock + parts[i];
    totalUpdatedJourneys++;
  }

  fs.writeFileSync(filePath, newContent, 'utf-8');
}

console.log(`Done populating businessImpactMetrics across ${totalUpdatedJourneys} journeys!`);
