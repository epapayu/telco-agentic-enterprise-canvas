import fs from 'fs';
import path from 'path';
import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';

const rootDir = process.cwd();
const agentDir = path.join(rootDir, 'agent');

console.log('--- Deep AgentSpec vs Python File Alignment Check ---');

let checkedAgents = 0;
let filenameDiscrepancies = 0;
let systemPromptDiscrepancies = 0;
let missingToolsInPy = 0;

for (const dir of TELCO_DIRECTORATES) {
  for (const agent of dir.agents) {
    if (agent.type !== 'high-code' && agent.type !== 'High-Code') continue;
    checkedAgents++;

    const expectedDefaultFilename = `${agent.id.replace(/-/g, '_')}.py`;
    const specFilename = agent.adkCodeTemplate?.filename;

    if (specFilename && specFilename !== expectedDefaultFilename && specFilename + '.py' !== expectedDefaultFilename) {
      filenameDiscrepancies++;
      console.log(`Filename discrepancy: Agent ${agent.id} has adkCodeTemplate.filename='${specFilename}' vs default '${expectedDefaultFilename}'`);
    }

    const fname = specFilename || expectedDefaultFilename;
    const pyPath = path.join(agentDir, fname.endsWith('.py') ? fname : `${fname}.py`);

    if (fs.existsSync(pyPath)) {
      const code = fs.readFileSync(pyPath, 'utf-8');

      // Check if Python code mentions tools defined in agent.tools
      if (agent.tools && agent.tools.length > 0) {
        for (const tool of agent.tools) {
          if (!code.includes(tool)) {
            missingToolsInPy++;
            console.log(`Missing Tool in Python Code: Agent ${agent.id} has tool '${tool}' in TS but not in Python file ${fname}`);
          }
        }
      }

      // Check if Python code system prompt or docstring mentions agent role/name
      if (agent.role && !code.toLowerCase().includes(agent.role.toLowerCase()) && !code.includes(agent.id)) {
        systemPromptDiscrepancies++;
        console.log(`Role mismatch: Agent ${agent.id} role '${agent.role}' not mentioned in Python file ${fname}`);
      }
    }
  }
}

console.log(`\nChecked ${checkedAgents} High-Code agents:`);
console.log(`- Filename discrepancies: ${filenameDiscrepancies}`);
console.log(`- System prompt/role omissions: ${systemPromptDiscrepancies}`);
console.log(`- Missing tools in Python code: ${missingToolsInPy}`);
