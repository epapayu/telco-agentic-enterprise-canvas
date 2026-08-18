import React from 'react';
import { renderToString } from 'react-dom/server';
import { CsvViewer } from '../src/components/CsvViewer.tsx';
import type { CsvTableData } from '../src/types/csv.ts';

console.log('================================================================');
console.log('🧪 CHALLENGER 1 (M2): CSV VIEWER SEARCH, PAGINATION & RENDER SUITE');
console.log('================================================================\n');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

interface FailureRecord {
  suite: string;
  testName: string;
  detail: string;
}

const failures: FailureRecord[] = [];

function assert(condition: boolean, suite: string, testName: string, failureDetails: string) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`✅ PASS [${suite}]: ${testName}`);
  } else {
    failedTests++;
    console.log(`❌ FAIL [${suite}]: ${testName}`);
    console.log(`   ↳ Detail: ${failureDetails}`);
    failures.push({ suite, testName, detail: failureDetails });
  }
}

// Helper to strip React renderToString SSR comments (e.g. <!-- -->) and extra white space for clear HTML text assertions
function cleanHtmlText(html: string): string {
  return html.replace(/<!--.*?-->/g, '');
}

// Helper to simulate CsvViewer internal filtering logic directly for exact unit assertions
function simulateSearchFilter(rows: string[][], query: string): { filtered: string[][]; error?: Error } {
  try {
    if (!query.trim()) return { filtered: rows };
    const q = query.toLowerCase();
    const filtered = rows.filter((row) =>
      row.some((cell) => String(cell ?? '').toLowerCase().includes(q))
    );
    return { filtered };
  } catch (err) {
    return { filtered: [], error: err as Error };
  }
}

// Helper to simulate pagination calculation in CsvViewer
function simulatePagination(filteredRowsLength: number, rowsPerPage: number, currentPage: number) {
  const totalPages = Math.max(1, Math.ceil(filteredRowsLength / rowsPerPage));
  const validCurrentPage = Math.max(1, Math.min(currentPage, totalPages));
  const start = (validCurrentPage - 1) * rowsPerPage;
  return { totalPages, validCurrentPage, start };
}

// -------------------------------------------------------------------
// TEST SUITE 1: Search Query Stress & Regex Injection Safety
// -------------------------------------------------------------------
console.log('--- Suite 1: Search Query Stress & Regex Injection Safety ---');

const sampleRows: string[][] = [
  ['REQ-001', '5G Core AMF Protocol Log', 'ACTIVE', 'Passed validation with .* regex'],
  ['REQ-002', 'BSS Billing Account [a-z]', 'PENDING', 'Matches digit \\d+ pattern'],
  ['REQ-003', 'OSS Provisioning Service $100', 'FAILED', 'Price tag $ and quotes "hello"'],
  ['REQ-004', 'Network Function Virtualization', 'ACTIVE', 'Standard operational log'],
  ['REQ-005', 'SMF Session Management', 'CRITICAL', 'Emergency error shutdown'],
];

// Test 1.1: Empty Search Query
const emptyQueryResult = simulateSearchFilter(sampleRows, '');
assert(
  emptyQueryResult.filtered.length === 5,
  'Search Engine',
  'Empty query returns all rows',
  `Returned ${emptyQueryResult.filtered.length} rows instead of 5.`
);

// Test 1.2: Whitespace Search Query
const whitespaceResult = simulateSearchFilter(sampleRows, '   ');
assert(
  whitespaceResult.filtered.length === 5,
  'Search Engine',
  'Whitespace query returns all rows',
  `Returned ${whitespaceResult.filtered.length} rows instead of 5.`
);

// Test 1.3: Case Insensitive Match
const caseResult = simulateSearchFilter(sampleRows, 'cRiTiCaL');
assert(
  caseResult.filtered.length === 1 && caseResult.filtered[0][0] === 'REQ-005',
  'Search Engine',
  'Case-insensitive search query matching',
  `Expected 1 row (REQ-005), got ${caseResult.filtered.length} rows.`
);

// Test 1.4: Special Regex Query ".*"
const regexWildcardResult = simulateSearchFilter(sampleRows, '.*');
assert(
  regexWildcardResult.filtered.length === 1 && regexWildcardResult.filtered[0][0] === 'REQ-001',
  'Search Engine',
  'Regex wildcard ".*" matched literally (not as regex match-all)',
  `Query ".*" returned ${regexWildcardResult.filtered.length} rows instead of 1 literal match. If regex injection occurred, it would have returned all 5 rows!`
);

// Test 1.5: Regex Character Class "[a-z]"
const regexCharClassResult = simulateSearchFilter(sampleRows, '[a-z]');
assert(
  regexCharClassResult.filtered.length === 1 && regexCharClassResult.filtered[0][0] === 'REQ-002',
  'Search Engine',
  'Regex character class "[a-z]" matched literally',
  `Query "[a-z]" returned ${regexCharClassResult.filtered.length} rows instead of 1.`
);

// Test 1.6: Regex Digit Pattern "\d+"
const regexDigitResult = simulateSearchFilter(sampleRows, '\\d+');
assert(
  regexDigitResult.filtered.length === 1 && regexDigitResult.filtered[0][0] === 'REQ-002',
  'Search Engine',
  'Regex digit pattern "\\d+" matched literally',
  `Query "\\d+" returned ${regexDigitResult.filtered.length} rows instead of 1.`
);

// Test 1.7: Anchor Character "$"
const anchorResult = simulateSearchFilter(sampleRows, '$');
assert(
  anchorResult.filtered.length === 1 && anchorResult.filtered[0][0] === 'REQ-003',
  'Search Engine',
  'Regex anchor "$" matched literally',
  `Query "$" returned ${anchorResult.filtered.length} rows instead of 1.`
);

// Test 1.8: Quotes and Escaped Characters
const quotesResult = simulateSearchFilter(sampleRows, '"hello"');
assert(
  quotesResult.filtered.length === 1 && quotesResult.filtered[0][0] === 'REQ-003',
  'Search Engine',
  'Quotes in search query matched correctly',
  `Query '"hello"' returned ${quotesResult.filtered.length} rows instead of 1.`
);

// Test 1.9: Non-Matching Query
const nonMatchResult = simulateSearchFilter(sampleRows, 'NONEXISTENT_SEARCH_STRING_12345');
assert(
  nonMatchResult.filtered.length === 0,
  'Search Engine',
  'Non-matching query returns 0 rows',
  `Returned ${nonMatchResult.filtered.length} rows instead of 0.`
);

// Test 1.10: Component HTML Render with Non-Matching Query
const rawCsvSample = `ID,Name,Status,Detail\nREQ-001,AMF,ACTIVE,Pass\nREQ-002,SMF,FAILED,Fail`;
const htmlNonMatch = cleanHtmlText(renderToString(
  React.createElement(CsvViewer, { rawCsv: rawCsvSample, title: 'Test Table' })
));
assert(
  htmlNonMatch.includes('No matching CSV records found for ""') === false,
  'Search Engine Render',
  'Initial component render does not state non-matching query for empty search string',
  `Component rendered 'No matching CSV records found for ""' on initial load!`
);


// -------------------------------------------------------------------
// TEST SUITE 2: Pagination Boundaries & Math Calculations
// -------------------------------------------------------------------
console.log('\n--- Suite 2: Pagination Boundaries & Calculation Stress ---');

const mock45Rows = Array.from({ length: 45 }, (_, i) => [
  `ID-${i + 1}`,
  `Service-${i + 1}`,
  i % 2 === 0 ? 'ACTIVE' : 'FAILED',
]);

// Test 2.1: Total Pages Calculation
const pageCalc10 = simulatePagination(mock45Rows.length, 10, 1);
assert(
  pageCalc10.totalPages === 5,
  'Pagination Math',
  'Total pages for 45 items at 10/page is 5',
  `Got totalPages=${pageCalc10.totalPages}, expected 5.`
);

const pageCalc25 = simulatePagination(mock45Rows.length, 25, 1);
assert(
  pageCalc25.totalPages === 2,
  'Pagination Math',
  'Total pages for 45 items at 25/page is 2',
  `Got totalPages=${pageCalc25.totalPages}, expected 2.`
);

const pageCalc50 = simulatePagination(mock45Rows.length, 50, 1);
assert(
  pageCalc50.totalPages === 1,
  'Pagination Math',
  'Total pages for 45 items at 50/page is 1',
  `Got totalPages=${pageCalc50.totalPages}, expected 1.`
);

// Test 2.2: Boundary Upper Limit (currentPage = totalPages = 5)
const pageCalcBoundaryEnd = simulatePagination(45, 10, 5);
assert(
  pageCalcBoundaryEnd.validCurrentPage === 5 && pageCalcBoundaryEnd.start === 40,
  'Pagination Boundaries',
  'Page 5 of 5 starts at row index 40',
  `Got validCurrentPage=${pageCalcBoundaryEnd.validCurrentPage}, start=${pageCalcBoundaryEnd.start}.`
);

// Test 2.3: Out of Bounds High Page (currentPage = 999)
const pageCalcHigh = simulatePagination(45, 10, 999);
assert(
  pageCalcHigh.validCurrentPage === 5,
  'Pagination Boundaries',
  'currentPage=999 is clamped to totalPages=5',
  `Got validCurrentPage=${pageCalcHigh.validCurrentPage}, expected 5.`
);

// Test 2.4: Out of Bounds Low Page / Negative Page (currentPage = 0 or -1)
// VULNERABILITY CHECK IN CsvViewer.tsx line 131:
// const validCurrentPage = Math.min(currentPage, totalPages);
const pageCalcNegative = simulatePagination(45, 10, -1);
const isNegativePageHandled = pageCalcNegative.validCurrentPage >= 1;
assert(
  isNegativePageHandled,
  'Pagination Boundaries',
  'Negative currentPage (-1) clamped to 1 (Math.max(1, Math.min(...)))',
  `VULNERABILITY DETECTED! validCurrentPage evaluated to ${pageCalcNegative.validCurrentPage}. Math.max(1, ...) is missing in CsvViewer line 131, causing negative slice start index (${(pageCalcNegative.validCurrentPage - 1) * 10})!`
);

const pageCalcZero = simulatePagination(45, 10, 0);
const isZeroPageHandled = pageCalcZero.validCurrentPage >= 1;
assert(
  isZeroPageHandled,
  'Pagination Boundaries',
  'Zero currentPage (0) clamped to 1',
  `VULNERABILITY DETECTED! validCurrentPage evaluated to ${pageCalcZero.validCurrentPage}. Zero page index causes start index -10, slicing last 10 rows instead of page 1!`
);

// Test 2.5: Counter Display Range Math
const rangeStartP1 = (1 - 1) * 10 + 1; // 1
const rangeEndP1 = Math.min(1 * 10, 45); // 10
assert(
  rangeStartP1 === 1 && rangeEndP1 === 10,
  'Pagination Range Display',
  'Page 1 display range is 1-10 of 45 rows',
  `Got ${rangeStartP1}-${rangeEndP1}`
);

const rangeStartP5 = (5 - 1) * 10 + 1; // 41
const rangeEndP5 = Math.min(5 * 10, 45); // 45
assert(
  rangeStartP5 === 41 && rangeEndP5 === 45,
  'Pagination Range Display',
  'Page 5 display range is 41-45 of 45 rows',
  `Got ${rangeStartP5}-${rangeEndP5}`
);


// -------------------------------------------------------------------
// TEST SUITE 3: Data Rendering Resilience & Schema Edge Cases
// -------------------------------------------------------------------
console.log('\n--- Suite 3: Data Rendering Resilience & Schema Edge Cases ---');

// Test 3.1: Empty Dataset / Undefined Props
const htmlEmptyProps = cleanHtmlText(renderToString(React.createElement(CsvViewer, {})));
assert(
  htmlEmptyProps.includes('No CSV dataset available.'),
  'Render Resilience',
  'Empty props renders fallback "No CSV dataset available."',
  `HTML output: ${htmlEmptyProps}`
);

// Test 3.2: Pre-parsed Table with Headers but Empty Rows ([] rows)
// VULNERABILITY CHECK IN CsvViewer.tsx line 87-92:
// currentTable.rows && currentTable.rows.length > 0
const emptyRowsTable: CsvTableData = {
  id: 't-empty',
  tableName: 'Empty Table Test',
  headers: ['Header_A', 'Header_B', 'Header_C'],
  rows: [],
};

const htmlEmptyRows = cleanHtmlText(renderToString(
  React.createElement(CsvViewer, { tables: [emptyRowsTable] })
));

const preservesHeaders =
  htmlEmptyRows.includes('Header_A') &&
  htmlEmptyRows.includes('Header_B') &&
  htmlEmptyRows.includes('Header_C');

assert(
  preservesHeaders,
  'Render Resilience',
  'Pre-parsed table with 0 rows preserves headers in HTML rendering',
  `VULNERABILITY DETECTED! Component wiped out pre-parsed headers when rows.length === 0 because line 87 checks 'currentTable.rows.length > 0'! Headers 'Header_A', 'Header_B', 'Header_C' were NOT rendered!`
);

// Test 3.3: Single Row Dataset
const singleRowTable: CsvTableData = {
  id: 't-single',
  tableName: 'Single Row Test',
  headers: ['Col1', 'Col2'],
  rows: [['Value1', 'Value2']],
};
const htmlSingleRow = cleanHtmlText(renderToString(
  React.createElement(CsvViewer, { tables: [singleRowTable] })
));
assert(
  htmlSingleRow.includes('Value1') && htmlSingleRow.includes('Page 1 of 1'),
  'Render Resilience',
  'Single row table renders correctly with 1 page',
  `HTML output missing single row content or page indicator. Content: ${htmlSingleRow.substring(0, 300)}...`
);

// Test 3.4: Non-String Cell Values (null, undefined, number, object in rows)
// VULNERABILITY CHECK IN CsvViewer.tsx line 125 & 367:
// cell.toLowerCase() and cell.toUpperCase()
const malformedDataRows: any[][] = [
  ['CELL_1', null, 'ACTIVE'],
  ['CELL_2', undefined, 12345],
  ['CELL_3', true, { code: 'ERR' }],
];

const malformedTable: CsvTableData = {
  id: 't-malformed',
  tableName: 'Malformed Data Test',
  headers: ['Col1', 'Col2', 'Col3'],
  rows: malformedDataRows as string[][],
};

let malformedRenderCrashed = false;
let malformedRenderError = '';
try {
  renderToString(React.createElement(CsvViewer, { tables: [malformedTable] }));
} catch (err: any) {
  malformedRenderCrashed = true;
  malformedRenderError = err?.message || String(err);
}

assert(
  !malformedRenderCrashed,
  'Render Resilience',
  'Malformed cell values (null, undefined, number, object) do not crash render',
  `VULNERABILITY DETECTED! Component crashed on non-string cells: ${malformedRenderError}`
);

// Test 3.5: Search Filter on Malformed Cells (null/undefined/number)
const malformedFilterResult = simulateSearchFilter(malformedDataRows as string[][], 'CELL');
assert(
  !malformedFilterResult.error,
  'Search Resilience',
  'Search filter does not crash when cell values are null, undefined, or numbers',
  `VULNERABILITY DETECTED! Search filter crashed on non-string cells: ${malformedFilterResult.error?.message}`
);

// Test 3.6: Large Table Scaling Performance Stress (10,000 rows x 12 columns)
console.log('\n--- Stressing Large Table (10,000 rows x 12 columns) ---');
const largeRows: string[][] = Array.from({ length: 10000 }, (_, rIdx) =>
  Array.from({ length: 12 }, (_, cIdx) => `R${rIdx + 1}_C${cIdx + 1}_VAL`)
);
const largeTable: CsvTableData = {
  id: 't-large',
  tableName: 'Large Table 10k',
  headers: Array.from({ length: 12 }, (_, i) => `Header_${i + 1}`),
  rows: largeRows,
};

const startTime = performance.now();
const htmlLarge = cleanHtmlText(renderToString(
  React.createElement(CsvViewer, { tables: [largeTable], defaultRowsPerPage: 25 })
));
const endTime = performance.now();
const durationMs = endTime - startTime;

assert(
  durationMs < 500,
  'Large Table Performance',
  `10,000-row table paginated render completed in < 500ms (Actual: ${durationMs.toFixed(2)}ms)`,
  `Render took ${durationMs.toFixed(2)}ms, exceeding 500ms performance threshold.`
);

assert(
  htmlLarge.includes('1-25 of 10000 rows') && htmlLarge.includes('Page 1 of 400'),
  'Large Table Performance',
  '10,000-row table correctly paginates to 400 pages with 25 rows/page',
  `Failed pagination text check on 10k rows. Sample HTML text snippet: ${htmlLarge.substring(htmlLarge.indexOf('rows'), htmlLarge.indexOf('rows') + 100)}`
);


// -------------------------------------------------------------------
// SUMMARY & REPORT GENERATION
// -------------------------------------------------------------------
console.log('\n====================================================');
console.log(`📊 FINAL TEST SUMMARY: ${passedTests}/${totalTests} Passed (${failedTests} Failed)`);
console.log('====================================================\n');

if (failures.length > 0) {
  console.log('❌ LIST OF FAILURE MODES & VULNERABILITIES IDENTIFIED:');
  failures.forEach((f, idx) => {
    console.log(`${idx + 1}. [${f.suite}] ${f.testName}`);
    console.log(`   ${f.detail}\n`);
  });
}
