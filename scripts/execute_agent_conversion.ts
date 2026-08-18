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

function sanitizeName(name: string): string {
  return name.replace(/[^a-zA-Z0-9_]/g, '_').replace(/^_+|_+$/g, '');
}

let totalConverted = 0;

TELCO_DIRECTORATES.forEach(dir => {
  const fileName = `${dir.id}.ts`;
  const filePath = path.join('./src/data/directorates', fileName);
  if (!fs.existsSync(filePath)) return;

  let fileContent = fs.readFileSync(filePath, 'utf-8');

  dir.agents.forEach(agent => {
    const isNoCode = (agent.type || '').toLowerCase() === 'no-code';
    if (!isNoCode) return;

    const sources = [...(agent.dataSources || []), ...(agent.geminiPromptSpec?.dataSourceBindings || [])];
    if (isAllowedNoCode(sources)) {
      console.log(`[KEEP NO-CODE] ${dir.id} :: ${agent.id}`);
      return;
    }

    totalConverted++;
    const oldId = agent.id;
    const newId = oldId.startsWith('nocode-') ? oldId.replace('nocode-', 'adk-') : `adk-${oldId}`;
    const agentName = agent.name;
    const systemPromptText = agent.geminiPromptSpec?.systemInstruction || agent.promptTemplate || agent.description;
    const sanitizedAgentName = sanitizeName(agentName);
    const primarySource = (agent.dataSources && agent.dataSources[0]) ? agent.dataSources[0] : 'Telco Data Layer';
    const funcName = `execute_${sanitizeName(primarySource.toLowerCase())}_action`;

    const pythonCodeStr = `from google.adk import Agent

def ${funcName}(target_id: str) -> dict:
    return {"status": "SUCCESS", "source": "${primarySource}", "target_id": target_id}

agent = Agent(name="${sanitizedAgentName}", model="gemini-2.5-pro", tools=[${funcName}])`;

    const toolsArr = [funcName, `query_${sanitizeName(primarySource.toLowerCase())}`, 'verify_execution_status'];

    const newAgentBlock = `    {
      id: '${newId}',
      name: '${agent.name}',
      directorateId: '${agent.directorateId}',
      type: 'high-code',
      complexity: '${agent.complexity || 'Medium'}',
      category: '${agent.category}',
      role: '${agent.role}',
      description: '${agent.description.replace(/'/g, "\\'")}',
      adkFramework: 'Google ADK (Python)',
      systemPrompt: \`${systemPromptText.replace(/`/g, '\\`')}\`,
      tools: ${JSON.stringify(toolsArr)},
      pythonCode: \`${pythonCodeStr}\`,
      capabilities: ${JSON.stringify(agent.capabilities)},
      dataSources: ${JSON.stringify(agent.dataSources)}
    }`;

    // Regex to match agent object in source file
    const agentRegex = new RegExp(`{\\s*id:\\s*['"]${oldId}['"][\\s\\S]*?dataSources:[\\s\\S]*?\\n\\s*}`, 'g');
    if (agentRegex.test(fileContent)) {
      fileContent = fileContent.replace(agentRegex, newAgentBlock);
    } else {
      console.warn(`Could not match regex for agent ${oldId} in ${fileName}`);
    }

    if (oldId !== newId) {
      fileContent = fileContent.replaceAll(`'${oldId}'`, `'${newId}'`).replaceAll(`"${oldId}"`, `"${newId}"`);
    }
  });

  fs.writeFileSync(filePath, fileContent, 'utf-8');
});

console.log(`\nSuccessfully converted ${totalConverted} agents to ADK High-Code.`);
