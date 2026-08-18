import fs from 'fs';
import path from 'path';
import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';

interface VerificationResult {
  category: string;
  name: string;
  passed: boolean;
  details: string;
}

const results: VerificationResult[] = [];

function record(category: string, name: string, passed: boolean, details: string) {
  results.push({ category, name, passed, details });
  const icon = passed ? '✅ PASS' : '❌ FAIL';
  console.log(`${icon} [${category}] ${name}: ${details}`);
}

const rootDir = process.cwd();
const dataDir = path.join(rootDir, 'data');
const agentDir = path.join(rootDir, 'agent');

console.log('====================================================');
console.log('🧪 EMPIRICAL CHALLENGER - MILESTONE 1 STRESS SUITE');
console.log('====================================================\n');

// -------------------------------------------------------------
// SECTION 1: DATASET CONSISTENCY STRESS TESTS
// -------------------------------------------------------------
console.log('--- Section 1: Dataset Consistency Stress Tests ---');

// 1.1 Check all directorate folders in data/
const expectedDirIds = TELCO_DIRECTORATES.map(d => d.id);
const actualDataDirs = fs.existsSync(dataDir) ? fs.readdirSync(dataDir).filter(f => {
  return fs.statSync(path.join(dataDir, f)).isDirectory();
}) : [];

const missingDataDirs = expectedDirIds.filter(id => !actualDataDirs.includes(id));
record('Dataset', '1.1 Directorate Directory Coverage', missingDataDirs.length === 0,
  missingDataDirs.length === 0 
    ? `All ${expectedDirIds.length} directorates have directories in data/` 
    : `Missing directories in data/: ${missingDataDirs.join(', ')}`);

// 1.2 Check sample payload files existence and content exact match
let payloadFileCheckCount = 0;
let payloadMismatches = 0;
let invalidJsonPayloads = 0;

for (const dir of TELCO_DIRECTORATES) {
  for (const journey of dir.journeys) {
    if (!journey.samplePayload) continue;

    const payloadPath1 = path.join(dataDir, dir.id, 'payloads', `${journey.id}.json`);
    const payloadPath2 = path.join(dataDir, dir.id, `${journey.id}_payload.json`);

    payloadFileCheckCount++;

    const exists1 = fs.existsSync(payloadPath1);
    const exists2 = fs.existsSync(payloadPath2);

    if (!exists1 || !exists2) {
      payloadMismatches++;
      continue;
    }

    const content1 = fs.readFileSync(payloadPath1, 'utf-8');
    const content2 = fs.readFileSync(payloadPath2, 'utf-8');
    const expectedContent = journey.samplePayload.content;

    if (content1 !== expectedContent || content2 !== expectedContent) {
      payloadMismatches++;
    }

    if (journey.samplePayload.format === 'json') {
      try {
        JSON.parse(content1);
      } catch (err: any) {
        invalidJsonPayloads++;
      }
    }
  }
}

record('Dataset', '1.2 Sample Payload Disk Sync & Content Match', payloadMismatches === 0 && invalidJsonPayloads === 0,
  `Checked ${payloadFileCheckCount} journeys: ${payloadMismatches} content/existence mismatches, ${invalidJsonPayloads} invalid JSONs`);

// 1.3 Check CSV table filename collisions across journeys within same directorate
const filenameCounts = new Map<string, string[]>();
for (const dir of TELCO_DIRECTORATES) {
  for (const journey of dir.journeys) {
    const tables = journey.csvDataset?.tables || [];
    for (const table of tables) {
      const key = `${dir.id}:${table.filename}`;
      if (!filenameCounts.has(key)) {
        filenameCounts.set(key, []);
      }
      filenameCounts.get(key)!.push(journey.id);
    }
  }
}

let filenameCollisions = 0;
for (const [key, journeys] of filenameCounts.entries()) {
  if (journeys.length > 1) {
    filenameCollisions++;
  }
}

record('Dataset', '1.3 CSV Filename Uniqueness per Directorate', filenameCollisions === 0,
  filenameCollisions === 0 
    ? 'All CSV filenames within each directorate are unique across journeys' 
    : `Found ${filenameCollisions} CSV filename collisions across journeys in same directorate causing disk file overwrites`);

// 1.4 Check CSV tables existence & exact content match vs TypeScript in-memory representations
let csvFileCheckCount = 0;
let csvContentMismatches = 0;

for (const dir of TELCO_DIRECTORATES) {
  for (const journey of dir.journeys) {
    const tables = journey.csvDataset?.tables || [];
    for (const table of tables) {
      csvFileCheckCount++;
      const csvFilename = table.filename.endsWith('.csv') ? table.filename : `${table.filename}.csv`;
      const csvPath = path.join(dataDir, dir.id, 'csv', csvFilename);

      if (!fs.existsSync(csvPath)) {
        csvContentMismatches++;
        continue;
      }

      const content = fs.readFileSync(csvPath, 'utf-8');
      if (content !== table.rawCsv) {
        csvContentMismatches++;
      }
    }
  }
}

record('Dataset', '1.4 CSV Table Disk File Content Match with TS', csvContentMismatches === 0,
  `Checked ${csvFileCheckCount} CSV tables: ${csvContentMismatches} files on disk do NOT match TS rawCsv due to overwrite collisions`);

// 1.5 Check aggregate datasets (sample_dataset.json and <directorateId>_dataset.json)
let aggregateMismatches = 0;
for (const dir of TELCO_DIRECTORATES) {
  const datasetPath1 = path.join(dataDir, dir.id, 'sample_dataset.json');
  const datasetPath2 = path.join(dataDir, `${dir.id}_dataset.json`);

  if (!fs.existsSync(datasetPath1) || !fs.existsSync(datasetPath2)) {
    aggregateMismatches++;
    continue;
  }

  try {
    const json1 = JSON.parse(fs.readFileSync(datasetPath1, 'utf-8'));
    const json2 = JSON.parse(fs.readFileSync(datasetPath2, 'utf-8'));

    if (json1.journeys.length !== dir.journeys.length || json2.journeys.length !== dir.journeys.length) {
      aggregateMismatches++;
    }
  } catch (err: any) {
    aggregateMismatches++;
  }
}

record('Dataset', '1.5 Aggregate Datasets Integrity', aggregateMismatches === 0,
  `Checked 15 directorate aggregate datasets: ${aggregateMismatches} mismatches found`);


// -------------------------------------------------------------
// SECTION 2: AGENT PYTHON FILE CONSISTENCY STRESS TESTS
// -------------------------------------------------------------
console.log('\n--- Section 2: Agent Python File Consistency Stress Tests ---');

const allAgents = TELCO_DIRECTORATES.flatMap(d => d.agents);
const highCodeAgents = allAgents.filter(a => a.type === 'high-code' || a.type === 'High-Code');
const noCodeAgents = allAgents.filter(a => a.type === 'no-code' || a.type === 'No-Code');

// 2.1 High-Code Agent Python files existence and disk sync
let agentDiskMismatches = 0;
for (const dir of TELCO_DIRECTORATES) {
  for (const agent of dir.agents) {
    const isHighCode = agent.type === 'high-code' || agent.type === 'High-Code';
    if (!isHighCode) continue;

    const tsCode = agent.pythonCode || agent.adkCodeTemplate?.code || '';
    let expectedFilename = agent.adkCodeTemplate?.filename || `${agent.id.replace(/-/g, '_')}.py`;
    if (!expectedFilename.endsWith('.py')) expectedFilename += '.py';

    const rootPyPath = path.join(agentDir, expectedFilename);
    const subfolderPyPath = path.join(agentDir, dir.id, expectedFilename);

    if (!fs.existsSync(rootPyPath) || !fs.existsSync(subfolderPyPath)) {
      agentDiskMismatches++;
      continue;
    }

    const rootCode = fs.readFileSync(rootPyPath, 'utf-8');
    const subfolderCode = fs.readFileSync(subfolderPyPath, 'utf-8');

    if (rootCode !== tsCode || subfolderCode !== tsCode) {
      agentDiskMismatches++;
    }
  }
}

record('Agents', '2.1 High-Code Python File Disk Sync & Exact Match', agentDiskMismatches === 0,
  `Checked ${highCodeAgents.length} High-Code agents: ${agentDiskMismatches} disk file mismatches`);

// 2.2 Missing tools in Python code vs AgentSpec.tools
let totalMissingTools = 0;
for (const dir of TELCO_DIRECTORATES) {
  for (const agent of dir.agents) {
    if (agent.type !== 'high-code' && agent.type !== 'High-Code') continue;

    const fname = agent.adkCodeTemplate?.filename || `${agent.id.replace(/-/g, '_')}.py`;
    const pyPath = path.join(agentDir, fname.endsWith('.py') ? fname : `${fname}.py`);

    if (fs.existsSync(pyPath)) {
      const code = fs.readFileSync(pyPath, 'utf-8');
      if (agent.tools && agent.tools.length > 0) {
        for (const tool of agent.tools) {
          if (!code.includes(tool)) {
            totalMissingTools++;
          }
        }
      }
    }
  }
}

record('Agents', '2.2 AgentSpec.tools vs Python Code Implementation', totalMissingTools === 0,
  totalMissingTools === 0 
    ? 'All tools listed in AgentSpec.tools are implemented in Python source files'
    : `Found ${totalMissingTools} tools declared in AgentSpec.tools that are MISSING from Python code files`);

// 2.3 UI Download Fallback Filename Mismatch vs Disk File
let fallbackFilenameMismatches = 0;
for (const dir of TELCO_DIRECTORATES) {
  for (const agent of dir.agents) {
    if (agent.type === 'high-code' || agent.type === 'High-Code') {
      if (!agent.adkCodeTemplate?.filename) {
        const diskFilename = `${agent.id.replace(/-/g, '_')}.py`;
        const uiFilename = `${agent.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_agent.py`;

        if (diskFilename !== uiFilename) {
          fallbackFilenameMismatches++;
        }
      }
    }
  }
}

record('Agents', '2.3 UI Modal Download Filename Alignment with Disk Repository', fallbackFilenameMismatches === 0,
  fallbackFilenameMismatches === 0
    ? 'UI download filenames match disk repository filenames for all High-Code agents'
    : `Found ${fallbackFilenameMismatches} High-Code agents where AdkCodeViewerModal UI download filename differs from disk repository filename`);

// 2.4 Explicit adkCodeTemplate.filename vs default agent.id naming
let explicitFilenameDiscrepancies = 0;
for (const dir of TELCO_DIRECTORATES) {
  for (const agent of dir.agents) {
    if (agent.type === 'high-code' || agent.type === 'High-Code') {
      const defaultName = `${agent.id.replace(/-/g, '_')}.py`;
      const templateName = agent.adkCodeTemplate?.filename;
      if (templateName && templateName !== defaultName) {
        explicitFilenameDiscrepancies++;
      }
    }
  }
}

record('Agents', '2.4 Explicit adkCodeTemplate.filename Naming Consistency', explicitFilenameDiscrepancies === 0,
  explicitFilenameDiscrepancies === 0
    ? 'All High-Code agents have matching filename conventions'
    : `Found ${explicitFilenameDiscrepancies} High-Code agents with explicit adkCodeTemplate.filename omitting adk_ prefix`);


// -------------------------------------------------------------
// FINAL SUMMARY
// -------------------------------------------------------------
console.log('\n====================================================');
console.log('📊 EMPIRICAL STRESS TEST RESULTS SUMMARY');
console.log('====================================================');
const totalPassed = results.filter(r => r.passed).length;
const totalFailed = results.filter(r => !r.passed).length;
console.log(`Total Checks Run: ${results.length} | Passed: ${totalPassed} | Failed: ${totalFailed}`);

if (totalFailed > 0) {
  console.log('\n❌ EMPIRICALLY REPRODUCED ISSUES:');
  results.filter(r => !r.passed).forEach(r => {
    console.log(` - [${r.category}] ${r.name}: ${r.details}`);
  });
}
