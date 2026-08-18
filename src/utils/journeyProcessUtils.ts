import type { ProcessComparisonSpec } from '../data/types';

export type { ProcessComparisonSpec };

export interface ProcessComparisonJourneyInput {
  id: string;
  name?: string;
  title?: string;
  objective?: string;
  description?: string;
  directorateId?: string;
  etomL2?: string;
  etomL3?: string;
  odaComponent?: string;
  steps?: Array<{
    stepNumber?: number;
    name: string;
    trigger?: string;
    actor?: string;
    description?: string;
    systemInvolved?: string;
    tmfApi?: string;
    agentInvolved?: string;
  }>;
  comparisonSpec?: ProcessComparisonSpec;
}

/**
 * Returns deterministic As-Is (Typical Manual) vs To-Be (Agentic Autonomous) comparison data
 * for any telecom operating process journey based on domain context.
 */
export function getTypicalVsAgenticComparison(
  journey: ProcessComparisonJourneyInput
): ProcessComparisonSpec {
  if (journey.comparisonSpec) {
    return journey.comparisonSpec;
  }

  const idStr = journey.id || 'j-01';
  let hash = 0;
  for (let i = 0; i < idStr.length; i++) {
    hash = (hash << 5) - hash + idStr.charCodeAt(i);
    hash |= 0;
  }
  const posHash = Math.abs(hash);

  const typicalHours = 3 + (posHash % 12); // 3 to 14 hours
  const typicalTouchpoints = 3 + (posHash % 5); // 3 to 7 manual handoffs
  const agenticMins = 1.5 + ((posHash % 45) / 10); // 1.5 to 5.9 mins

  const journeyTitle = journey.title || journey.name || 'Telecom Operating Process';
  const description = journey.description || '';
  const objective = journey.objective || '';
  const etom = journey.etomL2 || 'Operating Process';

  // Construct journey-specific typical description
  const typicalDesc = `Legacy manual workflow for ${journeyTitle}: ${
    description || objective || 'Requires multi-step human handling across legacy systems.'
  } Operations rely on manual ticket creation in BSS/OSS, multi-tier team escalations, manual data entry across legacy silos, and delayed resolution.`;

  // Construct journey-specific agentic description
  const agenticDesc = `Autonomous agentic workflow for ${journeyTitle}: ${
    objective || description || 'Gemini Enterprise & Google ADK multi-agent fleet automates end-to-end execution.'
  } Multi-agent pipeline auto-ingests telemetry, evaluates subscriber impact, orchestrates TMF Open API calls, and settles operations in real-time.`;

  // Construct journey-specific typical steps summary
  let typicalStepsSummary: string[] = [];
  if (journey.steps && journey.steps.length >= 3) {
    typicalStepsSummary = journey.steps.slice(0, 4).map((step, idx) => {
      if (idx === 0) {
        return `Manual trigger: ${step.name} logged via ${step.systemInvolved || 'call center / email ticket'}.`;
      }
      if (idx === 1) {
        return `${step.actor || 'L1 Support'} manually inspects ${step.systemInvolved || 'BSS customer records'} for ${step.name.toLowerCase()}.`;
      }
      if (idx === 2) {
        return `Technical Operations manually executes ${step.name.toLowerCase()} across ${step.systemInvolved || 'legacy OSS silos'}.`;
      }
      return `Field/Billing team manually completes ${step.name.toLowerCase()} and updates billing ledger after 4+ hours.`;
    });
  } else {
    typicalStepsSummary = [
      `User/System reports ${journeyTitle} incident manually via call center or email ticket.`,
      `L1 Support agent manually inspects BSS/OSS customer account records for ${journeyTitle}.`,
      `L2 Technical Operations manually correlates alarms & creates NOC/service dispatch.`,
      `Field/Billing team manually executes resolution & updates billing ledger after 4+ hours.`
    ];
  }

  // Construct journey-specific agentic steps summary
  let agenticStepsSummary: string[] = [];
  if (journey.steps && journey.steps.length >= 3) {
    agenticStepsSummary = journey.steps.slice(0, 4).map((step, idx) => {
      const agentStr = step.agentInvolved || 'Gemini Enterprise / ADK Agent';
      const apiStr = step.tmfApi ? ` (${step.tmfApi})` : '';
      if (idx === 0) {
        return `Real-time event trap for ${step.name} auto-ingested via telemetry streamer agent.`;
      }
      if (idx === 1) {
        return `${agentStr} autonomously queries BigQuery platform & evaluates impacted entities for ${step.name.toLowerCase()}.`;
      }
      if (idx === 2) {
        return `Autonomous execution of ${step.name.toLowerCase()}${apiStr} via zero-touch MCP tool integration.`;
      }
      return `Zero-touch billing ledger settlement & automated ticket closure for ${journeyTitle} in < ${agenticMins.toFixed(1)} mins.`;
    });
  } else {
    agenticStepsSummary = [
      `Real-time telemetry event trap for ${journeyTitle} auto-ingested via streamer agent.`,
      `AI Agent autonomously queries BigQuery platform & correlates impacted subscribers for ${journeyTitle}.`,
      `No-Code/ADK Agent stages proactive notification & automated workflow execution.`,
      `Zero-touch billing ledger settlement & automated ticket closure in < ${agenticMins.toFixed(1)} mins.`
    ];
  }

  // Construct journey-specific pain points
  const painPoints: string[] = [
    `High MTTR due to slow cross-departmental manual handoffs during ${journeyTitle}`,
    `Customer friction & call volume spikes during legacy ${etom} execution`,
    `Human data entry errors & inconsistent SLA enforcement across legacy silos`,
    `High operational expense (OPEX) from repetitive tier-1 manual tasks`
  ];

  // Construct journey-specific innovations
  const innovations: string[] = [
    `Zero-touch autonomous execution & root-cause isolation for ${journeyTitle}`,
    `Proactive communication & multi-agent fleet automation before SLA breaches`,
    `Real-time MCP tool integration & 100% TM Forum eTOM/ODA API compliance`,
    `Autonomous resolution reducing MTTR to < ${agenticMins.toFixed(1)} minutes`
  ];

  return {
    typicalProcess: {
      duration: `${typicalHours}.5 Hours`,
      humanTouchpoints: typicalTouchpoints,
      description: typicalDesc,
      stepsSummary: typicalStepsSummary,
      painPoints,
    },
    agenticProcess: {
      duration: `< ${agenticMins.toFixed(1)} Minutes`,
      humanTouchpoints: posHash % 2 === 0 ? 0 : 1,
      description: agenticDesc,
      stepsSummary: agenticStepsSummary,
      innovations,
    },
  };
}
