import { TELCO_DIRECTORATES } from '../src/data/telcoData.ts';

console.log('===============================================================');
console.log('🔎 Reviewer 2 - Exhaustive Deep Audit Suite');
console.log('===============================================================\n');

const allowedNoCodeDatasources = ['onedrive', 'teams', 'salesforce', 'confluence', 'jira', 'bigquery'];

const issues: { severity: 'CRITICAL' | 'MAJOR' | 'MINOR'; category: string; description: string }[] = [];

// 1. Collect all Agent IDs
const allAgentMap = new Map<string, any>();
const globalAgentIds = new Set<string>();

TELCO_DIRECTORATES.forEach((d) => {
  d.agents.forEach((a) => {
    if (globalAgentIds.has(a.id)) {
      issues.push({
        severity: 'CRITICAL',
        category: 'Agent ID Uniqueness',
        description: `Duplicate AgentSpec ID found: '${a.id}' in directorate '${d.id}'.`
      });
    }
    globalAgentIds.add(a.id);
    allAgentMap.set(a.id, a);
  });
});

console.log(`[Info] Total Directorates: ${TELCO_DIRECTORATES.length}`);
console.log(`[Info] Total Defined Agents: ${globalAgentIds.size}`);

// 2. Check each Directorate
TELCO_DIRECTORATES.forEach((d) => {
  const dirAgentIds = new Set(d.agents.map((a) => a.id));

  // Check Directorate No-Code agent count
  const noCodeAgents = d.agents.filter((a) => (a.type || '').toLowerCase() === 'no-code');
  const highCodeAgents = d.agents.filter((a) => (a.type || '').toLowerCase() === 'high-code');

  if (noCodeAgents.length < 3) {
    issues.push({
      severity: 'MAJOR',
      category: 'No-Code Agent Distribution',
      description: `Directorate '${d.id}' has only ${noCodeAgents.length} No-Code agents (required >= 3).`
    });
  }

  // Check Agent Specs
  d.agents.forEach((a) => {
    const isNoCode = (a.type || '').toLowerCase() === 'no-code';
    const isHighCode = (a.type || '').toLowerCase() === 'high-code';

    if (isNoCode) {
      if (!a.geminiPromptSpec || !a.geminiPromptSpec.systemInstruction) {
        issues.push({
          severity: 'MAJOR',
          category: 'No-Code Spec',
          description: `No-Code agent '${a.id}' in '${d.id}' missing geminiPromptSpec.systemInstruction.`
        });
      }
      if (!a.mcpTools || !Array.isArray(a.mcpTools) || a.mcpTools.length === 0) {
        issues.push({
          severity: 'MAJOR',
          category: 'No-Code Spec',
          description: `No-Code agent '${a.id}' in '${d.id}' missing valid mcpTools array.`
        });
      }
      if (!a.etomMapping || !a.odaMapping) {
        issues.push({
          severity: 'MAJOR',
          category: 'No-Code Spec',
          description: `No-Code agent '${a.id}' in '${d.id}' missing etomMapping or odaMapping.`
        });
      }
      // Datasource whitelist check
      const sources = [...(a.dataSources || []), ...(a.geminiPromptSpec?.dataSourceBindings || [])];
      const unallowed = sources.filter((s) => !allowedNoCodeDatasources.some((al) => s.toLowerCase().includes(al)));
      if (unallowed.length > 0) {
        issues.push({
          severity: 'MAJOR',
          category: 'No-Code Datasource Policy',
          description: `No-Code agent '${a.id}' in '${d.id}' uses non-allowed datasources: ${unallowed.join(', ')}.`
        });
      }
    } else if (isHighCode) {
      const code = a.adkCodeTemplate?.code || a.pythonCode || '';
      if (!code.includes('google.adk') && !code.includes('google.genai') && !code.includes('Agent(')) {
        issues.push({
          severity: 'MAJOR',
          category: 'High-Code Spec',
          description: `High-Code agent '${a.id}' in '${d.id}' missing Google ADK / GenAI imports.`
        });
      }
    }
  });

  // Check Journeys
  d.journeys.forEach((j) => {
    // Check primaryAgents
    const primary = j.primaryAgents;
    if (!primary || !Array.isArray(primary) || primary.length === 0) {
      issues.push({
        severity: 'CRITICAL',
        category: 'Primary Agents',
        description: `Journey '${j.id}' in '${d.id}' has missing or empty primaryAgents array.`
      });
    } else {
      let hasNoCode = false;
      let hasHighCode = false;
      primary.forEach((agentId) => {
        if (!globalAgentIds.has(agentId)) {
          issues.push({
            severity: 'CRITICAL',
            category: 'Primary Agents Referential Integrity',
            description: `Journey '${j.id}' in '${d.id}' references undefined agent ID '${agentId}' in primaryAgents.`
          });
        } else {
          const ag = allAgentMap.get(agentId);
          const t = (ag?.type || '').toLowerCase();
          if (t === 'no-code') hasNoCode = true;
          if (t === 'high-code') hasHighCode = true;
        }
      });

      if (!hasNoCode) {
        issues.push({
          severity: 'MAJOR',
          category: 'Primary Agents Alignment',
          description: `Journey '${j.id}' in '${d.id}' primaryAgents (${JSON.stringify(primary)}) contains NO No-Code agent.`
        });
      }
      if (!hasHighCode) {
        issues.push({
          severity: 'MAJOR',
          category: 'Primary Agents Alignment',
          description: `Journey '${j.id}' in '${d.id}' primaryAgents (${JSON.stringify(primary)}) contains NO High-Code agent.`
        });
      }
    }

    // Check Steps referential integrity
    j.steps.forEach((s) => {
      if (s.agentInvolved && s.agentInvolved.trim().length > 0) {
        const agentId = s.agentInvolved.trim();
        if (!globalAgentIds.has(agentId)) {
          issues.push({
            severity: 'CRITICAL',
            category: 'Step Agent Referential Integrity',
            description: `Journey '${j.id}' Step ${s.stepNumber} ('${s.name}') in '${d.id}' references undefined agent ID '${agentId}'.`
          });
        }
      }
    });
  });
});

console.log('---------------------------------------------------------------');
console.log(`Total Findings: ${issues.length}`);
console.log('---------------------------------------------------------------');

const criticals = issues.filter((i) => i.severity === 'CRITICAL');
const majors = issues.filter((i) => i.severity === 'MAJOR');
const minors = issues.filter((i) => i.severity === 'MINOR');

console.log(`CRITICAL: ${criticals.length}`);
console.log(`MAJOR:    ${majors.length}`);
console.log(`MINOR:    ${minors.length}`);

if (issues.length > 0) {
  console.log('\nDetailed Issue List:');
  issues.forEach((iss, idx) => {
    console.log(`${idx + 1}. [${iss.severity}] [${iss.category}] ${iss.description}`);
  });
} else {
  console.log('🎉 ALL AUDIT CHECKS PASSED PERFECTLY!');
}
