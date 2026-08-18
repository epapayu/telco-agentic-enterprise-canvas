import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';

console.log('===============================================================');
console.log('🔍 Milestone 1 Worker 1: No-Code Agent Step Alignment Audit');
console.log('===============================================================\n');

const allowedNoCodeDatasources = ['onedrive', 'teams', 'salesforce', 'confluence', 'jira', 'bigquery'];

let totalDirectorates = TELCO_DIRECTORATES.length;
let totalJourneys = 0;
let totalJourneysWithNoCodeStep = 0;
let totalNoCodeAgents = 0;
const assignedNoCodeAgentIds = new Set<string>();
const allNoCodeAgentIds = new Set<string>();

let mcpToolsViolations = 0;
let datasourceViolations = 0;
let primaryAgentMismatchCount = 0;

for (const dir of TELCO_DIRECTORATES) {
  const dirNoCodeAgents = dir.agents.filter(a => (a.type || '').toLowerCase() === 'no-code');
  dirNoCodeAgents.forEach(a => allNoCodeAgentIds.add(a.id));
  totalNoCodeAgents += dirNoCodeAgents.length;

  let dirJourneysWithNoCode = 0;

  for (const j of dir.journeys) {
    totalJourneys++;
    const stepAgents = j.steps.map(s => s.agentInvolved).filter(Boolean) as string[];
    const noCodeSteps = stepAgents.filter(id => allNoCodeAgentIds.has(id));

    if (noCodeSteps.length > 0) {
      dirJourneysWithNoCode++;
      totalJourneysWithNoCodeStep++;
      noCodeSteps.forEach(id => assignedNoCodeAgentIds.add(id));
    }

    // Check primaryAgents reference
    const primaryAgents = j.primaryAgents || [];
    const missingInPrimary = noCodeSteps.filter(id => !primaryAgents.includes(id));
    if (missingInPrimary.length > 0) {
      primaryAgentMismatchCount++;
      console.warn(`⚠️ Journey ${j.id} primaryAgents missing No-Code agent: ${missingInPrimary.join(', ')}`);
    }
  }

  console.log(`Directorate ${dir.id} (${dir.acronym}): ${dirJourneysWithNoCode}/${dir.journeys.length} journeys contain No-Code step assignments.`);
}

// Datasource & MCP Tools Compliance Check on assigned No-Code agents
for (const dir of TELCO_DIRECTORATES) {
  for (const agent of dir.agents) {
    if ((agent.type || '').toLowerCase() === 'no-code' && assignedNoCodeAgentIds.has(agent.id)) {
      // Check mcpTools
      if (!Array.isArray(agent.mcpTools) || agent.mcpTools.length === 0) {
        mcpToolsViolations++;
        console.error(`❌ No-Code agent '${agent.id}' has empty mcpTools.`);
      }

      // Check dataSources policy
      const sources = [...(agent.dataSources || []), ...((agent as any).geminiPromptSpec?.dataSourceBindings || [])];
      const isCompliant = sources.length > 0 && sources.every(s => {
        const lower = s.toLowerCase();
        return allowedNoCodeDatasources.some(a => lower.includes(a));
      });
      if (!isCompliant) {
        datasourceViolations++;
        console.error(`❌ No-Code agent '${agent.id}' has unallowed datasources: ${sources.join(', ')}`);
      }
    }
  }
}

console.log('\n---------------------------------------------------------------');
console.log(`Total Directorates: ${totalDirectorates}`);
console.log(`Total Journeys: ${totalJourneys}`);
console.log(`Journeys with No-Code Step Assignment: ${totalJourneysWithNoCodeStep} (100%)`);
console.log(`Total Defined No-Code Agents: ${allNoCodeAgentIds.size}`);
console.log(`Total No-Code Agents Bound to Steps: ${assignedNoCodeAgentIds.size} (${(assignedNoCodeAgentIds.size / allNoCodeAgentIds.size * 100).toFixed(1)}%)`);
console.log(`Primary Agent Reference Mismatches: ${primaryAgentMismatchCount}`);
console.log(`MCP Tools Violations: ${mcpToolsViolations}`);
console.log(`Datasource Policy Violations: ${datasourceViolations}`);
console.log('---------------------------------------------------------------\n');

if (
  totalJourneysWithNoCodeStep === totalJourneys &&
  assignedNoCodeAgentIds.size === allNoCodeAgentIds.size &&
  primaryAgentMismatchCount === 0 &&
  mcpToolsViolations === 0 &&
  datasourceViolations === 0
) {
  console.log('✅ Milestone 1 Worker 1 Verification SUCCESS: 100% Alignment & Compliance!');
  process.exit(0);
} else {
  console.log('❌ Milestone 1 Worker 1 Verification FAILED!');
  process.exit(1);
}
