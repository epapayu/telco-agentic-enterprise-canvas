import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';

console.log('===============================================================');
console.log('🔍 Reviewer 2 - Detailed Verification Script');
console.log('===============================================================\n');

// 1. Global Agent Registry
const allAgentsMap = new Map<string, any>();
const globalAgentIds = new Set<string>();
TELCO_DIRECTORATES.forEach((d) => {
  d.agents.forEach((a) => {
    allAgentsMap.set(a.id, a);
    globalAgentIds.add(a.id);
  });
});

console.log(`Total defined agents across all directorates: ${globalAgentIds.size}`);

// 2. Referential Integrity Check (step.agentInvolved -> AgentSpec.id)
console.log('\n--- Checking Task 2: Referential Integrity (step.agentInvolved -> AgentSpec.id) ---');
let totalStepsChecked = 0;
let totalStepsWithAgent = 0;
let referentialIntegrityFailures = 0;
const stepIntegrityErrors: string[] = [];

TELCO_DIRECTORATES.forEach((d) => {
  const dirAgentIds = new Set(d.agents.map((a) => a.id));
  d.journeys.forEach((j) => {
    j.steps.forEach((s) => {
      totalStepsChecked++;
      if (s.agentInvolved && s.agentInvolved.trim().length > 0) {
        totalStepsWithAgent++;
        const agentId = s.agentInvolved.trim();
        // Check if agent exists in directorate or globally
        const existsLocal = dirAgentIds.has(agentId);
        const existsGlobal = globalAgentIds.has(agentId);
        if (!existsGlobal) {
          referentialIntegrityFailures++;
          stepIntegrityErrors.push(
            `[GLOBAL MISMATCH] Directorate '${d.id}', Journey '${j.id}', Step ${s.stepNumber} ('${s.name}'): agentInvolved '${agentId}' does NOT exist in any AgentSpec!`
          );
        } else if (!existsLocal) {
          stepIntegrityErrors.push(
            `[CROSS-DIR NOTICE] Directorate '${d.id}', Journey '${j.id}', Step ${s.stepNumber} ('${s.name}'): agentInvolved '${agentId}' exists in another directorate (${allAgentsMap.get(agentId)?.directorateId}).`
          );
        }
      }
    });
  });
});

console.log(`Total steps checked: ${totalStepsChecked}`);
console.log(`Steps with agentInvolved specified: ${totalStepsWithAgent}`);
console.log(`Referential Integrity Failures (Agent ID not defined anywhere): ${referentialIntegrityFailures}`);
if (stepIntegrityErrors.length > 0) {
  console.log('\nIntegrity Details:');
  stepIntegrityErrors.forEach((e) => console.log(`  - ${e}`));
} else {
  console.log('✅ 100% Referential Integrity verified for all step.agentInvolved!');
}

// 3. primaryAgents Verification (No-Code alongside High-Code)
console.log('\n--- Checking Task 3: primaryAgents (No-Code & High-Code Agent IDs) ---');
let totalJourneysChecked = 0;
let missingPrimaryAgentsCount = 0;
let invalidPrimaryAgentIdsCount = 0;
let journeysWithNoCodeInPrimary = 0;
let journeysWithHighCodeInPrimary = 0;
let journeysWithBothInPrimary = 0;
const primaryAgentsErrors: string[] = [];

TELCO_DIRECTORATES.forEach((d) => {
  d.journeys.forEach((j) => {
    totalJourneysChecked++;
    const primary = j.primaryAgents;
    if (!primary || !Array.isArray(primary) || primary.length === 0) {
      missingPrimaryAgentsCount++;
      primaryAgentsErrors.push(`Directorate '${d.id}', Journey '${j.id}': primaryAgents is missing or empty!`);
      return;
    }

    let hasNoCode = false;
    let hasHighCode = false;

    primary.forEach((agentId) => {
      const agent = allAgentsMap.get(agentId);
      if (!agent) {
        invalidPrimaryAgentIdsCount++;
        primaryAgentsErrors.push(`Directorate '${d.id}', Journey '${j.id}': primaryAgent ID '${agentId}' is not defined in AgentSpec!`);
      } else {
        const type = (agent.type || '').toLowerCase();
        if (type === 'no-code') hasNoCode = true;
        if (type === 'high-code') hasHighCode = true;
      }
    });

    if (hasNoCode) journeysWithNoCodeInPrimary++;
    if (hasHighCode) journeysWithHighCodeInPrimary++;
    if (hasNoCode && hasHighCode) journeysWithBothInPrimary++;

    if (!hasNoCode) {
      primaryAgentsErrors.push(`Directorate '${d.id}', Journey '${j.id}': primaryAgents does NOT contain any No-Code agent ID!`);
    }
    if (!hasHighCode) {
      primaryAgentsErrors.push(`Directorate '${d.id}', Journey '${j.id}': primaryAgents does NOT contain any High-Code agent ID! (primaryAgents: ${JSON.stringify(primary)})`);
    }
  });
});

console.log(`Total Journeys checked: ${totalJourneysChecked}`);
console.log(`Journeys with missing/empty primaryAgents: ${missingPrimaryAgentsCount}`);
console.log(`Invalid primaryAgent IDs: ${invalidPrimaryAgentIdsCount}`);
console.log(`Journeys with No-Code agent in primaryAgents: ${journeysWithNoCodeInPrimary}/${totalJourneysChecked}`);
console.log(`Journeys with High-Code agent in primaryAgents: ${journeysWithHighCodeInPrimary}/${totalJourneysChecked}`);
console.log(`Journeys with BOTH No-Code and High-Code agents in primaryAgents: ${journeysWithBothInPrimary}/${totalJourneysChecked}`);

if (primaryAgentsErrors.length > 0) {
  console.log('\nprimaryAgents Details (first 30):');
  primaryAgentsErrors.slice(0, 30).forEach((e) => console.log(`  - ${e}`));
} else {
  console.log('✅ 100% primaryAgents contain No-Code and High-Code agent IDs!');
}

console.log('\n===============================================================');
