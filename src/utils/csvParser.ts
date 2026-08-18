/**
 * RFC 4180 compliant CSV parser written in pure TypeScript.
 * Parses raw CSV content into headers array and 2D matrix of row fields.
 */
export interface ParsedCsvTable {
  headers: string[];
  rows: string[][];
}

export function parseCsv(rawCsv: string): ParsedCsvTable {
  if (!rawCsv || typeof rawCsv !== 'string' || !rawCsv.trim()) {
    return { headers: [], rows: [] };
  }

  const records: string[][] = [];
  let currentRecord: string[] = [];
  let currentField = '';
  let inQuotes = false;
  let i = 0;

  while (i < rawCsv.length) {
    const char = rawCsv[i];
    const nextChar = rawCsv[i + 1];

    if (inQuotes) {
      if (char === '"') {
        if (nextChar === '"') {
          // Escaped double quote ("")
          currentField += '"';
          i += 2;
        } else {
          // Closing quote
          inQuotes = false;
          i++;
        }
      } else {
        currentField += char;
        i++;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
        i++;
      } else if (char === ',') {
        currentRecord.push(currentField);
        currentField = '';
        i++;
      } else if (char === '\r' && nextChar === '\n') {
        currentRecord.push(currentField);
        records.push(currentRecord);
        currentRecord = [];
        currentField = '';
        i += 2;
      } else if (char === '\n' || char === '\r') {
        currentRecord.push(currentField);
        records.push(currentRecord);
        currentRecord = [];
        currentField = '';
        i++;
      } else {
        currentField += char;
        i++;
      }
    }
  }

  // Push last field & record if remaining
  if (currentField !== '' || currentRecord.length > 0) {
    currentRecord.push(currentField);
    records.push(currentRecord);
  }

  // Clean empty trailing lines
  const cleanRecords = records.filter(
    (row) => row.length > 1 || (row.length === 1 && row[0].trim() !== '')
  );

  if (cleanRecords.length === 0) {
    return { headers: [], rows: [] };
  }

  const headers = cleanRecords[0].map((h) => h.trim());
  const rows = cleanRecords.slice(1).map((row) => row.map((cell) => cell.trim()));

  return { headers, rows };
}
