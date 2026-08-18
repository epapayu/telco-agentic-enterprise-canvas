import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';
import { getTypicalVsAgenticComparison } from '../src/utils/journeyProcessUtils.ts';
import type { OperatingProcessJourney } from '../src/data/types.ts';

console.log('===============================================================');
console.log('🧪 EMPIRICAL CHALLENGER: Milestone 6 Text Differentiation Test');
console.log('===============================================================\n');

let totalChecks = 0;
let totalPassed = 0;
let totalFailed = 0;

function assert(condition: boolean, testName: string, failureDetail?: string) {
  totalChecks++;
  if (condition) {
    totalPassed++;
    console.log(`✅ PASS: ${testName}`);
  } else {
    totalFailed++;
    console.error(`❌ FAIL: ${testName}`);
    if (failureDetail) {
      console.error(`   Detail: ${failureDetail}`);
    }
  }
}

// 1. Gather all journeys across all 15 directorates
const allJourneys: Array<{ directorateId: string; directorateName: string; journey: OperatingProcessJourney }> = [];
const directoratesCount = TELCO_DIRECTORATES.length;

assert(directoratesCount === 15, `Directorate Count Check: Expected 15, got ${directoratesCount}`);

TELCO_DIRECTORATES.forEach((dir) => {
  dir.journeys.forEach((j) => {
    allJourneys.push({
      directorateId: dir.id,
      directorateName: dir.name,
      journey: j,
    });
  });
});

assert(
  allJourneys.length === 150,
  `Total Process Journeys Count Check: Expected 150, got ${allJourneys.length}`
);

// 2. Test 100% differentiation between typicalProcess.description and agenticProcess.description
console.log('\n--- Assertion 1: Typical vs Agentic Description Differentiation across all 150 Journeys ---');

let diffCount = 0;
const typicalDescs: string[] = [];
const agenticDescs: string[] = [];
const comparisonPairs: string[] = [];
const directorateJourneyDescsMap = new Map<string, { typical: string[]; agentic: string[] }>();

allJourneys.forEach(({ directorateId, journey }) => {
  const comp = getTypicalVsAgenticComparison(journey);
  const typicalDesc = comp.typicalProcess.description;
  const agenticDesc = comp.agenticProcess.description;

  if (typicalDesc && agenticDesc && typicalDesc !== agenticDesc) {
    diffCount++;
  }

  typicalDescs.push(typicalDesc);
  agenticDescs.push(agenticDesc);
  comparisonPairs.push(`${typicalDesc} ||| ${agenticDesc}`);

  if (!directorateJourneyDescsMap.has(directorateId)) {
    directorateJourneyDescsMap.set(directorateId, { typical: [], agentic: [] });
  }
  const dirMap = directorateJourneyDescsMap.get(directorateId)!;
  dirMap.typical.push(typicalDesc);
  dirMap.agentic.push(agenticDesc);
});

assert(
  diffCount === 150,
  `100% Typical vs Agentic Text Differentiation: ${diffCount}/150 journeys have typicalProcess.description !== agenticProcess.description`,
  `Only ${diffCount} out of 150 journeys had non-matching descriptions.`
);

// 3. Test Uniqueness across all 150 Process Journeys
console.log('\n--- Assertion 2: Text Uniqueness & Journey-Specific Content across 15 Directorates ---');

const uniqueTypicalSet = new Set(typicalDescs);
assert(
  uniqueTypicalSet.size === 150,
  `Typical Process Descriptions Uniqueness: ${uniqueTypicalSet.size}/150 unique descriptions across all journeys`,
  `Found ${150 - uniqueTypicalSet.size} duplicate typical process descriptions.`
);

const uniqueAgenticSet = new Set(agenticDescs);
assert(
  uniqueAgenticSet.size === 150,
  `Agentic Process Descriptions Uniqueness: ${uniqueAgenticSet.size}/150 unique descriptions across all journeys`,
  `Found ${150 - uniqueAgenticSet.size} duplicate agentic process descriptions.`
);

const uniquePairsSet = new Set(comparisonPairs);
assert(
  uniquePairsSet.size === 150,
  `Comparison Pair Descriptions Uniqueness: ${uniquePairsSet.size}/150 unique comparison pairs`,
  `Found ${150 - uniquePairsSet.size} duplicate comparison pairs.`
);

// 4. Test Directorate-Specific Integrity & No Generic Fallback Dominance
console.log('\n--- Assertion 3: Directorate-Specific Integrity & Non-Generic Fallbacks ---');

let genericFallbackCount = 0;
let meaningfulLengthCount = 0;
let journeyTitleInjectedCount = 0;

allJourneys.forEach(({ journey }) => {
  const comp = getTypicalVsAgenticComparison(journey);
  const journeyTitle = journey.title || journey.name || '';
  
  if (
    comp.typicalProcess.description.includes('Legacy manual workflow for Telecom Operating Process:') &&
    comp.typicalProcess.description.includes('Requires multi-step human handling across legacy systems.')
  ) {
    genericFallbackCount++;
  }

  if (comp.typicalProcess.description.length >= 40 && comp.agenticProcess.description.length >= 40) {
    meaningfulLengthCount++;
  }

  if (
    comp.typicalProcess.description.includes(journeyTitle) &&
    comp.agenticProcess.description.includes(journeyTitle)
  ) {
    journeyTitleInjectedCount++;
  }
});

assert(
  genericFallbackCount === 0,
  `Zero Generic Fallback Descriptions: ${150 - genericFallbackCount}/150 journeys contain authentic specific text`,
  `Detected ${genericFallbackCount} fallback generic descriptions.`
);

assert(
  meaningfulLengthCount === 150,
  `Description Substantial Length Assertion: 100% of 150 journeys have descriptions >= 40 chars`,
  `Only ${meaningfulLengthCount}/150 descriptions met the minimum length requirement.`
);

assert(
  journeyTitleInjectedCount === 150,
  `Journey Title Injection Check: 100% of 150 comparison descriptions explicitly embed the specific journey title`,
  `Only ${journeyTitleInjectedCount}/150 descriptions embedded the journey title.`
);

// 5. Test Edge Cases & Input Robustness for getTypicalVsAgenticComparison
console.log('\n--- Assertion 4: Edge Cases & Synthetic Stress Testing for getTypicalVsAgenticComparison ---');

// Case A: Synthetic journey with minimal fields
const minimalJourney: OperatingProcessJourney = {
  id: 'test-synth-01',
  title: 'Synthetic Test Journey',
  subOrganization: 'Test SubOrg',
  description: 'Test description for synthetic journey',
  objective: 'Test objective for synthetic journey',
  etomL2: 'Test eTOM L2',
  etomL3: 'Test eTOM L3',
  odaComponent: 'Test ODA Component',
  businessImpactMetrics: {
    mttrReductionPct: 50,
    costSavingsUsd: 1000,
    errorReductionPct: 80,
    slaCompliancePct: 99,
  },
  csvDataset: {
    primaryTable: 'test_table',
    sourceSystem: 'test_system',
    tables: [{ tableName: 'test_table', recordCount: 10, headers: ['id'], rows: [['1']] }],
  },
  steps: [
    { stepNumber: 1, name: 'Step 1', trigger: 'Trig 1', actor: 'Actor 1', description: 'Desc 1', systemInvolved: 'Sys 1' },
    { stepNumber: 2, name: 'Step 2', trigger: 'Trig 2', actor: 'Actor 2', description: 'Desc 2', systemInvolved: 'Sys 2' },
    { stepNumber: 3, name: 'Step 3', trigger: 'Trig 3', actor: 'Actor 3', description: 'Desc 3', systemInvolved: 'Sys 3' },
  ],
};

const synthComp = getTypicalVsAgenticComparison(minimalJourney);
assert(
  synthComp.typicalProcess.description !== synthComp.agenticProcess.description,
  'Minimal Synthetic Journey: typical !== agentic description'
);
assert(
  synthComp.typicalProcess.stepsSummary.length === 3,
  `Minimal Synthetic Journey Steps Summary Length: expected 3, got ${synthComp.typicalProcess.stepsSummary.length}`
);

// Case B: Explicit comparisonSpec override
const overrideJourney: OperatingProcessJourney = {
  ...minimalJourney,
  id: 'test-override-01',
  comparisonSpec: {
    typicalProcess: {
      duration: '10 Hours',
      humanTouchpoints: 5,
      description: 'Explicit typical override description',
      stepsSummary: ['Step A'],
      painPoints: ['Pain A'],
    },
    agenticProcess: {
      duration: '1 Minute',
      humanTouchpoints: 0,
      description: 'Explicit agentic override description',
      stepsSummary: ['Step B'],
      innovations: ['Inno B'],
    },
  },
};

const overrideComp = getTypicalVsAgenticComparison(overrideJourney);
assert(
  overrideComp.typicalProcess.description === 'Explicit typical override description' &&
    overrideComp.agenticProcess.description === 'Explicit agentic override description',
  'ComparisonSpec Override Preservation: Preserves explicit comparisonSpec when defined on journey object'
);

// Case C: Hash Determinism check
const hashComp1 = getTypicalVsAgenticComparison({ id: 'j-deterministic-100', title: 'Determinism Test' });
const hashComp2 = getTypicalVsAgenticComparison({ id: 'j-deterministic-100', title: 'Determinism Test' });
assert(
  hashComp1.typicalProcess.duration === hashComp2.typicalProcess.duration &&
    hashComp1.typicalProcess.humanTouchpoints === hashComp2.typicalProcess.humanTouchpoints &&
    hashComp1.agenticProcess.duration === hashComp2.agenticProcess.duration,
  'Hash Determinism Assertion: Repeated calls with identical journey ID yield identical metrics'
);

console.log('\n===============================================================');
console.log(`📊 Challenger Empirical Test Summary`);
console.log(`Total Assertions: ${totalChecks}`);
console.log(`Passed: ${totalPassed}`);
console.log(`Failed: ${totalFailed}`);
console.log('===============================================================\n');

if (totalFailed > 0) {
  console.error(`💥 TEST SUITE FAILED with ${totalFailed} errors.`);
  process.exit(1);
} else {
  console.log('🎉 ALL EMPIRICAL ASSERTIONS PASSED SUCCESSFULLY!');
  process.exit(0);
}
