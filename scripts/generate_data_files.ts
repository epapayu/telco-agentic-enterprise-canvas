import fs from 'fs';
import path from 'path';
import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';

const baseDataDir = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(baseDataDir)) {
  fs.mkdirSync(baseDataDir, { recursive: true });
}

let totalPayloadFiles = 0;
let totalCsvFiles = 0;
let totalDatasetFiles = 0;

for (const dir of TELCO_DIRECTORATES) {
  const dirId = dir.id;
  const dirPath = path.join(baseDataDir, dirId);
  const payloadsDir = path.join(dirPath, 'payloads');
  const csvDir = path.join(dirPath, 'csv');

  fs.mkdirSync(dirPath, { recursive: true });
  fs.mkdirSync(payloadsDir, { recursive: true });
  fs.mkdirSync(csvDir, { recursive: true });

  const aggregateDataset: any = {
    directorateId: dirId,
    directorateName: dir.name,
    journeys: []
  };

  for (const journey of dir.journeys) {
    // 1. Payloads
    const payloadContent = journey.samplePayload?.content || '';
    const payloadFormat = journey.samplePayload?.format || 'json';
    
    // Save under payloads/<journeyId>.json and <journeyId>_payload.json
    const payloadFileName = `${journey.id}.json`;
    fs.writeFileSync(path.join(payloadsDir, payloadFileName), payloadContent, 'utf-8');
    fs.writeFileSync(path.join(dirPath, `${journey.id}_payload.json`), payloadContent, 'utf-8');
    totalPayloadFiles += 2;

    // 2. CSV tables
    const tables = journey.csvDataset?.tables || [];
    const journeyTables: any[] = [];

    for (const table of tables) {
      const rawCsv = table.rawCsv || '';
      const csvFilename = table.filename.endsWith('.csv') ? table.filename : `${table.filename}.csv`;

      fs.writeFileSync(path.join(csvDir, csvFilename), rawCsv, 'utf-8');
      fs.writeFileSync(path.join(dirPath, csvFilename), rawCsv, 'utf-8');
      totalCsvFiles += 2;

      journeyTables.push({
        tableName: table.tableName,
        filename: csvFilename,
        headers: table.headers,
        rowsCount: table.rows?.length || 0,
        rawCsv
      });
    }

    aggregateDataset.journeys.push({
      journeyId: journey.id,
      title: journey.title,
      code: journey.code,
      samplePayload: {
        sourceSystem: journey.samplePayload?.sourceSystem,
        format: payloadFormat,
        content: payloadContent
      },
      csvTables: journeyTables
    });
  }

  // Save aggregate sample_dataset.json inside dirPath and root data/
  fs.writeFileSync(path.join(dirPath, 'sample_dataset.json'), JSON.stringify(aggregateDataset, null, 2), 'utf-8');
  fs.writeFileSync(path.join(baseDataDir, `${dirId}_dataset.json`), JSON.stringify(aggregateDataset, null, 2), 'utf-8');
  totalDatasetFiles += 2;
}

console.log(`Successfully generated data directory structure:`);
console.log(`- 15 directorate directories in data/`);
console.log(`- ${totalPayloadFiles} payload JSON files`);
console.log(`- ${totalCsvFiles} CSV table files`);
console.log(`- ${totalDatasetFiles} aggregate dataset JSON files`);
