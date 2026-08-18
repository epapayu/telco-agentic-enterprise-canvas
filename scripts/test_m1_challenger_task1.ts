import fs from 'fs';
import path from 'path';
import { cxDirectorate } from '../src/data/directorates/cx.ts';
import { networkDirectorate } from '../src/data/directorates/network.ts';
import { bssOssDirectorate } from '../src/data/directorates/bss_oss.ts';
import { b2bDirectorate } from '../src/data/directorates/b2b.ts';
import { securityDirectorate } from '../src/data/directorates/security.ts';
import { cloudItDirectorate } from '../src/data/directorates/cloud_it.ts';
import { productDirectorate } from '../src/data/directorates/product.ts';
import { financeDirectorate } from '../src/data/directorates/finance.ts';
import { regulatoryDirectorate } from '../src/data/directorates/regulatory.ts';
import { salesMarketingDirectorate } from '../src/data/directorates/sales_marketing.ts';
import { dataAiDirectorate } from '../src/data/directorates/data_ai.ts';
import { fieldOpsDirectorate } from '../src/data/directorates/field_ops.ts';
import { wholesaleDirectorate } from '../src/data/directorates/wholesale.ts';
import { hrWorkforceDirectorate } from '../src/data/directorates/hr_workforce.ts';
import { partnerEcosystemDirectorate } from '../src/data/directorates/partner_ecosystem.ts';

const rawDirectorates = [
  cxDirectorate,
  networkDirectorate,
  bssOssDirectorate,
  b2bDirectorate,
  securityDirectorate,
  cloudItDirectorate,
  productDirectorate,
  financeDirectorate,
  regulatoryDirectorate,
  salesMarketingDirectorate,
  dataAiDirectorate,
  fieldOpsDirectorate,
  wholesaleDirectorate,
  hrWorkforceDirectorate,
  partnerEcosystemDirectorate,
];

console.log('====================================================');
console.log('🧪 EMPIRICAL CHALLENGER - TASK 1 DIRECT CHECK');
console.log('====================================================\n');

let pass = true;

// Requirement 1: Exactly 150 process journeys exist across 15 directorate files
const directoratesCount = rawDirectorates.length;
console.log(`Directorates count: ${directoratesCount} (Expected: 15)`);

let totalJourneysCount = 0;
const journeyCountsPerDirectorate: Record<string, number> = {};

for (const dir of rawDirectorates) {
  const count = dir.journeys ? dir.journeys.length : 0;
  journeyCountsPerDirectorate[dir.id] = count;
  totalJourneysCount += count;
}

console.log(`Total Journeys count across raw directorate files: ${totalJourneysCount} (Expected: 150)`);

if (directoratesCount !== 15) {
  console.error(`❌ FAIL: Directorate count is ${directoratesCount}, expected 15.`);
  pass = false;
} else {
  console.log(`✅ PASS: Directorate count is 15.`);
}

if (totalJourneysCount !== 150) {
  console.error(`❌ FAIL: Process journey count is ${totalJourneysCount}, expected 150.`);
  pass = false;
} else {
  console.log(`✅ PASS: Process journey count is 150 across 15 directorate files.`);
}

// Requirement 2: 100% of the 150 raw process journey objects have non-empty, valid subOrganization string values
let journeysWithoutSubOrg = 0;
let emptySubOrgCount = 0;

for (const dir of rawDirectorates) {
  for (const j of dir.journeys) {
    if (j.subOrganization === undefined || j.subOrganization === null) {
      journeysWithoutSubOrg++;
      console.error(`❌ Missing subOrganization in raw journey object ${j.id} (directorate: ${dir.id})`);
    } else if (typeof j.subOrganization !== 'string' || j.subOrganization.trim() === '') {
      emptySubOrgCount++;
      console.error(`❌ Empty/invalid subOrganization string in raw journey object ${j.id} (directorate: ${dir.id}): "${j.subOrganization}"`);
    }
  }
}

const totalSubOrgFailures = journeysWithoutSubOrg + emptySubOrgCount;
console.log(`SubOrganization raw check: ${totalJourneysCount - totalSubOrgFailures}/${totalJourneysCount} valid non-empty strings.`);

if (totalSubOrgFailures > 0) {
  console.error(`❌ FAIL: ${totalSubOrgFailures} raw process journey objects lack valid non-empty subOrganization string values.`);
  pass = false;
} else {
  console.log(`✅ PASS: 100% of raw process journey objects have non-empty, valid subOrganization string values.`);
}

// Requirement 3: All 7 TMF Open API codes (TMF620, TMF622, TMF638, TMF641, TMF642, TMF674, TMF688) appear in step annotations
const requiredTmfCodes = ['TMF620', 'TMF622', 'TMF638', 'TMF641', 'TMF642', 'TMF674', 'TMF688'];
const foundTmfCodes = new Map<string, number>();
requiredTmfCodes.forEach(code => foundTmfCodes.set(code, 0));

for (const dir of rawDirectorates) {
  for (const j of dir.journeys) {
    for (const step of j.steps) {
      const stepStr = JSON.stringify(step);
      for (const code of requiredTmfCodes) {
        if (stepStr.includes(code)) {
          foundTmfCodes.set(code, (foundTmfCodes.get(code) || 0) + 1);
        }
      }
    }
  }
}

console.log('\nTMF Open API Codes Frequency in Step Annotations:');
let missingTmfCodes = 0;
for (const code of requiredTmfCodes) {
  const count = foundTmfCodes.get(code) || 0;
  if (count > 0) {
    console.log(`  ✓ ${code}: ${count} occurrences`);
  } else {
    console.error(`  ❌ ${code}: 0 occurrences (MISSING)`);
    missingTmfCodes++;
  }
}

if (missingTmfCodes > 0) {
  console.error(`❌ FAIL: ${missingTmfCodes} TMF Open API codes missing from step annotations.`);
  pass = false;
} else {
  console.log(`✅ PASS: All 7 TMF Open API codes appear in step annotations.`);
}

console.log('\n====================================================');
if (pass) {
  console.log('🎉 TASK 1 EMPIRICAL VERDICT: PASSED');
  process.exit(0);
} else {
  console.error('💥 TASK 1 EMPIRICAL VERDICT: FAILED');
  process.exit(1);
}
