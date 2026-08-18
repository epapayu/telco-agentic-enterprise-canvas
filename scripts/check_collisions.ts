import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';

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

let collisions = 0;
for (const [key, journeys] of filenameCounts.entries()) {
  if (journeys.length > 1) {
    collisions++;
    console.log(`Collision for ${key}: used by ${journeys.join(', ')}`);
  }
}

console.log(`Total filename collisions within same directorate: ${collisions}`);
