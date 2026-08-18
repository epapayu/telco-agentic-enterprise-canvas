import fs from 'fs';
import path from 'path';
import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';

const baseAgentDir = path.resolve(process.cwd(), 'agent');
if (!fs.existsSync(baseAgentDir)) {
  fs.mkdirSync(baseAgentDir, { recursive: true });
}

let highCodeCount = 0;
let rootFilesCount = 0;
let subfolderFilesCount = 0;

for (const dir of TELCO_DIRECTORATES) {
  const dirId = dir.id;
  const dirAgentPath = path.join(baseAgentDir, dirId);
  fs.mkdirSync(dirAgentPath, { recursive: true });

  for (const agent of dir.agents) {
    const isHighCode = agent.type === 'high-code' || agent.type === 'High-Code';
    if (!isHighCode) continue;

    highCodeCount++;

    const code = agent.pythonCode || agent.adkCodeTemplate?.code || '';
    if (!code || code.trim().length === 0) {
      console.error(`ERROR: Empty Python code for agent ${agent.id} in ${dirId}`);
      process.exit(1);
    }

    let filename = agent.adkCodeTemplate?.filename || `${agent.id.replace(/-/g, '_')}.py`;
    if (!filename.endsWith('.py')) {
      filename += '.py';
    }

    // Write to agent/<filename> (root level of agent directory)
    const rootFilePath = path.join(baseAgentDir, filename);
    fs.writeFileSync(rootFilePath, code, 'utf-8');
    rootFilesCount++;

    // Write to agent/<directorateId>/<filename>
    const subfilePath = path.join(dirAgentPath, filename);
    fs.writeFileSync(subfilePath, code, 'utf-8');
    subfolderFilesCount++;
  }
}

console.log(`Successfully generated agent directory structure:`);
console.log(`- ${highCodeCount} High-Code agents processed across 15 directorates`);
console.log(`- ${rootFilesCount} Python files in agent/ root`);
console.log(`- ${subfolderFilesCount} Python files in agent/<directorateId>/ subfolders`);
