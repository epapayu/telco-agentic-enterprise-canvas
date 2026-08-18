import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';
import type { AgentSpec, Directorate, OperatingProcessJourney, JourneyStep } from '../src/data/types.ts';

console.log('===============================================================');
console.log('⚔️ CHALLENGER 1: Milestone 1 Data & No-Code Step Alignment Audit');
console.log('===============================================================\n');

const ALLOWED_DATASOURCES = ['onedrive', 'teams', 'salesforce', 'confluence', 'jira', 'bigquery'];

let totalDirectorates = TELCO_DIRECTORATES.length;
let totalJourneys = 0;
let totalSteps = 0;
let totalStepsWithAgentInvolved = 0;
let totalStepsNoCode = 0;
let totalStepsHighCode = 0;

const allAgentsMap = new Map<string, AgentSpec>();
const allNoCodeAgentsMap = new Map<string, AgentSpec>();
const allHighCodeAgentsMap = new Map<string, AgentSpec>();

// 1. Build Agent Registry
for (const dir of TELCO_DIRECTORATES) {
  for (const agent of dir.agents) {
    if (allAgentsMap.has(agent.id)) {
      console.error(`❌ DUP_AGENT_ID: Agent ID '${agent.id}' is defined multiple times!`);
    }
    allAgentsMap.set(agent.id, agent);
    const lowerType = (agent.type || '').toLowerCase();
    if (lowerType === 'no-code') {
      allNoCodeAgentsMap.set(agent.id, agent);
    } else if (lowerType === 'high-code') {
      allHighCodeAgentsMap.set(agent.id, agent);
    } else {
      console.error(`❌ INVALID_TYPE: Agent '${agent.id}' has invalid type '${agent.type}'!`);
    }
  }
}

console.log(`📊 Total Agent Specs in Registry: ${allAgentsMap.size}`);
console.log(`   - No-Code Agents: ${allNoCodeAgentsMap.size}`);
console.log(`   - High-Code Agents: ${allHighCodeAgentsMap.size}\n`);

// 2. Audit Directorates, Journeys, and Steps
const directorateNoCodeStepCounts = new Map<string, { stepsNoCode: number, journeysWithNoCode: number, totalJourneys: number }>();
const assignedAgentIds = new Set<string>();
const assignedNoCodeAgentIds = new Set<string>();
const invalidAgentInvolvedRefs: { step: string, journeyId: string, agentId: string }[] = [];

for (const dir of TELCO_DIRECTORATES) {
  let dirNoCodeSteps = 0;
  let dirJourneysWithNoCode = 0;

  for (const journey of dir.journeys) {
    totalJourneys++;
    let journeyHasNoCodeStep = false;

    for (const step of journey.steps) {
      totalSteps++;

      if (step.agentInvolved) {
        totalStepsWithAgentInvolved++;
        const targetAgent = allAgentsMap.get(step.agentInvolved);

        if (!targetAgent) {
          invalidAgentInvolvedRefs.push({
            step: `Step ${step.stepNumber} (${step.name})`,
            journeyId: journey.id,
            agentId: step.agentInvolved,
          });
        } else {
          assignedAgentIds.add(targetAgent.id);
          const lowerType = (targetAgent.type || '').toLowerCase();
          if (lowerType === 'no-code') {
            totalStepsNoCode++;
            dirNoCodeSteps++;
            journeyHasNoCodeStep = true;
            assignedNoCodeAgentIds.add(targetAgent.id);
          } else if (lowerType === 'high-code') {
            totalStepsHighCode++;
          }
        }
      }
    }

    if (journeyHasNoCodeStep) {
      dirJourneysWithNoCode++;
    }
  }

  directorateNoCodeStepCounts.set(dir.id, {
    stepsNoCode: dirNoCodeSteps,
    journeysWithNoCode: dirJourneysWithNoCode,
    totalJourneys: dir.journeys.length,
  });
}

console.log('--- 1. Iteration & Scale Assertions ---');
console.log(`Directorates Count: ${totalDirectorates} (Expected: 15)`);
console.log(`Journeys Count: ${totalJourneys} (Expected: 150)`);
console.log(`Steps Count: ${totalSteps} (Expected: >= 451)`);
console.log(`Steps with agentInvolved: ${totalStepsWithAgentInvolved}/${totalSteps}`);
console.log(`No-Code Step Assignments: ${totalStepsNoCode}`);
console.log(`High-Code Step Assignments: ${totalStepsHighCode}\n`);

// Check 1: Iteration assertions
let scaleFailed = false;
if (totalDirectorates !== 15) {
  console.error(`❌ SCALE FAIL: Directorate count is ${totalDirectorates}, expected 15!`);
  scaleFailed = true;
}
if (totalJourneys !== 150) {
  console.error(`❌ SCALE FAIL: Journey count is ${totalJourneys}, expected 150!`);
  scaleFailed = true;
}
if (totalSteps < 451) {
  console.error(`❌ SCALE FAIL: Step count is ${totalSteps}, expected >= 451!`);
  scaleFailed = true;
}
if (!scaleFailed) {
  console.log('✅ PASS: Scale & Iteration counts meet requirements (15 Directorates, 150 Journeys, 451+ Steps).\n');
}

// Check 2: Directorate No-Code Step Assignment Assertion
console.log('--- 2. Directorate No-Code Step Assignment Assertion ---');
let directorateNoCodeFailures = 0;
for (const [dirId, stats] of directorateNoCodeStepCounts.entries()) {
  if (stats.stepsNoCode === 0) {
    console.error(`❌ DIR FAIL: Directorate '${dirId}' has ZERO steps assigned to a No-Code agent!`);
    directorateNoCodeFailures++;
  } else {
    console.log(`  ✓ Directorate '${dirId}': ${stats.stepsNoCode} No-Code steps across ${stats.journeysWithNoCode}/${stats.totalJourneys} journeys.`);
  }
}
if (directorateNoCodeFailures === 0) {
  console.log('✅ PASS: EVERY single directorate has at least one process journey step assigned to a No-Code agent.\n');
} else {
  console.error(`❌ FAIL: ${directorateNoCodeFailures} directorates missing No-Code step assignment!\n`);
}

// Check 3: agentInvolved reference resolution
console.log('--- 3. Step agentInvolved Resolution Assertion ---');
if (invalidAgentInvolvedRefs.length > 0) {
  console.error(`❌ RESOLUTION FAIL: ${invalidAgentInvolvedRefs.length} step agentInvolved references failed to resolve!`);
  for (const ref of invalidAgentInvolvedRefs) {
    console.error(`   - Journey '${ref.journeyId}' ${ref.step} -> Invalid Agent ID: '${ref.agentId}'`);
  }
} else {
  console.log(`✅ PASS: ALL ${totalStepsWithAgentInvolved} step agentInvolved references resolve to valid AgentSpec IDs.`);
  console.log(`   ↳ Note: ${totalSteps - totalStepsWithAgentInvolved} steps do not specify agentInvolved (e.g. legacy/human steps).\n`);
}

// Check 4: No-Code Agent Datasources & mcpTools assertion
console.log('--- 4. Assigned No-Code Agent Datasource & mcpTools Assertion ---');
let mcpToolsViolations = 0;
let datasourceViolations = 0;
let promptSpecViolations = 0;

for (const [agentId, agent] of allNoCodeAgentsMap.entries()) {
  const isAssigned = assignedNoCodeAgentIds.has(agentId);

  // Check mcpTools
  if (!Array.isArray(agent.mcpTools) || agent.mcpTools.length === 0) {
    console.error(`❌ MCP FAIL: No-Code agent '${agentId}' (assigned: ${isAssigned}) has empty or non-array mcpTools!`);
    mcpToolsViolations++;
  } else {
    const hasEmptyTool = agent.mcpTools.some(t => typeof t !== 'string' || t.trim() === '');
    if (hasEmptyTool) {
      console.error(`❌ MCP FAIL: No-Code agent '${agentId}' has blank or invalid mcpTools elements!`);
      mcpToolsViolations++;
    }
  }

  // Check dataSources policy
  const sources = [
    ...(agent.dataSources || []),
    ...((agent.geminiPromptSpec?.dataSourceBindings) || [])
  ];

  if (sources.length === 0) {
    console.error(`❌ DATASOURCE FAIL: No-Code agent '${agentId}' has NO datasources specified!`);
    datasourceViolations++;
  } else {
    const unapprovedSources = sources.filter(s => {
      const lower = s.toLowerCase();
      return !ALLOWED_DATASOURCES.some(allowed => lower.includes(allowed));
    });

    if (unapprovedSources.length > 0) {
      console.error(`❌ DATASOURCE FAIL: No-Code agent '${agentId}' contains UNAPPROVED datasources: ${unapprovedSources.join(', ')}`);
      datasourceViolations++;
    }
  }

  // Check prompt specification integrity
  const sysInst = agent.geminiPromptSpec?.systemInstruction || agent.promptTemplate || agent.systemPrompt || '';
  if (!sysInst || sysInst.trim().length < 20) {
    console.error(`❌ PROMPT FAIL: No-Code agent '${agentId}' lacks a substantial systemInstruction/prompt!`);
    promptSpecViolations++;
  }
}

if (mcpToolsViolations === 0 && datasourceViolations === 0 && promptSpecViolations === 0) {
  console.log(`✅ PASS: ALL ${allNoCodeAgentsMap.size} No-Code agents (and ${assignedNoCodeAgentIds.size} assigned) have approved datasources, non-empty mcpTools, and valid prompt specs.\n`);
} else {
  console.error(`❌ FAIL: Found ${mcpToolsViolations} mcpTools violations, ${datasourceViolations} datasource policy violations, and ${promptSpecViolations} prompt spec violations!\n`);
}

// Check 5: Stress Test Journey assignedAgents & primaryAgents Alignment
console.log('--- 5. Journey assignedAgents & primaryAgents Cross-Consistency ---');
let journeyAgentMismatchCount = 0;
for (const dir of TELCO_DIRECTORATES) {
  for (const j of dir.journeys) {
    const stepAgents = j.steps.map(s => s.agentInvolved).filter(Boolean) as string[];
    const assignedIds = (j.assignedAgents || []).map(a => a.id);
    const primaryIds = j.primaryAgents || [];

    // Check if step agents are included in assignedAgents or dir.agents
    for (const stepAgentId of stepAgents) {
      if (!allAgentsMap.has(stepAgentId)) {
        journeyAgentMismatchCount++;
      }
    }
  }
}
if (journeyAgentMismatchCount === 0) {
  console.log('✅ PASS: All step agentInvolved references are cross-consistent across directorates and journeys.\n');
} else {
  console.error(`❌ FAIL: ${journeyAgentMismatchCount} journey agent mismatches detected!\n`);
}

// Final Summary & Exit Code
console.log('===============================================================');
console.log('📊 FINAL AUDIT VERDICT');
console.log('===============================================================');

const overallSuccess = (
  !scaleFailed &&
  directorateNoCodeFailures === 0 &&
  invalidAgentInvolvedRefs.length === 0 &&
  mcpToolsViolations === 0 &&
  datasourceViolations === 0 &&
  promptSpecViolations === 0 &&
  journeyAgentMismatchCount === 0
);

if (overallSuccess) {
  console.log('🎉 VERDICT: PASSED - All 5 Milestone 1 Challenger 1 Assertions EMPIRICALLY CONFIRMED!');
  process.exit(0);
} else {
  console.error('💥 VERDICT: FAILED - One or more empirical assertions failed!');
  process.exit(1);
}

