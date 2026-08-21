import type { AgentSpec, Directorate, TriggerExecutionMode } from '../data/types';

export interface AgentArchitectureData {
  agentId: string;
  agentName: string;
  agentType: 'no-code' | 'high-code';
  triggerMode: TriggerExecutionMode;
  triggerModeBadge: {
    label: string;
    description: string;
    bgClass: string;
    textClass: string;
    borderClass: string;
  };
  role: string;
  category: string;
  complexity: string;
  directorateName: string;
  subOrganization: string;
  model: string;
  triggers: string[];
  subAgents: string[];
  toolsCalling: Array<{
    name: string;
    protocol: string;
    description: string;
    targetSystem: string;
  }>;
  datasets: Array<{
    name: string;
    type: string;
    accessMode: 'Read' | 'Read/Write' | 'Stream Ingest';
  }>;
  downstreamOutputs: string[];
  mermaidCode: string;
}

export function determineTriggerMode(agent: AgentSpec, isNoCode: boolean): TriggerExecutionMode {
  if (agent.triggerMode) return agent.triggerMode;
  
  const text = `${agent.name} ${agent.role || ''} ${agent.category || ''} ${agent.description || ''}`.toLowerCase();

  if (isNoCode) {
    if (
      text.includes('scheduler') ||
      text.includes('energy scheduler') ||
      text.includes('forecast') ||
      text.includes('weekly') ||
      text.includes('digest') ||
      text.includes('reporter') ||
      text.includes('audit') ||
      text.includes('compliance') ||
      text.includes('variance') ||
      text.includes('tax') ||
      text.includes('esg') ||
      text.includes('sunset') ||
      text.includes('budget')
    ) {
      return 'Scheduled Batch';
    }
    if (
      text.includes('alerting') ||
      text.includes('fraud') ||
      text.includes('cspm') ||
      text.includes('fallout') ||
      text.includes('incident')
    ) {
      return 'Hybrid (Event + HITL)';
    }
    return 'Human-Triggered Copilot';
  } else {
    // High-Code ADK
    if (
      text.includes('capacity planner') ||
      text.includes('batch') ||
      text.includes('reconciliation') ||
      text.includes('forecast') ||
      text.includes('scheduled') ||
      text.includes('daily')
    ) {
      return 'Scheduled Batch';
    }
    if (
      text.includes('escalation') ||
      text.includes('dispute') ||
      text.includes('refund') ||
      text.includes('approval') ||
      text.includes('hitl') ||
      text.includes('exception') ||
      text.includes('vip') ||
      agent.complexity === 'Critical'
    ) {
      return 'Hybrid (Event + HITL)';
    }
    if (
      text.includes('explainer') ||
      text.includes('chatbot') ||
      text.includes('assistant') ||
      text.includes('copilot') ||
      text.includes('consultant')
    ) {
      return 'Human-Triggered Copilot';
    }
    return 'Background Event-Driven';
  }
}

export function getTriggerBadgeConfig(mode: TriggerExecutionMode) {
  switch (mode) {
    case 'Background Event-Driven':
      return {
        label: '⚡ Background Event-Driven',
        description: 'Autonomously triggered by real-time Kafka event streams, webhooks, or telemetry traps.',
        bgClass: 'bg-purple-50',
        textClass: 'text-purple-800',
        borderClass: 'border-purple-200',
      };
    case 'Scheduled Batch':
      return {
        label: '⏱️ Scheduled Batch / Cron',
        description: 'Triggered on a recurring schedule (hourly, daily, or end-of-month cron cycles).',
        bgClass: 'bg-amber-50',
        textClass: 'text-amber-800',
        borderClass: 'border-amber-200',
      };
    case 'Human-Triggered Copilot':
      return {
        label: '👤 Human-Triggered Copilot',
        description: 'Invoked on-demand by enterprise workspace users, engineers, or customer prompts.',
        bgClass: 'bg-emerald-50',
        textClass: 'text-emerald-800',
        borderClass: 'border-emerald-200',
      };
    case 'Hybrid (Event + HITL)':
      return {
        label: '🛡️ Hybrid (Event + HITL)',
        description: 'Event-triggered with mandatory Human-in-the-Loop review for critical thresholds.',
        bgClass: 'bg-blue-50',
        textClass: 'text-blue-800',
        borderClass: 'border-blue-200',
      };
  }
}

export function generateAgentArchitectureData(
  agent: AgentSpec,
  directorate: Directorate
): AgentArchitectureData {
  const isNoCode = (agent.type || '').toLowerCase() === 'no-code';
  const agentName = agent.name;
  const agentId = agent.id;
  const dirName = directorate.name;
  const subOrg = agent.subOrganization || directorate.subOrganizations?.[0] || 'Enterprise Operations';
  const model = isNoCode ? 'Gemini Enterprise' : 'Gemini 2.5 Pro (Google ADK)';
  const triggerMode = determineTriggerMode(agent, isNoCode);
  const triggerModeBadge = getTriggerBadgeConfig(triggerMode);

  // Find associated journeys
  const associatedJourneys = (directorate.journeys || []).filter(
    (j) =>
      (j.steps || []).some(
        (s) =>
          s.agentInvolved?.toLowerCase() === agentId.toLowerCase() ||
          s.agentInvolved?.toLowerCase() === agentName.toLowerCase()
      ) ||
      j.assignedAgents?.some((ag) => ag.id === agentId) ||
      j.primaryAgents?.some(
        (id) => id.toLowerCase() === agentId.toLowerCase() || id.toLowerCase() === agentName.toLowerCase()
      )
  );

  // 1. Triggers
  const triggers: string[] = [];
  if (associatedJourneys.length > 0) {
    for (const j of associatedJourneys) {
      for (const s of j.steps) {
        if (s.trigger && !triggers.includes(s.trigger)) {
          triggers.push(s.trigger);
        }
      }
    }
  }
  if (triggers.length === 0) {
    if (triggerMode === 'Scheduled Batch') {
      triggers.push('Scheduled Cron Trigger (Daily/Weekly Cycle)', 'Telemetry Aggregation Batch Job');
    } else if (triggerMode === 'Human-Triggered Copilot') {
      triggers.push('Enterprise User Prompt / Workspace Request', 'Operational Copilot Consultation');
    } else if (triggerMode === 'Hybrid (Event + HITL)') {
      triggers.push('Anomaly Threshold Warning Event', 'Human Approval Gate / Change Ticket');
    } else {
      triggers.push(
        `Kafka Event Topic: ${directorate.id.toLowerCase()}.${agentId.replace('adk-', '').replace(/-/g, '.')}`,
        'REST API / TM Forum Webhook Trigger'
      );
    }
  }

  // 2. Sub-Agents / Reasoning Units
  const subAgents: string[] = [];
  if (isNoCode) {
    subAgents.push('Intent & Context Parser', 'Enterprise Policy Verifier', 'Executive Briefing Synthesizer');
  } else {
    subAgents.push('Event Ingestion & Schema Validator', 'SLA & Policy Decision Engine', 'Autonomous Action Orchestrator');
  }

  // 3. Tools Calling
  const toolsCalling: Array<{ name: string; protocol: string; description: string; targetSystem: string }> = [];
  const tmfApis = Array.from(
    new Set(associatedJourneys.flatMap((j) => (j.steps || []).map((s) => s.tmfApi).filter(Boolean)))
  ) as string[];
  const primaryTmf = tmfApis[0] || (isNoCode ? 'TMF688 Event Management' : 'TMF641 Service Ordering');

  if (isNoCode) {
    const mcpTools = agent.mcpTools || ['bigquery.mcp.execute_query', 'teams.mcp.post_adaptive_card', 'drive.mcp.search_files'];
    for (const t of mcpTools) {
      let targetSystem = 'Enterprise Data Platform';
      if (t.includes('bigquery')) targetSystem = 'Google BigQuery Data Lakehouse';
      else if (t.includes('teams')) targetSystem = 'Microsoft Teams Workspace';
      else if (t.includes('drive')) targetSystem = 'Microsoft OneDrive / SharePoint';
      else if (t.includes('salesforce')) targetSystem = 'Salesforce CRM';
      else if (t.includes('jira')) targetSystem = 'Atlassian Jira Service Desk';
      else if (t.includes('confluence')) targetSystem = 'Confluence Knowledge Base';

      toolsCalling.push({
        name: t,
        protocol: 'Model Context Protocol (MCP)',
        description: `Queries ${targetSystem} to fetch grounding context or deliver notifications.`,
        targetSystem,
      });
    }
  } else {
    const rawTools = agent.tools || [
      `query_${agentId.replace('adk-', '').replace(/-/g, '_')}_telemetry`,
      `evaluate_${agentId.replace('adk-', '').replace(/-/g, '_')}_policy`,
      `execute_${agentId.replace('adk-', '').replace(/-/g, '_')}_action`,
    ];
    for (let i = 0; i < rawTools.length; i++) {
      const t = rawTools[i];
      const tmf = tmfApis[i % tmfApis.length] || primaryTmf;
      const dsList = agent.dataSources || ['Amdocs BSS', 'Ericsson ENM', 'BigQuery CDP'];
      const targetSystem = dsList[i % dsList.length] || 'Telco Core System';

      toolsCalling.push({
        name: t.endsWith('()') ? t : `${t}()`,
        protocol: `Google ADK Tool / ${tmf}`,
        description: `Executes domain operations against ${targetSystem} with input validation and audit telemetry.`,
        targetSystem,
      });
    }
  }

  // 4. Datasets & Backends
  const datasets: Array<{ name: string; type: string; accessMode: 'Read' | 'Read/Write' | 'Stream Ingest' }> = [];
  const rawDataSources = agent.dataSources || (isNoCode ? ['Google BigQuery', 'Microsoft Teams'] : ['BigQuery Lakehouse', 'Amdocs BSS', 'Ericsson ENM']);
  for (const ds of rawDataSources) {
    let type = 'Database / Lakehouse';
    let accessMode: 'Read' | 'Read/Write' | 'Stream Ingest' = 'Read';

    if (ds.toLowerCase().includes('stream') || ds.toLowerCase().includes('kafka') || ds.toLowerCase().includes('trap')) {
      type = 'Event Stream';
      accessMode = 'Stream Ingest';
    } else if (
      ds.toLowerCase().includes('billing') ||
      ds.toLowerCase().includes('sap') ||
      ds.toLowerCase().includes('ledger') ||
      ds.toLowerCase().includes('order')
    ) {
      type = 'Transactional Core (BSS/OSS)';
      accessMode = 'Read/Write';
    } else if (ds.toLowerCase().includes('cloud') || ds.toLowerCase().includes('bigquery') || ds.toLowerCase().includes('cdp')) {
      type = 'Analytics Lakehouse';
      accessMode = 'Read';
    }

    datasets.push({
      name: ds,
      type,
      accessMode,
    });
  }

  // 5. Downstream Outputs
  const downstreamOutputs: string[] = [];
  if (isNoCode) {
    downstreamOutputs.push(
      'Adaptive Cards & Executive Summaries in Microsoft Teams',
      'Grounded Knowledge Briefings in Microsoft OneDrive / Confluence',
      'Audit Trail & Sentiment Telemetry Log'
    );
  } else {
    downstreamOutputs.push(
      'Automated Configuration / Provisioning Execution (TMF641 / Netconf)',
      'Audit Trail & Correlation Transaction Logging (Cloud Trace / BigQuery)',
      'Human-in-the-Loop Escalation Notification upon Threshold Breach'
    );
  }

  // 6. Generate Mermaid Diagram
  const sanitizeText = (txt: string) => (txt || '').replace(/"/g, "'").replace(/\n|\r/g, ' ').trim();

  const mermaidLines = [
    'graph TD',
    '    classDef trigger fill:#fef7e0,stroke:#f9ab00,stroke-width:2px,color:#202124;',
    '    classDef agent fill:#e8f0fe,stroke:#1a73e8,stroke-width:2px,color:#1a73e8;',
    '    classDef subagent fill:#e6f4ea,stroke:#1e8e3e,stroke-width:2px,color:#137333;',
    '    classDef tool fill:#f3e8fd,stroke:#9333ea,stroke-width:2px,color:#6b21a8;',
    '    classDef data fill:#e8eaed,stroke:#5f6368,stroke-width:2px,color:#202124;',
    '    classDef output fill:#fce8e6,stroke:#d93025,stroke-width:2px,color:#c5221f;',
    '',
    `    subgraph Ingestion ["📡 Ingestion & Trigger Layer (${sanitizeText(triggerModeBadge.label)})"]`,
    ...triggers.slice(0, 3).map((tr, i) => `        TR_${i}["${sanitizeText(tr)}"]:::trigger`),
    '    end',
    '',
    `    subgraph CoreAgent ["🧠 ${isNoCode ? 'Gemini Enterprise Reasoning Core' : 'Google ADK Autonomous Agent Core'}"]`,
    `        AG["${sanitizeText(agentName)}<br/><i>Model: ${model}</i><br/><b>[${sanitizeText(triggerModeBadge.label)}]</b>"]:::agent`,
    ...subAgents.map((sa, i) => `        SA_${i}["${sanitizeText(sa)}"]:::subagent`),
    '    end',
    '',
    `    subgraph ToolLayer ["🛠️ ${isNoCode ? 'MCP Tool Calling Layer' : 'ADK Tool Functions & TM Forum APIs'}"]`,
    ...toolsCalling.map((tc, i) => `        TL_${i}["${sanitizeText(tc.name)}<br/><i>${sanitizeText(tc.protocol)}</i>"]:::tool`),
    '    end',
    '',
    '    subgraph DataLayer ["💾 Enterprise Datasets & Storage"]',
    ...datasets.map((ds, i) => `        DS_${i}["${sanitizeText(ds.name)}<br/><i>${ds.type} (${ds.accessMode})</i>"]:::data`),
    '    end',
    '',
    '    subgraph ActionLayer ["🚀 Downstream Actions & Telemetry"]',
    ...downstreamOutputs.map((act, i) => `        OUT_${i}["${sanitizeText(act)}"]:::output`),
    '    end',
    '',
    ...triggers.slice(0, 3).map((_, i) => `    TR_${i} --> AG`),
    ...subAgents.map((_, i) => `    AG --> SA_${i}`),
    ...toolsCalling.map((_, i) => `    SA_${i % subAgents.length} --> TL_${i}`),
    ...toolsCalling.map((_, i) => `    TL_${i} ${datasets[i % datasets.length].accessMode === 'Read/Write' ? '<-->' : '-->'} DS_${i % datasets.length}`),
    ...toolsCalling.map((_, i) => `    TL_${i} --> OUT_${i % downstreamOutputs.length}`),
  ];

  const mermaidCode = mermaidLines.join('\n');

  return {
    agentId,
    agentName,
    agentType: isNoCode ? 'no-code' : 'high-code',
    triggerMode,
    triggerModeBadge,
    role: agent.role || 'Specialist',
    category: agent.category || 'Operations',
    complexity: agent.complexity || 'Medium',
    directorateName: dirName,
    subOrganization: subOrg,
    model,
    triggers,
    subAgents,
    toolsCalling,
    datasets,
    downstreamOutputs,
    mermaidCode,
  };
}
