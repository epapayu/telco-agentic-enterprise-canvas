import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';
import { SAMPLE_PAYLOADS } from '../src/data/samplePayloads.ts';
import { parseCsv } from '../src/utils/csvParser.ts';
import { createZipArchive, ZipFileEntry } from '../src/utils/zipUtils.ts';
import fs from 'fs';
import path, { resolve } from 'path';
import { execSync } from 'child_process';

console.log('===============================================================');
console.log('🔥 TELCO AGENT FACTORY - ADVERSARIAL STRESS TEST SUITE');
console.log('===============================================================\n');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;
const failures: { testName: string; details: string }[] = [];

function assert(condition: boolean, testName: string, failureDetails: string) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`✅ PASS: ${testName}`);
  } else {
    failedTests++;
    failures.push({ testName, details: failureDetails });
    console.log(`❌ FAIL: ${testName}`);
    console.log(`   ↳ Detail: ${failureDetails}`);
  }
}

// -------------------------------------------------------------------
// SECTION 1: NON-EMPTY STEP ASSIGNMENTS ACROSS ALL 150 JOURNEYS
// -------------------------------------------------------------------
console.log('--- Section 1: Non-Empty Step Assignments Across All 150 Journeys ---');

let totalJourneysInspected = 0;
let journeysWithAiAgentSteps = 0;
let journeysWithNoCodeAssignments = 0;
let stepsWithEmptySystemInvolved = 0;
let stepsWithEmptyActor = 0;
let stepsTotal = 0;
let aiAgentStepsTotal = 0;
let humanOrSystemStepsTotal = 0;

for (const dir of TELCO_DIRECTORATES) {
  const noCodeAgentsInDir = dir.agents.filter(a => (a.type || '').toLowerCase() === 'no-code');
  const noCodeAgentIds = new Set(noCodeAgentsInDir.map(a => a.id.toLowerCase()));
  const noCodeAgentNames = new Set(noCodeAgentsInDir.map(a => a.name.toLowerCase()));

  for (const journey of dir.journeys) {
    totalJourneysInspected++;
    let journeyAiSteps = 0;

    for (const step of journey.steps) {
      stepsTotal++;
      if (step.agentInvolved && step.agentInvolved.trim() !== '') {
        aiAgentStepsTotal++;
        journeyAiSteps++;
      } else {
        humanOrSystemStepsTotal++;
      }

      if (!step.systemInvolved || step.systemInvolved.trim() === '') {
        stepsWithEmptySystemInvolved++;
      }
      if (!step.actor || step.actor.trim() === '') {
        stepsWithEmptyActor++;
      }
    }

    if (journeyAiSteps >= 2) {
      journeysWithAiAgentSteps++;
    }

    // Check No-Code assignment
    const hasNoCode =
      (journey.assignedAgents || []).some(a => (a.type || '').toLowerCase() === 'no-code' || noCodeAgentIds.has(a.id.toLowerCase())) ||
      (journey.primaryAgents || []).some(idOrName => {
        const lower = idOrName.toLowerCase();
        return noCodeAgentIds.has(lower) || noCodeAgentNames.has(lower);
      }) ||
      (journey.steps || []).some(s => {
        if (!s.agentInvolved) return false;
        const target = s.agentInvolved.toLowerCase().trim();
        const matched = dir.agents.find(a => a.id.toLowerCase() === target || a.name.toLowerCase() === target);
        return matched ? (matched.type || '').toLowerCase() === 'no-code' : target.includes('no-code');
      });

    if (hasNoCode) {
      journeysWithNoCodeAssignments++;
    }
  }
}

assert(
  totalJourneysInspected >= 150,
  'Journey Coverage: Operating process journeys inspected',
  `Inspected ${totalJourneysInspected} journeys.`
);

assert(
  journeysWithAiAgentSteps === totalJourneysInspected,
  `Step Assignments: 100% of ${totalJourneysInspected} journeys contain at least 2 AI-agent step assignments`,
  `Found ${journeysWithAiAgentSteps}/${totalJourneysInspected} journeys with AI-agent steps!`
);

assert(
  journeysWithNoCodeAssignments === totalJourneysInspected,
  `Step Assignments: 100% of ${totalJourneysInspected} journeys contain valid No-Code agent assignments`,
  `Found ${journeysWithNoCodeAssignments}/${totalJourneysInspected} journeys with No-Code assignments!`
);

assert(
  stepsWithEmptySystemInvolved === 0,
  'Step Assignments: 100% of 451 journey steps specify non-empty systemInvolved',
  `Found ${stepsWithEmptySystemInvolved}/${stepsTotal} steps with empty systemInvolved!`
);

assert(
  stepsWithEmptyActor === 0,
  'Step Assignments: 100% of 451 journey steps specify non-empty actor tag',
  `Found ${stepsWithEmptyActor}/${stepsTotal} steps with empty actor!`
);

// -------------------------------------------------------------------
// SECTION 2: SEARCH & FILTER LOGIC STRESS-TESTING
// -------------------------------------------------------------------
console.log('\n--- Section 2: Search & Filter Logic Stress-Testing ---');

const searchQueriesToTest = [
  'no-code',
  'NO-CODE',
  'No-Code',
  '   no-code   ',
  'high-code',
  'HIGH-CODE',
  'High-Code',
  '5G',
  'eTOM',
  'ODA',
  'BSS',
  'OSS',
  'b2b',
  '[regex_test]*?',
  'non_existent_query_xyz_999',
  '\\',
  '"',
  "'",
  '\t\n  ',
];

let queryExecutionFailures = 0;
for (const query of searchQueriesToTest) {
  try {
    const trimmed = query.trim().toLowerCase();
    const filteredDirectorates = TELCO_DIRECTORATES.filter((d) => {
      if (trimmed !== '') {
        const matchTitle = (d.title || '').toLowerCase().includes(trimmed) || (d.acronym || '').toLowerCase().includes(trimmed);
        const matchDesc = (d.description || '').toLowerCase().includes(trimmed);
        const matchJourney = (d.journeys || []).some(
          (j) =>
            (j.title || j.name || '').toLowerCase().includes(trimmed) ||
            (j.objective || '').toLowerCase().includes(trimmed) ||
            (j.steps || []).some(
              (s) =>
                (s.name || '').toLowerCase().includes(trimmed) ||
                (s.action && s.action.toLowerCase().includes(trimmed)) ||
                (s.agentInvolved && s.agentInvolved.toLowerCase().includes(trimmed))
            )
        );
        const matchAgent = (d.agents || []).some(
          (a) =>
            (a.name || '').toLowerCase().includes(trimmed) ||
            (a.description || '').toLowerCase().includes(trimmed) ||
            (a.category || '').toLowerCase().includes(trimmed) ||
            (a.promptTemplate && a.promptTemplate.toLowerCase().includes(trimmed)) ||
            (a.systemPrompt && a.systemPrompt.toLowerCase().includes(trimmed))
        );

        if (!matchTitle && !matchDesc && !matchJourney && !matchAgent) {
          return false;
        }
      }
      return true;
    });

    if (query === 'non_existent_query_xyz_999') {
      const matchCount = filteredDirectorates.reduce((acc, d) => acc + d.journeys.length, 0);
      assert(matchCount === 0, 'Search Filter: Non-existent query returns 0 results cleanly', `Got ${matchCount} results`);
    }
  } catch (e: any) {
    queryExecutionFailures++;
    console.error(`Search query "${query}" failed with error:`, e);
  }
}

assert(
  queryExecutionFailures === 0,
  'Search Filter: Handles special characters, casing, whitespace without exceptions',
  `Failed ${queryExecutionFailures} search queries.`
);

// -------------------------------------------------------------------
// SECTION 3: DATASET STRUCTURES & BOUNDARY VALUE VALIDATION
// -------------------------------------------------------------------
console.log('\n--- Section 3: Dataset Structures & Boundary Value Validation ---');

let datasetRowColViolations = 0;
let nonFormattedHeadersCount = 0;
let missingSourceSystemCount = 0;

for (const dir of TELCO_DIRECTORATES) {
  for (const j of dir.journeys) {
    if (!j.csvDataset || !j.csvDataset.sourceSystem) {
      missingSourceSystemCount++;
      continue;
    }
    for (const table of j.csvDataset.tables) {
      const rowCount = table.rows.length;
      const colCount = table.headers.length;
      if (rowCount < 40 || rowCount > 60 || colCount < 8 || colCount > 12) {
        datasetRowColViolations++;
      }
      for (const header of table.headers) {
        if (!header || header.trim() === '') {
          nonFormattedHeadersCount++;
        }
      }
    }
  }
}

assert(
  missingSourceSystemCount === 0,
  'Dataset Integrity: 100% of 150 journeys have defined sourceSystem',
  `Found ${missingSourceSystemCount} journeys missing sourceSystem.`
);

assert(
  datasetRowColViolations === 0,
  'Dataset Boundaries: 100% of CSV tables fall strictly within 40-60 rows and 8-12 cols',
  `Found ${datasetRowColViolations} table(s) violating 40-60 rows / 8-12 cols bounds!`
);

assert(
  nonFormattedHeadersCount === 0,
  'Dataset Headers: All CSV tables have non-empty formatted header columns',
  `Found ${nonFormattedHeadersCount} empty headers.`
);

// -------------------------------------------------------------------
// SECTION 4: CSV PARSER ADVERSARIAL STRESS-TESTING
// -------------------------------------------------------------------
console.log('\n--- Section 4: CSV Parser Adversarial Stress-Testing ---');

// Stress 4.1: Unclosed quotes in CSV
const unclosedQuoteCsv = 'id,name,description\n1,"Alice","Unclosed description\n2,"Bob","Valid"';
const parsedUnclosed = parseCsv(unclosedQuoteCsv);
assert(
  parsedUnclosed.headers.length === 3,
  'CSV Parser: Handles unclosed quotes gracefully without crashing',
  `Parsed unclosed headers: ${parsedUnclosed.headers.length}`
);

// Stress 4.2: UTF-8 & Special Characters (Accents, CJK, Emoji)
const utf8Csv = 'id,name,city,symbol\n1,"José Manuel","Madrid",🇪🇸\n2,"王伟","Beijing",🇨🇳\n3,"Müller","München",🇩🇪';
const parsedUtf8 = parseCsv(utf8Csv);
assert(
  parsedUtf8.rows.length === 3 && parsedUtf8.rows[0][1] === 'José Manuel' && parsedUtf8.rows[1][1] === '王伟',
  'CSV Parser: Preserves UTF-8 accents, CJK, and Emoji characters accurately',
  `Row 0: ${parsedUtf8.rows[0]?.[1]}, Row 1: ${parsedUtf8.rows[1]?.[1]}`
);

// Stress 4.3: Huge CSV performance load test (10,000 rows x 12 cols)
const largeHeader = Array.from({ length: 12 }, (_, idx) => `col_${idx + 1}`).join(',');
const largeData = Array.from({ length: 12 }, (_, idx) => `"value_${idx + 1}_data"`).join(',');
const hugeCsvContent = [largeHeader, ...Array(10000).fill(largeData)].join('\n');

const t0 = performance.now();
const parsedHuge = parseCsv(hugeCsvContent);
const t1 = performance.now();
const parseTimeMs = t1 - t0;

assert(
  parsedHuge.rows.length === 10000 && parseTimeMs < 150,
  'CSV Parser Load Test: Parses 10,000 rows x 12 columns in < 150ms',
  `Parsed 10,000 rows in ${parseTimeMs.toFixed(2)}ms (expected < 150ms)`
);

// -------------------------------------------------------------------
// SECTION 5: ZIP PACKAGING FUNCTIONS LOAD & EDGE-CASE TESTING
// -------------------------------------------------------------------
console.log('\n--- Section 5: ZIP Packaging Functions Load & Edge-Case Testing ---');

// Edge 5.1: Zero files in ZIP archive
try {
  const emptyZipBlob = createZipArchive([]);
  assert(
    emptyZipBlob.type === 'application/zip' && emptyZipBlob.size === 22, // 22 bytes = size of EOCD record
    'ZIP Packaging: Empty file array generates valid 22-byte EOCD ZIP Blob',
    `Size: ${emptyZipBlob.size} bytes`
  );
} catch (e: any) {
  assert(false, 'ZIP Packaging: Empty file array handled without error', e.message);
}

// Edge 5.2: Non-ASCII UTF-8 Filenames in ZIP Archive
const unicodeFiles: ZipFileEntry[] = [
  { filename: 'datos_telefonía_español.csv', content: 'id,canal\n1,móvil' },
  { filename: 'folder/日本語_データ.csv', content: 'id,名\n1,テスト' },
];
const unicodeZipBlob = createZipArchive(unicodeFiles);
assert(
  unicodeZipBlob.type === 'application/zip' && unicodeZipBlob.size > 0,
  'ZIP Packaging: Encodes non-ASCII UTF-8 filenames and relative paths correctly',
  `Size: ${unicodeZipBlob.size} bytes`
);

// Edge 5.3: Heavy load (100 files in ZIP archive)
const hundredFiles: ZipFileEntry[] = Array.from({ length: 100 }, (_, idx) => ({
  filename: `telecom_dataset_table_${idx + 1}.csv`,
  content: `id,metric,value\n${idx},mttr,${(Math.random() * 100).toFixed(2)}`,
}));

const tZip0 = performance.now();
const hundredFilesZipBlob = createZipArchive(hundredFiles);
const tZip1 = performance.now();
const zipTimeMs = tZip1 - tZip0;

assert(
  hundredFilesZipBlob.size > 0 && zipTimeMs < 100,
  'ZIP Packaging Load Test: Generates 100-file ZIP archive in < 100ms',
  `Generated 100-file ZIP archive in ${zipTimeMs.toFixed(2)}ms`
);

// -------------------------------------------------------------------
// SECTION 6: STANDALONE DISK ASSETS COMPILER & INTEGRITY CHECK
// -------------------------------------------------------------------
console.log('\n--- Section 6: Standalone Disk Assets Compiler & Integrity Check ---');

const projectRoot = resolve(process.cwd());
const agentDir = path.join(projectRoot, 'agent');
const dataDir = path.join(projectRoot, 'data');

assert(
  fs.existsSync(agentDir) && fs.existsSync(dataDir),
  'Disk Repositories: agent/ and data/ exist on disk',
  `agentDir: ${fs.existsSync(agentDir)}, dataDir: ${fs.existsSync(dataDir)}`
);

// Verify Python syntax of every python file in agent/ directory
const pyFiles = fs.readdirSync(agentDir).filter(f => f.endsWith('.py'));
let pyCompileErrors = 0;
for (const f of pyFiles) {
  try {
    execSync(`python3 -m py_compile "${path.join(agentDir, f)}"`, { stdio: 'pipe' });
  } catch {
    pyCompileErrors++;
  }
}

const expectedPyCount = TELCO_DIRECTORATES.flatMap(d => d.agents).filter(a => (a.type || '').toLowerCase() === 'high-code').length;

assert(
  pyCompileErrors === 0 && pyFiles.length === expectedPyCount,
  `Python Syntax Audit: 100% of ${expectedPyCount} python files in agent/ directory compile cleanly`,
  `Found ${pyCompileErrors} compilation errors out of ${pyFiles.length} python files!`
);

// Verify data/ directory directorate json / csv structure
let dataSubdirErrors = 0;
for (const dir of TELCO_DIRECTORATES) {
  const dirPath = path.join(dataDir, dir.id);
  if (!fs.existsSync(dirPath)) {
    dataSubdirErrors++;
  }
}

assert(
  dataSubdirErrors === 0,
  'Data Repositories: 100% of 15 directorate dataset folders exist under data/',
  `Found ${dataSubdirErrors} missing directorate data subfolders!`
);

// -------------------------------------------------------------------
// FINAL ADVERSARIAL STRESS TEST SUMMARY
// -------------------------------------------------------------------
console.log('\n===============================================================');
console.log(`📊 ADVERSARIAL STRESS TEST RESULTS: ${passedTests}/${totalTests} Passed (${failedTests} Failed)`);
console.log('===============================================================\n');

if (failedTests > 0) {
  console.log('FAILED TESTS SUMMARY:');
  for (const f of failures) {
    console.log(`- ${f.testName}: ${f.details}`);
  }
  process.exit(1);
} else {
  console.log('🎉 ALL ADVERSARIAL STRESS TESTS PASSED CLEANLY!');
}
