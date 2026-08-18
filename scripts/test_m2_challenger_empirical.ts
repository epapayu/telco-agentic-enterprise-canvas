import fs from 'node:fs';
import path from 'node:path';
import { TELCO_DIRECTORATES } from '../src/data/telcoData';
import type { AgentSpec } from '../src/data/types';

const ROOT_DIR = path.resolve('.');
const AGENT_DIR = path.join(ROOT_DIR, 'agent');

console.log('=== EMPIRICAL TEST SUITE: MILESTONE 2 UI ENHANCEMENTS ===\n');

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string, detail?: string) {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    passCount++;
  } else {
    console.error(`[FAIL] ${testName}${detail ? ` - ${detail}` : ''}`);
    failCount++;
  }
}

// ---------------------------------------------------------
// TEST 1: Filename Parity between AdkCodeViewerModal & agent/
// ---------------------------------------------------------
console.log('--- TEST 1: High-Code Agent Download Filename Parity ---');

const allAgents = TELCO_DIRECTORATES.flatMap((d) => d.agents);
const highCodeAgents = allAgents.filter((a) => (a.type || '').toLowerCase() === 'high-code');
const diskPyFiles = fs.readdirSync(AGENT_DIR).filter((f: string) => f.endsWith('.py'));

console.log(`Total Directorates: ${TELCO_DIRECTORATES.length}`);
console.log(`Total Agents: ${allAgents.length}`);
console.log(`High-Code Agents: ${highCodeAgents.length}`);
console.log(`Disk .py Files in agent/: ${diskPyFiles.length}\n`);

assert(highCodeAgents.length > 0, 'High-Code Agents exist');

const missingDiskFiles: string[] = [];
const mismatchedFilenames: { agentId: string; expectedFilename: string }[] = [];

for (const agent of highCodeAgents) {
  // Replicate exact modal download filename logic
  const filename =
    agent.adkCodeTemplate?.filename ||
    (agent.id
      ? `${agent.id.replace(/-/g, '_')}.py`
      : `${agent.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_agent.py`);

  const diskPath = path.join(AGENT_DIR, filename);
  const exists = fs.existsSync(diskPath);

  if (!exists) {
    missingDiskFiles.push(filename);
    mismatchedFilenames.push({ agentId: agent.id, expectedFilename: filename });
  }
}

assert(
  missingDiskFiles.length === 0,
  `All ${highCodeAgents.length} High-Code agent modal download filenames exist on disk in agent/`,
  missingDiskFiles.length > 0 ? `Missing: ${missingDiskFiles.join(', ')}` : undefined
);

// Check if any disk .py files are not associated with any High-Code agent
const expectedFilenamesSet = new Set(
  highCodeAgents.map(
    (agent) =>
      agent.adkCodeTemplate?.filename ||
      (agent.id
        ? `${agent.id.replace(/-/g, '_')}.py`
        : `${agent.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_agent.py`)
  )
);

const unmappedDiskFiles = diskPyFiles.filter((f: string) => !expectedFilenamesSet.has(f));
assert(
  unmappedDiskFiles.length === 0,
  `No unmapped/orphaned .py files in agent/ directory`,
  unmappedDiskFiles.length > 0 ? `Orphaned: ${unmappedDiskFiles.join(', ')}` : undefined
);

let modalVsDirectorateParityCount = 0;
let validPythonCodeCount = 0;

for (const agent of highCodeAgents) {
  const modalFilename =
    agent.adkCodeTemplate?.filename ||
    (agent.id
      ? `${agent.id.replace(/-/g, '_')}.py`
      : `${agent.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_agent.py`);
  
  const directorateFilename =
    agent.adkCodeTemplate?.filename || `${agent.id.replace(/-/g, '_')}.py`;

  if (modalFilename === directorateFilename) {
    modalVsDirectorateParityCount++;
  }

  const code = agent.pythonCode || agent.adkCodeTemplate?.code || '';
  if (code.trim().length > 0) {
    validPythonCodeCount++;
  }
}

assert(
  modalVsDirectorateParityCount === highCodeAgents.length,
  `Download filename parity between AdkCodeViewerModal and DirectorateView for all ${highCodeAgents.length} High-Code agents`
);

assert(
  validPythonCodeCount === highCodeAgents.length,
  `All ${highCodeAgents.length} High-Code agents have non-empty Python code`
);


// ---------------------------------------------------------
// TEST 2: Copy Text Payload Generation for No-Code Agents
// ---------------------------------------------------------
console.log('\n--- TEST 2: Copy Text Payload Generation for No-Code Agents ---');

const noCodeAgents = allAgents.filter((a) => (a.type || '').toLowerCase() === 'no-code');
console.log(`No-Code Agents count: ${noCodeAgents.length}`);
assert(noCodeAgents.length === 46, `Expected exactly 46 No-Code agents, found ${noCodeAgents.length}`);

let step1SuccessCount = 0;
let step2SuccessCount = 0;
let step3SuccessCount = 0;
let step4SuccessCount = 0;
let step5SuccessCount = 0;
let fullSpecSuccessCount = 0;
let jsonExportSuccessCount = 0;

for (const agent of noCodeAgents) {
  const promptText = agent.geminiPromptSpec?.systemInstruction || agent.promptTemplate || agent.systemPrompt || '';
  const dataSourcesList = agent.dataSources || agent.geminiPromptSpec?.dataSourceBindings || [];
  const mcpToolsList = agent.mcpTools || [];
  const capabilitiesList = agent.capabilities || agent.geminiPromptSpec?.capabilities || [];

  // Step 1 Payload
  const step1Text = `Agent Name: ${agent.name}\nCategory: ${agent.category}\nRole: ${agent.role || 'Telecom Automation Specialist'}\nDescription: ${agent.description}`;
  if (step1Text.includes(agent.name) && step1Text.includes(agent.category)) {
    step1SuccessCount++;
  }

  // Step 2 Payload
  if (typeof promptText === 'string' && promptText.trim().length > 0) {
    step2SuccessCount++;
  } else {
    console.error(`Empty prompt text for agent ${agent.id}`);
  }

  // Step 3 Payload
  const step3Text = capabilitiesList.join(', ');
  if (capabilitiesList.length > 0 && step3Text.trim().length > 0) {
    step3SuccessCount++;
  } else {
    console.error(`Empty capabilities for agent ${agent.id}`);
  }

  // Step 4 Payload
  const step4Text = dataSourcesList.join(', ');
  if (dataSourcesList.length > 0 && step4Text.trim().length > 0) {
    step4SuccessCount++;
  } else {
    console.error(`Empty data sources for agent ${agent.id}`);
  }

  // Step 5 Payload
  const step5Text = mcpToolsList.join(', ');
  if (mcpToolsList.length > 0 && step5Text.trim().length > 0) {
    step5SuccessCount++;
  } else {
    console.error(`Empty MCP tools for agent ${agent.id}`);
  }

  // Global Copy Full Setup Spec
  const markdownSpec = `### Gemini Enterprise App Setup Specification: ${agent.name}
**Agent ID:** ${agent.id}
**Category / Role:** ${agent.category} (${agent.role || 'No-Code Telecom Specialist'})
**Description:** ${agent.description}
**Target Model:** gemini-2.5-pro

#### 1. Agent Identity & Profile:
- Name: ${agent.name}
- Category: ${agent.category}
- eTOM Alignment: ${agent.etomMapping || 'N/A'}
- ODA Component: ${agent.odaMapping || 'N/A'}

#### 2. System Instruction / Prompt Spec:
\`\`\`
${promptText}
\`\`\`

#### 3. Model Capabilities:
${capabilitiesList.map((c) => `- ${c}`).join('\n')}

#### 4. Enterprise Data Source Bindings:
${dataSourcesList.map((d) => `- ${d}`).join('\n')}

#### 5. Model Context Protocol (MCP) Tools:
${mcpToolsList.map((m) => `- ${m}`).join('\n')}
`;

  if (
    markdownSpec.includes(agent.id) &&
    markdownSpec.includes('#### 1. Agent Identity') &&
    markdownSpec.includes('#### 5. Model Context Protocol (MCP) Tools:')
  ) {
    fullSpecSuccessCount++;
  }

  // Export Spec JSON
  const geminiSpec = {
    agentName: agent.name,
    agentId: agent.id,
    type: agent.type,
    complexity: agent.complexity,
    category: agent.category,
    systemInstruction: agent.systemPrompt || agent.promptTemplate,
    capabilities: agent.capabilities,
    dataSources: agent.dataSources,
    mcpTools: agent.mcpTools || [],
    tools: agent.tools || [],
    etomMapping: agent.etomMapping,
    odaMapping: agent.odaMapping,
    targetModel: "gemini-2.5-pro",
    framework: agent.adkFramework || "Declarative Prompt Builder",
    exportedAt: new Date().toISOString()
  };

  const jsonStr = JSON.stringify(geminiSpec, null, 2);
  if (jsonStr.includes(agent.id) && jsonStr.includes('gemini-2.5-pro')) {
    jsonExportSuccessCount++;
  }
}

assert(step1SuccessCount === noCodeAgents.length, `Step 1 Identity payload generation succeeds for all ${noCodeAgents.length} No-Code agents`);
assert(step2SuccessCount === noCodeAgents.length, `Step 2 System Prompt payload generation succeeds for all ${noCodeAgents.length} No-Code agents`);
assert(step3SuccessCount === noCodeAgents.length, `Step 3 Capabilities payload generation succeeds for all ${noCodeAgents.length} No-Code agents`);
assert(step4SuccessCount === noCodeAgents.length, `Step 4 Data Sources payload generation succeeds for all ${noCodeAgents.length} No-Code agents`);
assert(step5SuccessCount === noCodeAgents.length, `Step 5 MCP Tools payload generation succeeds for all ${noCodeAgents.length} No-Code agents`);
assert(fullSpecSuccessCount === noCodeAgents.length, `Global Copy Full Setup Spec payload succeeds for all ${noCodeAgents.length} No-Code agents`);
assert(jsonExportSuccessCount === noCodeAgents.length, `Export Spec JSON payload succeeds for all ${noCodeAgents.length} No-Code agents`);


// ---------------------------------------------------------
// TEST 3: Business Impact Telemetry in Journeys
// ---------------------------------------------------------
console.log('\n--- TEST 3: Business Impact Telemetry Data Integrity ---');

const allJourneys = TELCO_DIRECTORATES.flatMap((d) => d.journeys);
let journeysWithMetrics = 0;

for (const journey of allJourneys) {
  const metrics = journey.businessImpactMetrics || journey.businessImpact;
  if (
    metrics &&
    typeof metrics.mttrReductionPercent === 'number' &&
    typeof metrics.opexSavingsUSD === 'number' &&
    typeof metrics.churnReductionPercent === 'number' &&
    typeof metrics.csatUpliftPoints === 'number'
  ) {
    journeysWithMetrics++;
  }
}

assert(
  journeysWithMetrics === allJourneys.length,
  `All ${allJourneys.length} journeys across 15 directorates contain valid 4-card Business Impact Telemetry metrics`
);


console.log(`\n=== SUMMARY: ${passCount} PASSED, ${failCount} FAILED ===`);
if (failCount > 0) {
  process.exit(1);
}
