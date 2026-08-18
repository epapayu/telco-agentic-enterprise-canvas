import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';

let totalFallbackChecked = 0;
let fallbackMismatches = 0;

for (const dir of TELCO_DIRECTORATES) {
  for (const agent of dir.agents) {
    if (agent.type === 'high-code' || agent.type === 'High-Code') {
      if (!agent.adkCodeTemplate?.filename) {
        totalFallbackChecked++;
        const diskFilename = `${agent.id.replace(/-/g, '_')}.py`;
        const uiFilename = `${agent.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_agent.py`;

        if (diskFilename !== uiFilename) {
          fallbackMismatches++;
          console.log(`Fallback Mismatch for ${agent.id}: disk uses '${diskFilename}' but UI downloads as '${uiFilename}'`);
        }
      }
    }
  }
}

console.log(`\nChecked ${totalFallbackChecked} High-Code agents without adkCodeTemplate.filename:`);
console.log(`Fallback Filename Mismatches: ${fallbackMismatches}`);
