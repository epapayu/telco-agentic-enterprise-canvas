import { TELCO_DIRECTORATES, getJourneyCsvDataset } from '../src/data/telcoData.ts';
import type { JourneyCsvDataset, CsvTable } from '../src/data/types.ts';


/**
 * RFC 4180 Compliant CSV Parser
 * Parses a raw CSV string into an array of string arrays.
 * Handles quoted fields, escaped quotes (""), commas within quotes, and line breaks.
 */
function parseRfc4180Csv(rawCsv: string): { rows: string[][]; parseErrors: string[] } {
  const parseErrors: string[] = [];
  const result: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;
  let i = 0;

  while (i < rawCsv.length) {
    const char = rawCsv[i];
    const nextChar = rawCsv[i + 1];

    if (inQuotes) {
      if (char === '"') {
        if (nextChar === '"') {
          // Escaped quote
          currentField += '"';
          i += 2;
          continue;
        } else {
          // Closing quote
          inQuotes = false;
          i++;
          continue;
        }
      } else {
        currentField += char;
        i++;
        continue;
      }
    } else {
      if (char === '"') {
        if (currentField.length > 0) {
          parseErrors.push(`Unexpected quote at char ${i} inside unquoted field.`);
        }
        inQuotes = true;
        i++;
        continue;
      } else if (char === ',') {
        currentRow.push(currentField);
        currentField = '';
        i++;
        continue;
      } else if (char === '\r') {
        if (nextChar === '\n') {
          i++;
        }
        currentRow.push(currentField);
        result.push(currentRow);
        currentRow = [];
        currentField = '';
        i++;
        continue;
      } else if (char === '\n') {
        currentRow.push(currentField);
        result.push(currentRow);
        currentRow = [];
        currentField = '';
        i++;
        continue;
      } else {
        currentField += char;
        i++;
        continue;
      }
    }
  }

  if (inQuotes) {
    parseErrors.push('Unclosed quote at end of CSV file.');
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    result.push(currentRow);
  }

  return { rows: result, parseErrors };
}

interface TestFailure {
  journeyId: string;
  journeyTitle: string;
  tableName: string;
  category: string;
  detail: string;
}

const failures: TestFailure[] = [];
let totalJourneysChecked = 0;
let totalTablesChecked = 0;
let totalCellsChecked = 0;

const rowCounts: number[] = [];
const colCounts: number[] = [];

console.log('================================================================');
console.log('🧪 CHALLENGER 1 (M1): CSV FORMAT & SCHEMA EMPIRICAL STRESS SUITE');
console.log('================================================================\n');

// Phase 1: Iterating over all 15 directorates and 150 process journeys
console.log('--- Phase 1: Comprehensive Dataset & Schema Verification ---');

const journeyIds = new Set<string>();

for (const directorate of TELCO_DIRECTORATES) {
  console.log(`📁 Directorate: ${directorate.title} (${directorate.id}) - ${directorate.journeys.length} journeys`);

  for (const journey of directorate.journeys) {
    totalJourneysChecked++;

    if (journeyIds.has(journey.id)) {
      failures.push({
        journeyId: journey.id,
        journeyTitle: journey.title,
        tableName: 'N/A',
        category: 'Duplicate Journey ID',
        detail: `Duplicate journey ID '${journey.id}' found across directorates.`,
      });
    }
    journeyIds.add(journey.id);

    const dataset: JourneyCsvDataset = journey.csvDataset || getJourneyCsvDataset(journey.id);

    if (!dataset) {
      failures.push({
        journeyId: journey.id,
        journeyTitle: journey.title,
        tableName: 'N/A',
        category: 'Missing Dataset',
        detail: 'csvDataset is missing or undefined for journey.',
      });
      continue;
    }

    if (!dataset.sourceSystem || dataset.sourceSystem.trim() === '') {
      failures.push({
        journeyId: journey.id,
        journeyTitle: journey.title,
        tableName: 'N/A',
        category: 'Missing Source System',
        detail: 'sourceSystem metadata field is empty or missing.',
      });
    }

    if (!dataset.tables || dataset.tables.length === 0) {
      failures.push({
        journeyId: journey.id,
        journeyTitle: journey.title,
        tableName: 'N/A',
        category: 'Missing Tables',
        detail: 'Journey dataset contains 0 tables.',
      });
      continue;
    }

    for (const table of dataset.tables as CsvTable[]) {
      totalTablesChecked++;
      const tableName = table.tableName || table.filename || 'unnamed_table';

      // -----------------------------------------------------------------
      // Check 1: RFC 4180 Syntax Validity & Parsing
      // -----------------------------------------------------------------
      if (!table.rawCsv || table.rawCsv.trim() === '') {
        failures.push({
          journeyId: journey.id,
          journeyTitle: journey.title,
          tableName,
          category: 'RFC 4180 Syntax',
          detail: 'rawCsv string is empty or missing.',
        });
        continue;
      }

      const { rows: parsedRows, parseErrors } = parseRfc4180Csv(table.rawCsv);

      if (parseErrors.length > 0) {
        for (const err of parseErrors) {
          failures.push({
            journeyId: journey.id,
            journeyTitle: journey.title,
            tableName,
            category: 'RFC 4180 Syntax',
            detail: `Parser error: ${err}`,
          });
        }
      }

      if (parsedRows.length === 0) {
        failures.push({
          journeyId: journey.id,
          journeyTitle: journey.title,
          tableName,
          category: 'RFC 4180 Syntax',
          detail: 'Parsed CSV has 0 rows (missing header line).',
        });
        continue;
      }

      const headerLine = parsedRows[0];
      const dataRows = parsedRows.slice(1);

      // Check header match
      if (headerLine.length !== table.headers.length) {
        failures.push({
          journeyId: journey.id,
          journeyTitle: journey.title,
          tableName,
          category: 'RFC 4180 Syntax',
          detail: `Parsed header length (${headerLine.length}) does not match table.headers length (${table.headers.length}).`,
        });
      } else {
        for (let hIdx = 0; hIdx < headerLine.length; hIdx++) {
          if (headerLine[hIdx] !== table.headers[hIdx]) {
            failures.push({
              journeyId: journey.id,
              journeyTitle: journey.title,
              tableName,
              category: 'RFC 4180 Header Discrepancy',
              detail: `Parsed header '${headerLine[hIdx]}' does not match table.headers '${table.headers[hIdx]}'.`,
            });
          }
        }
      }

      // Check row column counts uniformity and exact cell value parity
      if (dataRows.length !== table.rows.length) {
        failures.push({
          journeyId: journey.id,
          journeyTitle: journey.title,
          tableName,
          category: 'RFC 4180 Row Discrepancy',
          detail: `Parsed data row count (${dataRows.length}) does not match table.rows count (${table.rows.length}).`,
        });
      }

      const minRowLen = Math.min(dataRows.length, table.rows.length);
      for (let rIdx = 0; rIdx < minRowLen; rIdx++) {
        const parsedRow = dataRows[rIdx];
        const memRow = table.rows[rIdx];

        if (parsedRow.length !== headerLine.length) {
          failures.push({
            journeyId: journey.id,
            journeyTitle: journey.title,
            tableName,
            category: 'RFC 4180 Syntax',
            detail: `Row ${rIdx + 1} column count (${parsedRow.length}) does not match header column count (${headerLine.length}).`,
          });
        }

        const minColLen = Math.min(parsedRow.length, memRow.length);
        for (let cIdx = 0; cIdx < minColLen; cIdx++) {
          if (parsedRow[cIdx] !== memRow[cIdx]) {
            failures.push({
              journeyId: journey.id,
              journeyTitle: journey.title,
              tableName,
              category: 'Cell Parity Mismatch',
              detail: `Row ${rIdx + 1}, Col ${cIdx + 1} parsed raw value '${parsedRow[cIdx]}' does not match in-memory value '${memRow[cIdx]}'.`,
            });
          }
        }
      }

      // -----------------------------------------------------------------
      // Check 2: Missing cells, undefined, NaN, placeholder strings
      // -----------------------------------------------------------------
      for (let hIdx = 0; hIdx < table.headers.length; hIdx++) {
        const header = table.headers[hIdx];
        totalCellsChecked++;
        if (header === undefined || header === null || header === '') {
          failures.push({
            journeyId: journey.id,
            journeyTitle: journey.title,
            tableName,
            category: 'Missing/Invalid Header',
            detail: `Header at index ${hIdx} is empty, null, or undefined.`,
          });
        }
      }

      const placeholders = ['TODO', 'FIXME', 'TBD', 'PLACEHOLDER', '[INSERT', '<INSERT', 'N/A', 'UNDEFINED', 'NAN', 'NULL'];

      for (let rIdx = 0; rIdx < table.rows.length; rIdx++) {
        const row = table.rows[rIdx];
        for (let cIdx = 0; cIdx < row.length; cIdx++) {
          totalCellsChecked++;
          const val = row[cIdx];

          if (val === undefined || val === null) {
            failures.push({
              journeyId: journey.id,
              journeyTitle: journey.title,
              tableName,
              category: 'Missing Cell / Undefined',
              detail: `Row ${rIdx + 1}, Col ${cIdx + 1} (${table.headers[cIdx] || cIdx}) is literal undefined/null.`,
            });
            continue;
          }

          const trimmed = String(val).trim();
          if (trimmed === '') {
            failures.push({
              journeyId: journey.id,
              journeyTitle: journey.title,
              tableName,
              category: 'Empty Cell',
              detail: `Row ${rIdx + 1}, Col ${cIdx + 1} (${table.headers[cIdx] || cIdx}) is empty or whitespace only.`,
            });
          }

          const upperVal = trimmed.toUpperCase();
          if (upperVal === 'UNDEFINED' || upperVal === 'NAN' || upperVal === 'NULL') {
            failures.push({
              journeyId: journey.id,
              journeyTitle: journey.title,
              tableName,
              category: 'Invalid Literal Value',
              detail: `Row ${rIdx + 1}, Col ${cIdx + 1} (${table.headers[cIdx] || cIdx}) contains invalid literal string "${val}".`,
            });
          }

          for (const ph of placeholders) {
            if (upperVal.includes(ph)) {
              failures.push({
                journeyId: journey.id,
                journeyTitle: journey.title,
                tableName,
                category: 'Placeholder String',
                detail: `Row ${rIdx + 1}, Col ${cIdx + 1} (${table.headers[cIdx] || cIdx}) contains placeholder pattern "${ph}" in value "${val}".`,
              });
            }
          }
        }
      }

      // -----------------------------------------------------------------
      // Check 3: Row & Column Count Distribution Bounds
      // -----------------------------------------------------------------
      const rowCount = table.rows.length;
      const colCount = table.headers.length;

      rowCounts.push(rowCount);
      colCounts.push(colCount);

      if (rowCount < 40 || rowCount > 60) {
        failures.push({
          journeyId: journey.id,
          journeyTitle: journey.title,
          tableName,
          category: 'Row Count Out of Bounds',
          detail: `Table '${tableName}' has ${rowCount} rows (Required: min 40, max 60).`,
        });
      }

      if (colCount < 8 || colCount > 12) {
        failures.push({
          journeyId: journey.id,
          journeyTitle: journey.title,
          tableName,
          category: 'Column Count Out of Bounds',
          detail: `Table '${tableName}' has ${colCount} columns (Required: min 8, max 12).`,
        });
      }
    }
  }
}

// -----------------------------------------------------------------------------
// Distribution Summary Computation
// -----------------------------------------------------------------------------
const sumRows = rowCounts.reduce((a, b) => a + b, 0);
const avgRows = rowCounts.length > 0 ? (sumRows / rowCounts.length).toFixed(2) : '0';
const minRows = rowCounts.length > 0 ? Math.min(...rowCounts) : 0;
const maxRows = rowCounts.length > 0 ? Math.max(...rowCounts) : 0;

const sumCols = colCounts.reduce((a, b) => a + b, 0);
const avgCols = colCounts.length > 0 ? (sumCols / colCounts.length).toFixed(2) : '0';
const minCols = colCounts.length > 0 ? Math.min(...colCounts) : 0;
const maxCols = colCounts.length > 0 ? Math.max(...colCounts) : 0;

console.log('\n================================================================');
console.log('📊 EMPIRICAL METRICS & STATISTICAL DISTRIBUTION SUMMARY');
console.log('================================================================');
console.log(`Total Directorates Audited : ${TELCO_DIRECTORATES.length}`);
console.log(`Total Journeys Audited     : ${totalJourneysChecked}`);
console.log(`Unique Journey IDs         : ${journeyIds.size}`);
console.log(`Total CSV Tables Generated : ${totalTablesChecked}`);
console.log(`Total Cells Audited        : ${totalCellsChecked}`);
console.log('----------------------------------------------------------------');
console.log(`Row Count Distribution     : Min = ${minRows}, Max = ${maxRows}, Avg = ${avgRows} (Target: min 40, max 60, avg ~50)`);
console.log(`Col Count Distribution     : Min = ${minCols}, Max = ${maxCols}, Avg = ${avgCols} (Target: min 8, max 12, avg ~10)`);
console.log('================================================================\n');

// Verify distribution averages
if (parseFloat(avgRows) < 45 || parseFloat(avgRows) > 55) {
  failures.push({
    journeyId: 'ALL',
    journeyTitle: 'Global Summary',
    tableName: 'GLOBAL',
    category: 'Row Average Out of Bounds',
    detail: `Global average row count is ${avgRows} (Target ~50, expected between 45 and 55).`,
  });
}

if (parseFloat(avgCols) < 8.5 || parseFloat(avgCols) > 11.5) {
  failures.push({
    journeyId: 'ALL',
    journeyTitle: 'Global Summary',
    tableName: 'GLOBAL',
    category: 'Column Average Out of Bounds',
    detail: `Global average column count is ${avgCols} (Target ~10, expected between 8.5 and 11.5).`,
  });
}

// Print Results
if (failures.length === 0) {
  console.log('✅ ALL STRESS TESTS PASSED PERFECTLY!');
  console.log('   - 100% RFC 4180 syntax compliance across all 150 process journeys.');
  console.log('   - 100% cell value parity between raw CSV and in-memory table rows.');
  console.log('   - Zero missing cells, zero undefined/NaN, zero placeholder strings.');
  console.log(`   - Row counts fully compliant: Min=${minRows}, Max=${maxRows}, Avg=${avgRows}.`);
  console.log(`   - Column counts fully compliant: Min=${minCols}, Max=${maxCols}, Avg=${avgCols}.`);
  process.exit(0);
} else {
  console.log(`❌ STRESS TESTS FAILED! Total Failures: ${failures.length}`);
  for (let fIdx = 0; fIdx < failures.length; fIdx++) {
    const f = failures[fIdx];
    console.log(`   ${fIdx + 1}. [${f.category}] Journey ${f.journeyId} ("${f.journeyTitle}") - Table ${f.tableName}: ${f.detail}`);
  }
  process.exit(1);
}
