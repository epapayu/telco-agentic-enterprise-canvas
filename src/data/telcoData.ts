import type { Directorate, SummaryStats } from './types.ts';
import { cxDirectorate } from './directorates/cx.ts';
import { networkDirectorate } from './directorates/network.ts';
import { bssOssDirectorate } from './directorates/bss_oss.ts';
import { b2bDirectorate } from './directorates/b2b.ts';
import { securityDirectorate } from './directorates/security.ts';
import { cloudItDirectorate } from './directorates/cloud_it.ts';
import { productDirectorate } from './directorates/product.ts';
import { financeDirectorate } from './directorates/finance.ts';
import { regulatoryDirectorate } from './directorates/regulatory.ts';
import { salesMarketingDirectorate } from './directorates/sales_marketing.ts';
import { dataAiDirectorate } from './directorates/data_ai.ts';
import { fieldOpsDirectorate } from './directorates/field_ops.ts';
import { wholesaleDirectorate } from './directorates/wholesale.ts';
import { hrWorkforceDirectorate } from './directorates/hr_workforce.ts';
import { partnerEcosystemDirectorate } from './directorates/partner_ecosystem.ts';

import { getJourneyCsvDataset } from './generators/csvGenerators.ts';
import { getJourneyBusinessImpact } from './generators/impactGenerators.ts';

export type * from './types.ts';
export { getJourneyCsvDataset, getJourneyBusinessImpact };

// Backward compatibility interfaces matching existing component usage
export type ProcessStep = import('./types.ts').JourneyStep;
export type OperatingJourney = import('./types.ts').OperatingProcessJourney;
export type AgentSpec = import('./types.ts').AgentSpec;

const rawDirectorates: Directorate[] = [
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

export const TELCO_DIRECTORATES: Directorate[] = rawDirectorates.map((dir) => {
  const subOrgs = dir.subOrganizations && dir.subOrganizations.length > 0
    ? dir.subOrganizations
    : ['Core Strategy & Planning', 'Operations & Service Management', 'Analytics & Governance'];

  const journeys = dir.journeys.map((j, idx) => {
    const assignedSubOrg = j.subOrganization || subOrgs[idx % subOrgs.length];
    const impact = j.businessImpact || j.businessImpactMetrics || getJourneyBusinessImpact(j);
    return {
      ...j,
      subOrganization: assignedSubOrg,
      businessImpactMetrics: impact,
      businessImpact: impact,
      csvDataset: j.csvDataset || getJourneyCsvDataset(j.id),
    };
  });

  const agents = dir.agents.map((a, idx) => {
    const assignedSubOrg = a.subOrganization || subOrgs[idx % subOrgs.length];
    return {
      ...a,
      subOrganization: assignedSubOrg,
    };
  });

  return {
    ...dir,
    subOrganizations: subOrgs,
    journeys,
    agents,
  };
});

// Dynamically compute summary stats across all 15 directorates
const totalJourneysCount = TELCO_DIRECTORATES.reduce((acc, d) => acc + d.journeys.length, 0);
const allAgents = TELCO_DIRECTORATES.flatMap((d) => d.agents);
const noCodeCount = allAgents.filter((a) => a.type === 'no-code' || a.type === 'No-Code').length;
const highCodeCount = allAgents.filter((a) => a.type === 'high-code' || a.type === 'High-Code').length;

export const SUMMARY_STATS: SummaryStats = {
  totalDirectorates: TELCO_DIRECTORATES.length,
  totalJourneys: totalJourneysCount,
  totalAgents: allAgents.length,
  noCodeAgentsCount: noCodeCount,
  highCodeAgentsCount: highCodeCount,
  etomCompliancePct: 100,
};
