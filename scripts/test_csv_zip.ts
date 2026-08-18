import { parseCsv } from '../src/utils/csvParser.ts';
import { createZipArchive } from '../src/utils/zipUtils.ts';

console.log('====================================================');
console.log('🧪 M2 CSV PARSER & ZIP UTILS UNIT TESTS');
console.log('====================================================\n');

let testsPassed = 0;
let testsFailed = 0;

function assert(condition: boolean, testName: string, failureMessage: string) {
  if (condition) {
    testsPassed++;
    console.log(`✅ PASS: ${testName}`);
  } else {
    testsFailed++;
    console.log(`❌ FAIL: ${testName} - ${failureMessage}`);
  }
}

// -------------------------------------------------------------------
// CSV PARSER TESTS
// -------------------------------------------------------------------

// 1. Basic CSV Parsing
const raw1 = `ID,Name,Role\n101,Alice,Engineer\n102,Bob,Manager`;
const parsed1 = parseCsv(raw1);
assert(
  parsed1.headers.length === 3 && parsed1.headers[0] === 'ID' && parsed1.headers[1] === 'Name',
  'CSV Parser: Basic Headers',
  `Headers parsed: ${JSON.stringify(parsed1.headers)}`
);
assert(
  parsed1.rows.length === 2 && parsed1.rows[0][1] === 'Alice',
  'CSV Parser: Basic Rows',
  `Rows parsed: ${JSON.stringify(parsed1.rows)}`
);

// 2. Quoted Fields & Escaped Quotes
const raw2 = `ID,Title,Description\n1,"Senior, Principal ""Lead"" Architect",Active\n2,"Simple",Inactive`;
const parsed2 = parseCsv(raw2);
assert(
  parsed2.rows[0][1] === 'Senior, Principal "Lead" Architect',
  'CSV Parser: Quoted fields and escaped quotes',
  `Parsed field value: "${parsed2.rows[0][1]}"`
);

// 3. Empty & CRLF Handling
const raw3 = "ColA,ColB\r\nValA,ValB\r\n";
const parsed3 = parseCsv(raw3);
assert(
  parsed3.rows.length === 1 && parsed3.rows[0][0] === 'ValA',
  'CSV Parser: CRLF line endings',
  `Rows length: ${parsed3.rows.length}`
);

// -------------------------------------------------------------------
// ZIP ARCHIVE UTILS TESTS
// -------------------------------------------------------------------

async function testZip() {
  const files = [
    { filename: 'table_1.csv', content: 'id,val\n1,100' },
    { filename: 'table_2.csv', content: 'id,val\n2,200' },
  ];

  const blob = createZipArchive(files);
  assert(
    blob.type === 'application/zip',
    'Zip Utils: Blob MIME type is application/zip',
    `Blob type: ${blob.type}`
  );
  assert(
    blob.size > 100,
    'Zip Utils: Blob size > 100 bytes',
    `Blob size: ${blob.size}`
  );

  const arrayBuffer = await blob.arrayBuffer();
  const view = new DataView(arrayBuffer);

  // Check Local File Header Signature (PK\x03\x04 = 0x04034b50)
  const localSig = view.getUint32(0, true);
  assert(
    localSig === 0x04034b50,
    'Zip Utils: Valid PKZIP Local Header Signature',
    `Local Header Sig: 0x${localSig.toString(16)}`
  );

  console.log('\n====================================================');
  console.log(`📊 UNIT TEST SUMMARY: ${testsPassed}/${testsPassed + testsFailed} Passed (${testsFailed} Failed)`);
  console.log('====================================================\n');
}

testZip();
