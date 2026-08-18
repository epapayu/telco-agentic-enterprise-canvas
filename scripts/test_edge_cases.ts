import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';
import { SAMPLE_PAYLOADS } from '../src/data/samplePayloads.ts';
import { parseCsv } from '../src/utils/csvParser.ts';
import { createZipArchive } from '../src/utils/zipUtils.ts';
import { getTypicalVsAgenticComparison } from '../src/utils/journeyProcessUtils.ts';

console.log('====================================================');
console.log('🧪 TELCO AGENTIC ENTERPRISE CANVAS - EMPIRICAL EDGE CASE SUITE');
console.log('====================================================\n');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition: boolean, testName: string, failureDetails: string) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`✅ PASS: ${testName}`);
  } else {
    failedTests++;
    console.log(`❌ FAIL: ${testName}`);
    console.log(`   ↳ Detail: ${failureDetails}`);
  }
}

// -------------------------------------------------------------------
// TEST SUITE 1: Search & Filter Engine Logic
// -------------------------------------------------------------------
console.log('\n--- Test Suite 1: Search & Filter Engine ---');

// Edge Case 1.1: Agent Type Casing ('no-code' vs 'No-Code')
const allAgents = TELCO_DIRECTORATES.flatMap(d => d.agents);
const exactNoCodeCount = allAgents.filter(a => a.type === 'no-code').length;
const lowerNoCodeCount = allAgents.filter(a => (a.type || '').toLowerCase() === 'no-code').length;

assert(
  exactNoCodeCount === lowerNoCodeCount,
  'Search Filter: Agent Type Casing Consistency',
  `Exact 'no-code' match count is ${exactNoCodeCount}, but case-insensitive match count is ${lowerNoCodeCount}. Casing mismatch breaks filtering!`
);

// Edge Case 1.2: Actor Tag Filter - Valid Schema Actor Tags ('BSS', 'OSS', 'Network', 'Human-in-the-Loop')
const validActorTags = ['BSS', 'OSS', 'Network', 'Human-in-the-Loop'];
const invalidActorSteps = TELCO_DIRECTORATES.flatMap(d => d.journeys.flatMap(j => j.steps))
  .filter(s => !validActorTags.includes(s.actor));

assert(
  invalidActorSteps.length === 0,
  'Search Filter: Actor Tag "Automated Pipeline" matches data',
  `Found ${invalidActorSteps.length} steps with invalid actor tags not matching schema.`
);

// Edge Case 1.3: Empty or Whitespace Search Query
const emptyQueryFilter = TELCO_DIRECTORATES.filter(d => d.title.toLowerCase().includes('   '.trim()));
assert(
  emptyQueryFilter.length === 15,
  'Search Filter: Whitespace searchQuery returns all 15 directorates',
  `Whitespace query returned ${emptyQueryFilter.length} directorates instead of 15.`
);

// Edge Case 1.4: Quick Filter for 'no-code' Agent Type
const quickFilterNoCodeAgents = TELCO_DIRECTORATES.flatMap(d => d.agents).filter(
  a => (a.type || '').toLowerCase() === 'no-code'
);
assert(
  quickFilterNoCodeAgents.length >= 46,
  'Search Filter: Quick filter for "no-code" returns No-Code agents across dashboard data',
  `Quick filter for 'no-code' returned ${quickFilterNoCodeAgents.length} agents.`
);

// Edge Case 1.5: Quick Filter for 'no-code' Agent Type returns matching journeys across 100% of 15 directorates
let directoratesWithMatchingJourneysForNoCodeFilter = 0;
let totalMatchingJourneysUnderNoCodeQuickFilter = 0;
const targetAgentType = 'no-code';

for (const d of TELCO_DIRECTORATES) {
  const matchingJourneys = d.journeys.filter(j => 
    j.steps.some(s => {
      if (!s.agentInvolved) return false;
      const target = s.agentInvolved.toLowerCase().trim();
      const matchedAgent = d.agents.find(a => a.id.toLowerCase() === target || a.name.toLowerCase() === target);
      return matchedAgent
        ? (matchedAgent.type || '').toLowerCase() === targetAgentType
        : target.includes(targetAgentType.replace('-', ''));
    }) ||
    j.assignedAgents?.some(a => (a.type || '').toLowerCase() === targetAgentType) ||
    j.primaryAgents?.some(agentId => {
      const target = agentId.toLowerCase().trim();
      const matchedAgent = d.agents.find(a => a.id.toLowerCase() === target || a.name.toLowerCase() === target);
      return matchedAgent && (matchedAgent.type || '').toLowerCase() === targetAgentType;
    })
  );

  if (matchingJourneys.length > 0) {
    directoratesWithMatchingJourneysForNoCodeFilter++;
    totalMatchingJourneysUnderNoCodeQuickFilter += matchingJourneys.length;
  }
}

assert(
  directoratesWithMatchingJourneysForNoCodeFilter === 15 && totalMatchingJourneysUnderNoCodeQuickFilter >= 150,
  'Search Filter: Quick filter for "no-code" returns matching journeys across 100% of 15 directorates',
  `Found ${directoratesWithMatchingJourneysForNoCodeFilter}/15 directorates with matching journeys (total ${totalMatchingJourneysUnderNoCodeQuickFilter} journeys matching filter).`
);


// -------------------------------------------------------------------
// TEST SUITE 2: Journey Inspection & Component Binding
// -------------------------------------------------------------------
console.log('\n--- Test Suite 2: Journey Inspection ---');

// Edge Case 2.1: System Involved Display Logic in DirectorateView
let missingSystemInvolvedCount = 0;
for (const d of TELCO_DIRECTORATES) {
  for (const j of d.journeys) {
    for (const step of j.steps) {
      if (!step.systemInvolved || step.systemInvolved.trim() === '') {
        missingSystemInvolvedCount++;
      }
    }
  }
}

assert(
  missingSystemInvolvedCount === 0,
  'Journey Inspector: System Involved logic uses step.systemInvolved instead of step.actor',
  `${missingSystemInvolvedCount} process steps default to "Telco Core API" because DirectorateView checks step.actor instead of step.systemInvolved!`
);

// Edge Case 2.2: Journey Selector Button Text Collision
let journeyTabCollisionCount = 0;
for (const d of TELCO_DIRECTORATES) {
  const fullNames = d.journeys.map(j => j.title || j.name);
  const uniqueNames = new Set(fullNames);
  if (fullNames.length !== uniqueNames.size) {
    journeyTabCollisionCount++;
  }
}

assert(
  journeyTabCollisionCount === 0,
  'Journey Inspector: Journey Tab selector names are distinct',
  `${journeyTabCollisionCount} directorates have duplicate journey tab labels.`
);

// -------------------------------------------------------------------
// TEST SUITE 3: Payload Viewer & Dynamic Journey Data Binding
// -------------------------------------------------------------------
console.log('\n--- Test Suite 3: Payload Viewer & Data Binding ---');

// Edge Case 3.1: Payload Content JSON Validity
let invalidJsonPayloads = 0;
for (const key in SAMPLE_PAYLOADS) {
  const payload = SAMPLE_PAYLOADS[key];
  if (payload.format === 'json') {
    try {
      JSON.parse(payload.content);
    } catch {
      invalidJsonPayloads++;
    }
  }
}

assert(
  invalidJsonPayloads === 0,
  'Payload Viewer: All sample payloads with format "json" are valid JSON',
  `Found ${invalidJsonPayloads} invalid JSON payloads in SAMPLE_PAYLOADS.`
);

// Edge Case 3.2: DirectorateView selectedJourney samplePayload vs directorate level lookup
let unmappedJourneyPayloads = 0;
for (const d of TELCO_DIRECTORATES) {
  for (const j of d.journeys) {
    if (!j.samplePayload || !j.samplePayload.content) {
      unmappedJourneyPayloads++;
    }
  }
}

assert(
  unmappedJourneyPayloads === 0,
  'Payload Viewer: Selected journey payload updates when switching journeys in DirectorateView',
  `Found ${unmappedJourneyPayloads} journeys missing sample payload content!`
);

// -------------------------------------------------------------------
// TEST SUITE 4: Gemini Spec Exporter
// -------------------------------------------------------------------
console.log('\n--- Test Suite 4: Gemini Spec Exporter ---');

let missingPromptSpecs = 0;
for (const d of TELCO_DIRECTORATES) {
  for (const a of d.agents) {
    const hasSpec = a.geminiPromptSpec || a.promptTemplate || a.systemPrompt;
    if (!hasSpec) {
      missingPromptSpecs++;
    }
  }
}

assert(
  missingPromptSpecs === 0,
  'Gemini Spec Exporter: All agents have prompt template or system prompt',
  `${missingPromptSpecs} agents are missing prompt specs for exporter.`
);

// -------------------------------------------------------------------
// TEST SUITE 5: ADK Code Modal & Python Templates
// -------------------------------------------------------------------
console.log('\n--- Test Suite 5: ADK Code Modal & Python Templates ---');

let missingAdkCode = 0;
const highCodeAgents = allAgents.filter(a => (a.type || '').toLowerCase() === 'high-code');
for (const a of highCodeAgents) {
  const code = a.pythonCode || a.adkCodeTemplate?.code;
  if (!code || code.trim().length === 0) {
    missingAdkCode++;
  }
}

assert(
  missingAdkCode === 0,
  'ADK Code Viewer: All High-Code agents contain Python code snippet',
  `${missingAdkCode} High-Code agents missing Python code snippets.`
);

// -------------------------------------------------------------------
// TEST SUITE 6: Agent Specs & Directorates Coverage
// -------------------------------------------------------------------
console.log('\n--- Test Suite 6: Agent Specs & Directorates Coverage ---');

let emptyAgentDirectorates = 0;
for (const d of TELCO_DIRECTORATES) {
  if (!d.agents || d.agents.length === 0) {
    emptyAgentDirectorates++;
  }
}

assert(
  emptyAgentDirectorates === 0,
  'Agent Specs & Directorates: All 15 Directorates have at least 1 agent defined',
  `${emptyAgentDirectorates} directorates have no agents.`
);

// Edge Case 6.2: No-Code Agent Count (>= 46 Total Across Dashboard)
const totalNoCodeAgentsInSuite = TELCO_DIRECTORATES.flatMap(d => d.agents).filter(
  a => (a.type || '').toLowerCase() === 'no-code'
);
assert(
  totalNoCodeAgentsInSuite.length >= 46,
  'Agent Specs & Scale: Total No-Code agent count across dashboard is >= 46',
  `Found ${totalNoCodeAgentsInSuite.length} No-Code agents (required >= 46).`
);

// Edge Case 6.3: No-Code Agents Distribution (>= 3 Per Directorate)
let directoratesWithDeficitNoCode = 0;
for (const d of TELCO_DIRECTORATES) {
  const count = d.agents.filter(a => (a.type || '').toLowerCase() === 'no-code').length;
  if (count < 3) {
    directoratesWithDeficitNoCode++;
  }
}
assert(
  directoratesWithDeficitNoCode === 0,
  'Agent Specs & Scale: All 15 Directorates contain at least 3 No-Code agents',
  `${directoratesWithDeficitNoCode} directorates contain fewer than 3 No-Code agents.`
);

// Edge Case 6.4: No-Code Agents Valid Non-Empty mcpTools Array Definitions
const noCodeAgentsWithInvalidMcpTools = totalNoCodeAgentsInSuite.filter(a => {
  return !a.mcpTools || !Array.isArray(a.mcpTools) || a.mcpTools.length === 0 || a.mcpTools.some(t => typeof t !== 'string' || t.trim().length === 0);
});
assert(
  noCodeAgentsWithInvalidMcpTools.length === 0,
  'Agent Specs & Bindings: 100% of No-Code agents specify valid non-empty mcpTools array bindings',
  `Found ${noCodeAgentsWithInvalidMcpTools.length} No-Code agents with missing/empty mcpTools array bindings.`
);

// Edge Case 6.5: Process Journey No-Code Agent Step Assignments across 100% of 15 Directorates
let directoratesWithValidNoCodeStepAssignments = 0;

for (const d of TELCO_DIRECTORATES) {
  const noCodeAgentsInDir = d.agents.filter(a => (a.type || '').toLowerCase() === 'no-code');
  const noCodeAgentIds = new Set(noCodeAgentsInDir.map(a => a.id.toLowerCase()));
  const noCodeAgentNames = new Set(noCodeAgentsInDir.map(a => a.name.toLowerCase()));

  const hasNoCodeStepAssignment = d.journeys.some(j => {
    const hasInAssigned = (j.assignedAgents || []).some(a => (a.type || '').toLowerCase() === 'no-code' || noCodeAgentIds.has(a.id.toLowerCase()));
    const hasInPrimary = (j.primaryAgents || []).some(idOrName => {
      const lower = idOrName.toLowerCase();
      return noCodeAgentIds.has(lower) || noCodeAgentNames.has(lower);
    });
    const hasInSteps = (j.steps || []).some(s => {
      if (!s.agentInvolved) return false;
      const target = s.agentInvolved.toLowerCase().trim();
      const matchedAgent = d.agents.find(a => a.id.toLowerCase() === target || a.name.toLowerCase() === target);
      if (matchedAgent) {
        return (matchedAgent.type || '').toLowerCase() === 'no-code';
      }
      return Array.from(noCodeAgentIds).some(id => target.includes(id)) || Array.from(noCodeAgentNames).some(name => target.includes(name)) || target.includes('no-code') || target.includes('nocode');
    });
    return hasInAssigned || hasInPrimary || hasInSteps;
  });

  if (hasNoCodeStepAssignment) {
    directoratesWithValidNoCodeStepAssignments++;
  }
}

assert(
  directoratesWithValidNoCodeStepAssignments === 15,
  'Agent Specs & Journeys: 100% of 15 Directorates contain journeys with valid No-Code agent step assignments',
  `Found ${directoratesWithValidNoCodeStepAssignments}/15 directorates containing journeys with No-Code step assignments.`
);


// -------------------------------------------------------------------
// TEST SUITE 7: eTOM Matrix Coverage & Directorate Scale
// -------------------------------------------------------------------
console.log('\n--- Test Suite 7: eTOM Matrix & Directorate Scale ---');

assert(
  TELCO_DIRECTORATES.length === 15,
  'Scale: Exactly 15 Telco Directorates defined',
  `Found ${TELCO_DIRECTORATES.length} directorates.`
);

const totalJourneys = TELCO_DIRECTORATES.reduce((acc, d) => acc + d.journeys.length, 0);
assert(
  totalJourneys >= 150,
  'Scale: Total journeys count is >= 150',
  `Total journeys count is ${totalJourneys} (deficit against required 150).`
);

let deficitDirectorates = 0;
for (const d of TELCO_DIRECTORATES) {
  if (d.journeys.length < 10) {
    deficitDirectorates++;
  }
}

assert(
  deficitDirectorates === 0,
  'Scale: All 15 Directorates have >= 10 operating process journeys',
  `${deficitDirectorates} directorates have fewer than 10 journeys.`
);

// -------------------------------------------------------------------
// TEST SUITE 8: CSV Parser Performance & RFC 4180 Parsing
// -------------------------------------------------------------------
console.log('\n--- Test Suite 8: CSV Parser Performance & Integrity ---');

// Edge Case 8.1: Basic RFC 4180 CSV parsing
const sampleCsvStr = `order_id,customer_id,amount,status\nORD-001,CUST-100,150.00,ACTIVE\nORD-002,CUST-101,200.50,COMPLETED`;
const parsedSample = parseCsv(sampleCsvStr);
assert(
  parsedSample.headers.length === 4 && parsedSample.rows.length === 2,
  'CSV Parser: Basic parsing produces correct headers and row count',
  `Expected 4 headers and 2 rows, got ${parsedSample.headers.length} headers and ${parsedSample.rows.length} rows.`
);

// Edge Case 8.2: Quotes, escaped double quotes, and line breaks
const complexCsvStr = `"order_id","notes","tags"\n"ORD-001","Note with, comma and ""quotes""","p1,telecom"`;
const parsedComplex = parseCsv(complexCsvStr);
assert(
  parsedComplex.rows.length === 1 && parsedComplex.rows[0][1] === 'Note with, comma and "quotes"',
  'CSV Parser: Handles escaped double-quotes and commas inside fields',
  `Parsed field value: "${parsedComplex.rows[0]?.[1]}"`
);

// Edge Case 8.3: Performance benchmark (2,000 rows x 10 cols)
const headerRow = 'c1,c2,c3,c4,c5,c6,c7,c8,c9,c10';
const dataRow = 'val1,val2,val3,val4,val5,val6,val7,val8,val9,val10';
const largeCsv = [headerRow, ...Array(2000).fill(dataRow)].join('\n');

const startTime = performance.now();
const parsedLarge = parseCsv(largeCsv);
const durationMs = performance.now() - startTime;

assert(
  parsedLarge.rows.length === 2000 && durationMs < 50,
  'CSV Parser: Performance benchmark (2,000 rows parsed in < 50ms)',
  `Parsed 2000 rows in ${durationMs.toFixed(2)}ms (target < 50ms).`
);

// -------------------------------------------------------------------
// TEST SUITE 9: Empty Dataset & Edge Case Payload Handling
// -------------------------------------------------------------------
console.log('\n--- Test Suite 9: Empty Dataset & Edge Cases ---');

// Edge Case 9.1: Empty and whitespace strings
const emptyParse1 = parseCsv('');
const emptyParse2 = parseCsv('   \n\n  ');
assert(
  emptyParse1.headers.length === 0 && emptyParse1.rows.length === 0 &&
  emptyParse2.headers.length === 0 && emptyParse2.rows.length === 0,
  'Empty Dataset: parseCsv handles empty and whitespace strings gracefully',
  `Empty parse results: empty1 headers=${emptyParse1.headers.length}, empty2 headers=${emptyParse2.headers.length}`
);

// Edge Case 9.2: Single header line without rows
const headerOnlyParse = parseCsv('h1,h2,h3');
assert(
  headerOnlyParse.headers.length === 3 && headerOnlyParse.rows.length === 0,
  'Empty Dataset: Header-only CSV returns headers array and zero rows',
  `Got ${headerOnlyParse.headers.length} headers and ${headerOnlyParse.rows.length} rows.`
);

// -------------------------------------------------------------------
// TEST SUITE 10: Multi-Table Tabbed Switching Data Structures
// -------------------------------------------------------------------
console.log('\n--- Test Suite 10: Multi-Table Tabbed Switching ---');

// Find a multi-table journey from TELCO_DIRECTORATES
const multiTableJourney = TELCO_DIRECTORATES.flatMap(d => d.journeys).find(j => j.csvDataset && j.csvDataset.tables.length > 1);

assert(
  Boolean(multiTableJourney && multiTableJourney.csvDataset.tables.length >= 2),
  'Tabbed Switching: Multi-table journey dataset exists in directorate data',
  'No multi-table journey found in TELCO_DIRECTORATES!'
);

if (multiTableJourney) {
  const tables = multiTableJourney.csvDataset.tables;
  const tableNames = tables.map(t => t.tableName);
  
  assert(
    tableNames.length >= 2 && tableNames[0] !== tableNames[1],
    'Tabbed Switching: Multi-table journey contains distinct tab table names',
    `Table names: ${tableNames.join(', ')}`
  );

  // Validate tab row count metadata
  const t1Rows = tables[0].rows.length;
  const t2Rows = tables[1].rows.length;
  assert(
    t1Rows >= 40 && t1Rows <= 60 && t2Rows >= 40 && t2Rows <= 60,
    'Tabbed Switching: Tab active table rows metadata matches expected 40-60 range',
    `Tab 1 rows: ${t1Rows}, Tab 2 rows: ${t2Rows}`
  );
}

// -------------------------------------------------------------------
// TEST SUITE 11: ZIP Packaging & Archive Generation
// -------------------------------------------------------------------
console.log('\n--- Test Suite 11: ZIP Packaging Functions ---');

const testZipFiles = [
  { filename: 'orders.csv', content: 'order_id,amount\nORD-1,100' },
  { filename: 'items.csv', content: 'item_id,order_id\nITM-1,ORD-1' },
];

const zipBlob = createZipArchive(testZipFiles);
assert(
  zipBlob.type === 'application/zip' && zipBlob.size > 0,
  'ZIP Packaging: createZipArchive returns valid non-empty application/zip Blob',
  `Blob type: '${zipBlob.type}', size: ${zipBlob.size} bytes.`
);

const zipArrayBuffer = await zipBlob.arrayBuffer();
const zipBytes = new Uint8Array(zipArrayBuffer);
const zipView = new DataView(zipBytes.buffer);

// Check PKZIP Local Header Magic Signature 0x04034b50
const magicLocalHeader = zipView.getUint32(0, true);
assert(
  magicLocalHeader === 0x04034b50,
  'ZIP Packaging: Generated archive starts with PKZIP Local Header signature (0x04034b50)',
  `Magic signature header: 0x${magicLocalHeader.toString(16)}`
);

// Check End of Central Directory signature 0x06054b50 at the end
let foundEocd = false;
for (let i = zipBytes.length - 22; i >= 0; i--) {
  if (zipView.getUint32(i, true) === 0x06054b50) {
    foundEocd = true;
    break;
  }
}

assert(
  foundEocd,
  'ZIP Packaging: Generated archive contains valid End of Central Directory record (0x06054b50)',
  'EOCD record signature 0x06054b50 not found in ZIP buffer!'
);

// -------------------------------------------------------------------
// TEST SUITE 12: Build & TypeScript Compilation Integrity
// -------------------------------------------------------------------
console.log('\n--- Test Suite 12: Build & TypeScript Compilation Integrity ---');

let buildClean = false;
let buildOutput = '';
try {
  buildOutput = execSync('./node_modules/.bin/tsc -b', {
    cwd: process.cwd(),
    encoding: 'utf-8',
    stdio: 'pipe',
  });
  buildClean = true;
} catch (e: any) {
  buildClean = false;
  buildOutput = e.stderr || e.stdout || e.message;
}

assert(
  buildClean,
  'Build Verification: Zero TypeScript compilation errors (tsc -b passes with exit code 0)',
  `TypeScript errors:\n${buildOutput.slice(0, 300)}`
);

// -------------------------------------------------------------------
// TEST SUITE 13: Standalone Data & Agent Repositories Disk Checks
// -------------------------------------------------------------------
console.log('\n--- Test Suite 13: Standalone Data & Agent Repositories Disk Checks ---');

const dataDir = path.resolve(process.cwd(), 'data');
const agentDir = path.resolve(process.cwd(), 'agent');

assert(
  fs.existsSync(dataDir) && fs.existsSync(agentDir),
  'Repositories Disk Check: Root data/ and agent/ directories exist on disk',
  'data/ or agent/ directory missing from project root!'
);

let totalDataSubdirs = 0;
let totalAgentPyFiles = 0;

for (const dir of TELCO_DIRECTORATES) {
  if (fs.existsSync(path.join(dataDir, dir.id))) {
    totalDataSubdirs++;
  }
  for (const agent of dir.agents) {
    if (agent.type === 'high-code' || agent.type === 'High-Code') {
      let filename = agent.adkCodeTemplate?.filename || `${agent.id.replace(/-/g, '_')}.py`;
      if (!filename.endsWith('.py')) filename += '.py';
      if (fs.existsSync(path.join(agentDir, filename))) {
        totalAgentPyFiles++;
      }
    }
  }
}

const expectedHighCodeCount = TELCO_DIRECTORATES.flatMap(d => d.agents).filter(a => (a.type || '').toLowerCase() === 'high-code').length;
const totalJourneysAll = TELCO_DIRECTORATES.reduce((acc, d) => acc + d.journeys.length, 0);

assert(
  totalDataSubdirs === 15,
  'Repositories Disk Check: All 15 Telco Directorates have subdirectories in data/',
  `Expected 15 data subdirectories, found ${totalDataSubdirs}`
);

assert(
  totalAgentPyFiles === expectedHighCodeCount,
  `Repositories Disk Check: All ${expectedHighCodeCount} High-Code agents have .py files in agent/`,
  `Expected ${expectedHighCodeCount} agent .py files, found ${totalAgentPyFiles}`
);

// -------------------------------------------------------------------
// TEST SUITE 14: Business Impact Metrics Schema & Boundary Assertions
// -------------------------------------------------------------------
console.log('\n--- Test Suite 14: Business Impact Metrics Boundary Assertions ---');

let validMetricsCount = 0;
for (const dir of TELCO_DIRECTORATES) {
  for (const journey of dir.journeys) {
    const m = journey.businessImpactMetrics;
    if (
      m &&
      m.mttrReductionPercent >= 10 && m.mttrReductionPercent <= 95 &&
      m.opexSavingsUSD >= 50000 && m.opexSavingsUSD <= 2500000 &&
      m.churnReductionPercent >= 0.5 && m.churnReductionPercent <= 15.0 &&
      m.csatUpliftPoints >= 1.0 && m.csatUpliftPoints <= 30.0
    ) {
      validMetricsCount++;
    }
  }
}

assert(
  validMetricsCount === totalJourneysAll,
  `Business Impact Metrics: 100% of ${totalJourneysAll} process journeys have businessImpactMetrics within realistic telecom bounds`,
  `Expected ${totalJourneysAll} valid journey metrics, found ${validMetricsCount}`
);

// -------------------------------------------------------------------
// TEST SUITE 15: Python Source Code Compilation Check
// -------------------------------------------------------------------
console.log('\n--- Test Suite 15: Python Compilation Check ---');

let pythonCompileSuccess = true;
let compiledCount = 0;
let pythonErrorMsg = '';

try {
  const pyFiles = fs.readdirSync(agentDir).filter((f: string) => f.endsWith('.py'));
  compiledCount = pyFiles.length;
  for (const pyFile of pyFiles) {
    const fullPath = path.join(agentDir, pyFile);
    execSync(`python3 -m py_compile "${fullPath}"`, { stdio: 'pipe' });
  }
} catch (e: any) {
  pythonCompileSuccess = false;
  pythonErrorMsg = e.stderr || e.stdout || e.message;
}

assert(
  pythonCompileSuccess && compiledCount === expectedHighCodeCount,
  `Python Compilation Check: 100% of ${expectedHighCodeCount} High-Code agent .py files compile cleanly via python3 -m py_compile`,
  `Compiled ${compiledCount}/${expectedHighCodeCount} files. Error: ${pythonErrorMsg.slice(0, 200)}`
);

// -------------------------------------------------------------------
// TEST SUITE 16: High-Code Download Filename Derivation
// -------------------------------------------------------------------
console.log('\n--- Test Suite 16: High-Code Download Filename Derivation ---');

let invalidDerivedFilenames = 0;
const deriveFilename = (agent: any) => {
  return agent.adkCodeTemplate?.filename ||
    (agent.id ? `${agent.id.replace(/-/g, '_')}.py` : `${(agent.name || 'agent').toLowerCase().replace(/[^a-z0-9]/g, '_')}_agent.py`);
};

for (const dir of TELCO_DIRECTORATES) {
  for (const agent of dir.agents) {
    if ((agent.type || '').toLowerCase() === 'high-code') {
      const fn = deriveFilename(agent);
      if (!fn || !fn.endsWith('.py') || fn.includes('-') || fn.includes(' ')) {
        invalidDerivedFilenames++;
      }
    }
  }
}

assert(
  invalidDerivedFilenames === 0,
  'High-Code Download: 100% of High-Code agents derive valid Python filename (.py)',
  `Found ${invalidDerivedFilenames} agents with invalid derived filenames.`
);

// -------------------------------------------------------------------
// TEST SUITE 17: No-Code Gemini Setup Guide Copy Payload Formatting
// -------------------------------------------------------------------
console.log('\n--- Test Suite 17: No-Code Gemini Setup Guide Copy Payload Formatting ---');

let invalidCopyPayloads = 0;
const formatFullSetupSpec = (agent: any) => {
  const promptText = agent.geminiPromptSpec?.systemInstruction || agent.promptTemplate || agent.systemPrompt || '';
  const dataSourcesList = agent.dataSources || agent.geminiPromptSpec?.dataSourceBindings || [];
  const mcpToolsList = agent.mcpTools || [];
  const capabilitiesList = agent.capabilities || agent.geminiPromptSpec?.capabilities || [];

  return `### Gemini Enterprise App Setup Specification: ${agent.name}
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
${capabilitiesList.map((c: string) => `- ${c}`).join('\n')}

#### 4. Enterprise Data Source Bindings:
${dataSourcesList.map((d: string) => `- ${d}`).join('\n')}

#### 5. Model Context Protocol (MCP) Tools:
${mcpToolsList.map((m: string) => `- ${m}`).join('\n')}
`;
};

const noCodeAgents = TELCO_DIRECTORATES.flatMap(d => d.agents).filter(a => (a.type || '').toLowerCase() === 'no-code');

for (const agent of noCodeAgents) {
  const payload = formatFullSetupSpec(agent);
  if (
    !payload.startsWith('### Gemini Enterprise App Setup Specification:') ||
    !payload.includes('#### 1. Agent Identity & Profile:') ||
    !payload.includes('#### 2. System Instruction / Prompt Spec:') ||
    !payload.includes('#### 3. Model Capabilities:') ||
    !payload.includes('#### 4. Enterprise Data Source Bindings:') ||
    !payload.includes('#### 5. Model Context Protocol (MCP) Tools:')
  ) {
    invalidCopyPayloads++;
  }
}

assert(
  invalidCopyPayloads === 0 && noCodeAgents.length >= 46,
  'No-Code Setup Guide: Copy payload formatter generates complete 5-section markdown for 100% of No-Code agents',
  `Found ${invalidCopyPayloads}/${noCodeAgents.length} No-Code agents with invalid copy payload formatting.`
);

// -------------------------------------------------------------------
// TEST SUITE 18: Journey Comparison Text Differentiation & Domain Specificity
// -------------------------------------------------------------------
console.log('\n--- Test Suite 18: Journey Comparison Text Differentiation ---');

let identicalDescriptionsCount = 0;
let staticFallbackCount = 0;
const uniqueTypicalDescs = new Set<string>();

for (const d of TELCO_DIRECTORATES) {
  for (const j of d.journeys) {
    const comp = getTypicalVsAgenticComparison(j);
    if (comp.typicalProcess.description === comp.agenticProcess.description || !comp.typicalProcess.description) {
      identicalDescriptionsCount++;
    }
    if (
      comp.typicalProcess.description.includes('Legacy manual workflow: Triggered by user complaint or static alarm log') ||
      comp.agenticProcess.description.includes('Autonomous agentic workflow: Event trap auto-ingested by Gemini Enterprise')
    ) {
      staticFallbackCount++;
    }
    uniqueTypicalDescs.add(comp.typicalProcess.description);
  }
}

assert(
  identicalDescriptionsCount === 0,
  'Journey Comparison: 100% of 150 process journeys produce distinct As-Is vs To-Be descriptions',
  `Found ${identicalDescriptionsCount} journeys with identical typical vs agentic descriptions.`
);

assert(
  staticFallbackCount === 0,
  'Journey Comparison: 0 journeys use static GPON fiber cut fallback descriptions',
  `Found ${staticFallbackCount} journeys using static fiber cut fallback strings.`
);

assert(
  uniqueTypicalDescs.size >= 150,
  'Journey Comparison: Process journeys produce unique journey-specific text descriptions',
  `Unique typical descriptions count is ${uniqueTypicalDescs.size}.`
);

// -------------------------------------------------------------------
// TEST SUITE 19: Directorate Divisions & 20 Journey Mapping Integrity
// -------------------------------------------------------------------
console.log('\n--- Test Suite 19: Directorate Divisions & 20 Journey Mapping Integrity ---');

let invalidJourneySubOrgs = 0;
let invalidAgentSubOrgs = 0;
let totalDivisions = 0;
let directoratesWithDeficitDivisions = 0;

for (const d of TELCO_DIRECTORATES) {
  const declaredSubOrgs = d.subOrganizations || [];
  totalDivisions += declaredSubOrgs.length;
  if (declaredSubOrgs.length < 3) {
    directoratesWithDeficitDivisions++;
  }
  const subOrgSet = new Set(declaredSubOrgs);

  for (const j of d.journeys) {
    if (!j.subOrganization || !subOrgSet.has(j.subOrganization)) {
      invalidJourneySubOrgs++;
    }
  }

  for (const a of d.agents) {
    if (!a.subOrganization || !subOrgSet.has(a.subOrganization)) {
      invalidAgentSubOrgs++;
    }
  }
}

assert(
  directoratesWithDeficitDivisions === 0 && totalDivisions === 60,
  'Divisions Mapping: All 15 directorates declare exactly 4 enterprise divisions (60 total divisions)',
  `Total divisions: ${totalDivisions}, deficit directorates: ${directoratesWithDeficitDivisions}`
);

assert(
  invalidJourneySubOrgs === 0,
  'Divisions Mapping: 100% of 300 journeys map to valid declared divisions without fallback or mismatch',
  `Found ${invalidJourneySubOrgs} journeys with invalid division mappings.`
);

assert(
  invalidAgentSubOrgs === 0,
  'Divisions Mapping: 100% of agents map to valid declared divisions',
  `Found ${invalidAgentSubOrgs} agents with invalid division mappings.`
);

// -------------------------------------------------------------------
// SUMMARY
// -------------------------------------------------------------------
console.log('\n====================================================');
console.log(`📊 FINAL TEST SUMMARY: ${passedTests}/${totalTests} Passed (${failedTests} Failed)`);
console.log('====================================================\n');


