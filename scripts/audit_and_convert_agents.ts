import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';
import fs from 'fs';
import path from 'path';

const allowedDatasources = [
  'onedrive', 'microsoft onedrive',
  'teams', 'microsoft teams',
  'salesforce',
  'confluence',
  'jira',
  'bigquery'
];

function isAllowedNoCode(dsList: string[]): boolean {
  if (!dsList || dsList.length === 0) return false;
  return dsList.every(ds => {
    const lower = ds.toLowerCase();
    return allowedDatasources.some(allowed => lower.includes(allowed));
  });
}

console.log('--- AUDITING ALL AGENTS ACROSS 15 DIRECTORATES ---');

let totalAgents = 0;
let totalNoCode = 0;
let allowedNoCodeCount = 0;
let toConvertCount = 0;

const conversionsByFile: Record<string, string[]> = {};

TELCO_DIRECTORATES.forEach(dir => {
  const fileKey = dir.id;
  conversionsByFile[fileKey] = [];

  dir.agents.forEach(agent => {
    totalAgents++;
    const isNoCode = (agent.type || '').toLowerCase() === 'no-code';
    if (isNoCode) {
      totalNoCode++;
      const sources = [...(agent.dataSources || []), ...(agent.geminiPromptSpec?.dataSourceBindings || [])];
      const valid = isAllowedNoCode(sources);
      if (valid) {
        allowedNoCodeCount++;
        console.log(`[VALID NO-CODE] ${dir.id} :: ${agent.id} -> Sources:`, sources);
      } else {
        toConvertCount++;
        conversionsByFile[fileKey].push(agent.id);
        console.log(`[MUST CONVERT] ${dir.id} :: ${agent.id} -> Sources:`, sources);
      }
    }
  });
});

console.log('\n--- SUMMARY ---');
console.log(`Total Agents: ${totalAgents}`);
console.log(`Initial No-Code Agents: ${totalNoCode}`);
console.log(`Allowed No-Code (OneDrive/Teams/Salesforce/Confluence/Jira/BigQuery): ${allowedNoCodeCount}`);
console.log(`Must Convert to ADK High-Code: ${toConvertCount}`);
