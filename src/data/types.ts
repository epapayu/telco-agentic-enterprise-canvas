export type ActorTag = 'BSS' | 'OSS' | 'Network' | 'Human-in-the-Loop';

export interface JourneyStep {
  stepNumber: number;
  name: string;
  trigger: string;
  actor: ActorTag;
  description: string;
  systemInvolved: string;
  action?: string; // UI compatibility
  agentInvolved?: string;
  tmfApi?: string;
}

export interface GeminiPromptSpec {
  systemInstruction: string;
  capabilities: string[];
  dataSourceBindings: string[];
}

export interface AdkCodeTemplate {
  filename: string;
  language: 'python';
  framework: 'google-adk' | 'google-genai';
  code: string;
}

export type TriggerExecutionMode = 
  | 'Background Event-Driven' 
  | 'Scheduled Batch' 
  | 'Human-Triggered Copilot' 
  | 'Hybrid (Event + HITL)';

export interface AgentSpec {
  id: string;
  name: string;
  directorateId: string;
  subOrganization?: string;
  type: 'no-code' | 'high-code' | 'No-Code' | 'High-Code';
  complexity: 'Low' | 'Medium' | 'High' | 'Critical';
  triggerMode?: TriggerExecutionMode;
  category: string;
  role: string;
  description: string;
  keyObjective?: string;
  etomDomain?: string;
  etomMapping?: string;
  odaMapping?: string;
  
  // No-Code Gemini Spec
  promptTemplate?: string;
  geminiPromptSpec?: GeminiPromptSpec;
  mcpTools?: string[];
  capabilities: string[];
  dataSources: string[];
  
  // High-Code Google ADK Spec
  adkFramework?: string;
  systemPrompt?: string;
  tools?: string[];
  pythonCode?: string;
  adkCodeTemplate?: AdkCodeTemplate;
}

export interface CsvTable {
  tableName: string;
  filename: string;
  headers: string[];
  rows: string[][];
  rawCsv: string;
}

export interface JourneyCsvDataset {
  sourceSystem: string;
  tables: CsvTable[];
}

export interface BusinessImpactMetrics {
  mttrReductionPercent: number;
  opexSavingsUSD: number;
  churnReductionPercent: number;
  csatUpliftPoints: number;
  mttrReduction?: string;
  opexSavings?: string;
  churnReduction?: string;
  csatUplift?: string;
}

export interface ProcessComparisonSpec {
  typicalProcess: {
    duration: string;
    humanTouchpoints: number;
    description: string;
    stepsSummary: string[];
    painPoints: string[];
  };
  agenticProcess: {
    duration: string;
    humanTouchpoints: number;
    description: string;
    stepsSummary: string[];
    innovations: string[];
  };
}

export interface OperatingProcessJourney {
  id: string;
  directorateId: string;
  subOrganization?: string;
  title: string;
  name: string; // UI compatibility
  code: string;
  description: string;
  objective: string; // UI compatibility
  etomL2: string;
  etomL3: string;
  etomDomain?: string; // UI compatibility
  odaComponent: string;
  keyTaskAlignment?: string;
  steps: JourneyStep[];
  assignedAgents: AgentSpec[];
  primaryAgents?: string[]; // UI compatibility
  businessImpactMetrics: BusinessImpactMetrics;
  businessImpact?: BusinessImpactMetrics;
  comparisonSpec?: ProcessComparisonSpec;
  samplePayload: {
    sourceSystem: string;
    format: 'json' | 'csv';
    content: string;
  };
  csvDataset: JourneyCsvDataset;
}

export interface Directorate {
  id: string;
  name: string;
  title: string; // UI compatibility
  code: string;
  acronym: string; // UI compatibility
  icon: string;
  color: string;
  bgGlow: string;
  description: string;
  leadRole: string;
  leaderTitle: string; // UI compatibility
  subOrganizations?: string[];
  kpis: { name: string; value: string; trend: string }[];
  keyObjectives: string[];
  keyTasks: string[];
  etomFocus?: string[];
  odaFocus?: string[];
  journeys: OperatingProcessJourney[];
  agents: AgentSpec[];
}

export interface SummaryStats {
  totalDirectorates: number;
  totalJourneys: number;
  totalAgents: number;
  noCodeAgentsCount: number;
  highCodeAgentsCount: number;
  etomCompliancePct: number;
}
