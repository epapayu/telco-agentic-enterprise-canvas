import fs from 'fs';
import path from 'path';
import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';

console.log('====================================================');
console.log('⚡ ADVERSARIAL TEST COVERAGE AUDIT SUITE');
console.log('====================================================\n');

let passed = 0;
let failed = 0;

function assertAdv(condition: boolean, testName: string, detail: string) {
  if (condition) {
    passed++;
    console.log(`✅ ADV PASS: ${testName}`);
  } else {
    failed++;
    console.log(`❌ ADV FAIL: ${testName}`);
    console.log(`   ↳ Detail: ${detail}`);
  }
}

// -------------------------------------------------------------------
// ADV 1: All 148 High-Code Agent Python files exist and have valid syntax (non-empty & python imports)
// -------------------------------------------------------------------
const agentDir = path.resolve(process.cwd(), 'agent');
let validAgentPyFiles = 0;
let invalidPyFiles: string[] = [];

for (const dir of TELCO_DIRECTORATES) {
  for (const agent of dir.agents) {
    if ((agent.type || '').toLowerCase() === 'high-code') {
      let filename = agent.adkCodeTemplate?.filename || `${agent.id.replace(/-/g, '_')}.py`;
      if (!filename.endsWith('.py')) filename += '.py';
      const filepath = path.join(agentDir, filename);
      if (fs.existsSync(filepath)) {
        const content = fs.readFileSync(filepath, 'utf-8');
        if (content.trim().length > 50 && (content.includes('import') || content.includes('def '))) {
          validAgentPyFiles++;
        } else {
          invalidPyFiles.push(`${filename}: empty or missing Python imports`);
        }
      } else {
        invalidPyFiles.push(`${filename}: missing file on disk`);
      }
    }
  }
}

const totalHighCodeCount = TELCO_DIRECTORATES.flatMap(d => d.agents).filter(a => (a.type || '').toLowerCase() === 'high-code').length;

assertAdv(
  validAgentPyFiles === totalHighCodeCount && invalidPyFiles.length === 0,
  `ADV-1: 100% of ${totalHighCodeCount} High-Code agent .py files exist and contain non-empty Python code`,
  `Found ${validAgentPyFiles}/${totalHighCodeCount} valid files. Issues: ${invalidPyFiles.slice(0, 5).join('; ')}`
);

// -------------------------------------------------------------------
// ADV 2: All 15 Directorates sample datasets exist in data/ with valid JSON/CSV
// -------------------------------------------------------------------
const dataDir = path.resolve(process.cwd(), 'data');
let validDataSubdirs = 0;
let missingDataFiles: string[] = [];

for (const dir of TELCO_DIRECTORATES) {
  const dirPath = path.join(dataDir, dir.id);
  if (fs.existsSync(dirPath)) {
    const files = fs.readdirSync(dirPath);
    if (files.length > 0 && files.some(f => f.endsWith('.json') || f.endsWith('.csv'))) {
      validDataSubdirs++;
    } else {
      missingDataFiles.push(`${dir.id}: no json/csv files found`);
    }
  } else {
    missingDataFiles.push(`${dir.id}: directory missing`);
  }
}

assertAdv(
  validDataSubdirs === 15 && missingDataFiles.length === 0,
  'ADV-2: 100% of 15 Directorates have structured sample datasets in data/',
  `Found ${validDataSubdirs}/15 valid datasets. Issues: ${missingDataFiles.slice(0, 5).join('; ')}`
);

// -------------------------------------------------------------------
// ADV 3: Business Impact Metrics completeness & mathematical constraints
// -------------------------------------------------------------------
let validMetricsJourneys = 0;
let invalidMetrics: string[] = [];

for (const dir of TELCO_DIRECTORATES) {
  for (const j of dir.journeys) {
    const m = j.businessImpactMetrics;
    if (!m) {
      invalidMetrics.push(`${j.id}: missing businessImpactMetrics`);
      continue;
    }
    const valid =
      typeof m.mttrReductionPercent === 'number' && m.mttrReductionPercent >= 10 && m.mttrReductionPercent <= 95 &&
      typeof m.opexSavingsUSD === 'number' && m.opexSavingsUSD >= 50000 && m.opexSavingsUSD <= 2500000 &&
      typeof m.churnReductionPercent === 'number' && m.churnReductionPercent >= 0.5 && m.churnReductionPercent <= 15.0 &&
      typeof m.csatUpliftPoints === 'number' && m.csatUpliftPoints >= 1.0 && m.csatUpliftPoints <= 30.0;

    if (valid) {
      validMetricsJourneys++;
    } else {
      invalidMetrics.push(`${j.id}: out of bounds metrics values (${JSON.stringify(m)})`);
    }
  }
}

const totalJourneysAll = TELCO_DIRECTORATES.reduce((acc, d) => acc + d.journeys.length, 0);

assertAdv(
  validMetricsJourneys === totalJourneysAll && invalidMetrics.length === 0,
  `ADV-3: 100% of ${totalJourneysAll} operating process journeys contain realistic Business Impact Metrics`,
  `Found ${validMetricsJourneys}/${totalJourneysAll} valid journeys. Issues: ${invalidMetrics.slice(0, 5).join('; ')}`
);

// -------------------------------------------------------------------
// ADV 4: No-Code agents Gemini Enterprise prompt spec & MCP tool array
// -------------------------------------------------------------------
let validNoCodeSpecs = 0;
let invalidNoCodeAgents: string[] = [];

for (const dir of TELCO_DIRECTORATES) {
  for (const agent of dir.agents) {
    if ((agent.type || '').toLowerCase() === 'no-code') {
      const hasPrompt = agent.geminiPromptSpec?.systemInstruction || agent.promptTemplate || agent.systemPrompt;
      const hasMcp = Array.isArray(agent.mcpTools) && agent.mcpTools.length > 0;
      const hasCap = Array.isArray(agent.capabilities || agent.geminiPromptSpec?.capabilities) && (agent.capabilities?.length || 0) > 0;

      if (hasPrompt && hasMcp && hasCap) {
        validNoCodeSpecs++;
      } else {
        invalidNoCodeAgents.push(`${agent.id}: prompt=${Boolean(hasPrompt)}, mcp=${Boolean(hasMcp)}, cap=${Boolean(hasCap)}`);
      }
    }
  }
}

const totalNoCodeCount = TELCO_DIRECTORATES.flatMap(d => d.agents).filter(a => (a.type || '').toLowerCase() === 'no-code').length;

assertAdv(
  validNoCodeSpecs === totalNoCodeCount && invalidNoCodeAgents.length === 0,
  `ADV-4: 100% of ${totalNoCodeCount} No-Code agents contain full prompt specs, MCP tools array, and capabilities`,
  `Found ${validNoCodeSpecs}/${totalNoCodeCount} valid. Issues: ${invalidNoCodeAgents.slice(0, 5).join('; ')}`
);

// -------------------------------------------------------------------
// ADV 5: Production Bundle Verification in dist/
// -------------------------------------------------------------------
const distIndex = path.resolve(process.cwd(), 'dist/index.html');
const distAssets = path.resolve(process.cwd(), 'dist/assets');
let distValid = false;

if (fs.existsSync(distIndex) && fs.existsSync(distAssets)) {
  const indexHtml = fs.readFileSync(distIndex, 'utf-8');
  const assetFiles = fs.readdirSync(distAssets);
  const jsBundle = assetFiles.find(f => f.endsWith('.js'));
  const cssBundle = assetFiles.find(f => f.endsWith('.css'));

  if (indexHtml.includes(jsBundle || '') && indexHtml.includes(cssBundle || '') && jsBundle && cssBundle) {
    distValid = true;
  }
}

assertAdv(
  distValid,
  'ADV-5: dist/ production bundle contains valid index.html referencing JS and CSS asset bundles',
  `distValid: ${distValid}`
);

console.log('\n====================================================');
console.log(`📊 ADVERSARIAL AUDIT SUMMARY: ${passed}/${passed + failed} Passed`);
console.log('====================================================\n');

if (failed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
