import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';

for (const dir of TELCO_DIRECTORATES) {
  for (const agent of dir.agents) {
    if (agent.type === 'high-code' || agent.type === 'High-Code') {
      const defaultName = `${agent.id.replace(/-/g, '_')}.py`;
      const templateName = agent.adkCodeTemplate?.filename;
      if (templateName && templateName !== defaultName) {
        console.log(`Agent ID: ${agent.id} | adkCodeTemplate.filename: ${templateName} | expected default: ${defaultName}`);
      }
    }
  }
}
