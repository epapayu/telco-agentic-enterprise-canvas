import React, { useState, useMemo, useEffect } from 'react';
import type { Directorate, AgentSpec, OperatingJourney } from '../data/telcoData';
import { TELCO_DIRECTORATES } from '../data/telcoData';
import type { FilterState } from './Header';
import { SAMPLE_PAYLOADS } from '../data/samplePayloads';
import { PayloadViewer } from './PayloadViewer';
import { JourneyComparisonView } from './JourneyComparisonView';
import { ProcessDiagramView } from './ProcessDiagramView';
import { OrgChartDiagramView } from './OrgChartDiagramView';
import { AgentArchitectureDiagramModal } from './AgentArchitectureDiagramModal';
import { determineTriggerMode, getTriggerBadgeConfig } from '../utils/agentDiagramUtils';
import { 
  CheckCircle2, Workflow, Zap, Code, Layers, 
  Copy, Network, Download, Sparkles, Wrench,
  Clock, DollarSign, TrendingUp, Smile,
  FileText, Database, ShieldCheck, Check, ArrowLeft, Target, Filter, Users,
  ChevronDown
} from 'lucide-react';

interface DirectorateViewProps {
  directorate: Directorate;
  onClose: () => void;
  onOpenAdkCode: (code: string, agentName: string, agentSpec?: AgentSpec) => void;
  filters?: FilterState;
}

const resolveAgentSpec = (directorate: Directorate, agentInvolved?: string): AgentSpec | undefined => {
  if (!agentInvolved) return undefined;
  const target = agentInvolved.toLowerCase().trim();
  return (
    directorate.agents.find(
      (a) => a.id.toLowerCase() === target || a.name.toLowerCase() === target
    ) ||
    TELCO_DIRECTORATES.flatMap((d) => d.agents).find(
      (a) => a.id.toLowerCase() === target || a.name.toLowerCase() === target
    )
  );
};

const journeyHasNoCodeStep = (j: OperatingJourney, directorate: Directorate) => {
  return (
    j.steps.some((s) => {
      if (!s.agentInvolved) return false;
      const agent = resolveAgentSpec(directorate, s.agentInvolved);
      return agent && (agent.type || '').toLowerCase() === 'no-code';
    }) ||
    j.primaryAgents?.some((agentId) => {
      const agent = resolveAgentSpec(directorate, agentId);
      return agent && (agent.type || '').toLowerCase() === 'no-code';
    }) ||
    j.assignedAgents?.some((a) => (a.type || '').toLowerCase() === 'no-code')
  );
};

export const DirectorateView: React.FC<DirectorateViewProps> = ({
  directorate,
  onClose,
  onOpenAdkCode,
  filters,
}) => {
  const [activeTab, setActiveTab] = useState<'journeys' | 'orgchart' | 'nocode' | 'highcode'>('orgchart');
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [activeNoCodeStep, setActiveNoCodeStep] = useState<Record<string, number>>({});
  const [isSampleDataOpen, setIsSampleDataOpen] = useState<boolean>(false);
  const [selectedArchitectureAgent, setSelectedArchitectureAgent] = useState<AgentSpec | null>(null);

  const handleCopyText = (text: string, labelKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(labelKey);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const handleCopyFullSetupSpec = (agent: AgentSpec) => {
    const promptText = agent.geminiPromptSpec?.systemInstruction || agent.promptTemplate || agent.systemPrompt || '';
    const dataSourcesList = agent.dataSources || agent.geminiPromptSpec?.dataSourceBindings || [];
    const mcpToolsList = agent.mcpTools || [];
    const capabilitiesList = agent.capabilities || agent.geminiPromptSpec?.capabilities || [];

    const markdownSpec = `### Gemini Enterprise App Setup Specification: ${agent.name}
**Agent ID:** ${agent.id}
**Category / Role:** ${agent.category} (${agent.role || 'No-Code Telecom Specialist'})
**Description:** ${agent.description}
**Target Model:** gemini-2.5-pro

#### 1. Agent Identity & Profile:
- Name: ${agent.name}
- Category: ${agent.category}
- eTOM Alignment: ${agent.etomMapping || 'N/A'}
- ODA Component: ${agent.odaMapping || 'N/A'}

#### 2. System Instruction / Prompt Spec:
\`\`\`
${promptText}
\`\`\`

#### 3. Model Capabilities:
${capabilitiesList.map((c) => `- ${c}`).join('\n')}

#### 4. Enterprise Data Source Bindings:
${dataSourcesList.map((d) => `- ${d}`).join('\n')}

#### 5. Model Context Protocol (MCP) Tools:
${mcpToolsList.map((m) => `- ${m}`).join('\n')}
`;

    navigator.clipboard.writeText(markdownSpec);
    setCopiedItem(`${agent.id}_full_spec`);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const handleDownloadAgentPy = (agent: AgentSpec) => {
    const code = agent.pythonCode || agent.adkCodeTemplate?.code || '';
    const blob = new Blob([code], { type: 'text/x-python;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = agent.adkCodeTemplate?.filename || `${agent.id.replace(/-/g, '_')}.py`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const [selectedSubOrg, setSelectedSubOrg] = useState<string>('all');

  const displayedJourneys = useMemo(() => {
    let list = directorate.journeys;
    if (selectedSubOrg !== 'all') {
      list = list.filter(
        (j) => (j.subOrganization || '').toLowerCase().trim() === selectedSubOrg.toLowerCase().trim()
      );
    }
    if (filters?.agentType === 'no-code') {
      const matching = list.filter((j) => journeyHasNoCodeStep(j, directorate));
      return matching.length > 0 ? matching : list;
    }
    if (filters?.agentType === 'high-code') {
      const matching = list.filter((j) => {
        return j.steps.some((s) => {
          if (!s.agentInvolved) return false;
          const agent = resolveAgentSpec(directorate, s.agentInvolved);
          return agent && (agent.type || '').toLowerCase() === 'high-code';
        });
      });
      return matching.length > 0 ? matching : list;
    }
    return list;
  }, [directorate, selectedSubOrg, filters?.agentType]);

  const [selectedJourneyId, setSelectedJourneyId] = useState<string>(() => {
    if (filters?.agentType === 'no-code') {
      const match = directorate.journeys.find((j) => journeyHasNoCodeStep(j, directorate));
      if (match) return match.id;
    }
    return directorate.journeys[0]?.id || '';
  });

  useEffect(() => {
    if (displayedJourneys.length > 0) {
      if (!displayedJourneys.some((j) => j.id === selectedJourneyId)) {
        setSelectedJourneyId(displayedJourneys[0].id);
      }
    }
  }, [displayedJourneys, selectedJourneyId]);

  const selectedJourney =
    displayedJourneys.find((j) => j.id === selectedJourneyId) ||
    displayedJourneys[0] ||
    directorate.journeys[0];

  const noCodeAgents = useMemo(() => {
    let list = directorate.agents.filter((a) => (a.type || '').toLowerCase() === 'no-code');
    if (selectedSubOrg !== 'all') {
      list = list.filter(
        (a) => (a.subOrganization || '').toLowerCase().trim() === selectedSubOrg.toLowerCase().trim()
      );
    }
    return list;
  }, [directorate.agents, selectedSubOrg]);

  const highCodeAgents = useMemo(() => {
    let list = directorate.agents.filter((a) => (a.type || '').toLowerCase() === 'high-code');
    if (selectedSubOrg !== 'all') {
      list = list.filter(
        (a) => (a.subOrganization || '').toLowerCase().trim() === selectedSubOrg.toLowerCase().trim()
      );
    }
    return list;
  }, [directorate.agents, selectedSubOrg]);

  // Match sample payload for selected journey, falling back to directorate default payload
  const fallbackPayloadKey = Object.keys(SAMPLE_PAYLOADS).find(
    (k) => SAMPLE_PAYLOADS[k].directorateId === directorate.id
  ) || 'tmf620-catalog';
  const fallbackPayloadObj = SAMPLE_PAYLOADS[fallbackPayloadKey];

  const samplePayloadObj = {
    title: selectedJourney?.samplePayload?.sourceSystem
      ? `${selectedJourney.name} (${selectedJourney.samplePayload.sourceSystem})`
      : (fallbackPayloadObj?.title || `${selectedJourney?.name || directorate.title} Sample Data`),
    content: selectedJourney?.samplePayload?.content || fallbackPayloadObj?.content || '',
    format: selectedJourney?.samplePayload?.format || fallbackPayloadObj?.format || 'json',
    tmfApi: (selectedJourney?.samplePayload as any)?.tmfApi || fallbackPayloadObj?.tmfApi,
  };

  const handleExportGeminiSpec = (agent: AgentSpec) => {
    const geminiSpec = {
      agentName: agent.name,
      agentId: agent.id,
      type: agent.type,
      complexity: agent.complexity,
      category: agent.category,
      systemInstruction: agent.systemPrompt || agent.promptTemplate,
      capabilities: agent.capabilities,
      dataSources: agent.dataSources,
      mcpTools: agent.mcpTools || [],
      tools: agent.tools || [],
      etomMapping: agent.etomMapping,
      odaMapping: agent.odaMapping,
      targetModel: "gemini-2.5-pro",
      framework: agent.adkFramework || "Declarative Prompt Builder",
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(geminiSpec, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${agent.id}_gemini_enterprise_spec.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full space-y-4 animate-fade-in">
      {/* Directorate Webpage Top Navigation Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#dadce0] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#1a73e8] text-white hover:bg-[#1557b0] text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Main Dashboard</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-semibold text-[#5f6368] flex-wrap">
            <button onClick={onClose} className="hover:text-[#1a73e8] transition-colors cursor-pointer">
              Main Dashboard
            </button>
            <span>/</span>
            <span className="px-2 py-0.5 rounded bg-[#e8f0fe] text-[#1a73e8] font-bold text-[11px] border border-[#aecbfa]">
              {directorate.acronym}
            </span>
            <span>/</span>
            <span className="text-[#202124] font-bold">{directorate.title} Page</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs flex-wrap">
          <span className="px-3 py-1 rounded-xl bg-[#f8f9fa] text-[#3c4043] font-bold border border-[#dadce0] text-xs">
            Leader: {directorate.leaderTitle}
          </span>
          <span className="px-3 py-1 rounded-xl bg-[#e6f4ea] text-[#137333] font-bold border border-[#ceead6] text-xs">
            {directorate.agents.length} Agents ({noCodeAgents.length} No-Code / {highCodeAgents.length} ADK)
          </span>
        </div>
      </div>

      {/* Main Directorate Web Page Body */}
      <div className="glass-modal w-full rounded-3xl border border-[#dadce0] shadow-sm overflow-hidden flex flex-col bg-white">
        {/* Top Directorate Header Bar */}
        <div className="p-6 border-b border-[#dadce0] bg-[#f8f9fa] relative">
          <button
            onClick={onClose}
            title="Close page and return to main dashboard"
            className="absolute top-5 right-5 p-2.5 rounded-xl bg-white border border-[#dadce0] text-[#5f6368] hover:text-[#202124] hover:bg-[#f1f3f4] transition-colors shadow-xs flex items-center gap-1 text-xs font-bold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#1a73e8]" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#e8f0fe] border border-[#aecbfa] rounded-2xl text-[#1a73e8] shrink-0 shadow-xs">
              <Layers className="w-8 h-8 text-[#1a73e8]" />
            </div>

            <div className="space-y-1 pr-8">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8] text-xs font-extrabold border border-[#aecbfa]">
                  {directorate.acronym}
                </span>
                <span className="text-xs text-[#3c4043] font-bold bg-white px-2.5 py-0.5 rounded-full border border-[#dadce0]">
                  {directorate.leaderTitle}
                </span>
              </div>
              <h2 className="text-2xl font-black text-[#202124] tracking-tight">{directorate.title}</h2>
              <p className="text-xs text-[#5f6368] max-w-3xl leading-relaxed font-medium">{directorate.description}</p>
              
              {/* Interactive Sub-Organizations & Functional Domains Selector */}
              {directorate.subOrganizations && directorate.subOrganizations.length > 0 && (
                <div className="pt-3 flex items-center gap-1.5 flex-wrap text-xs">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5f6368] flex items-center gap-1">
                    <Filter className="w-3 h-3 text-[#1a73e8]" /> Sub-Organization Domains:
                  </span>

                  <button
                    onClick={() => {
                      setSelectedSubOrg('all');
                      if (directorate.journeys.length > 0) {
                        setSelectedJourneyId(directorate.journeys[0].id);
                      }
                    }}
                    className={`px-3 py-1 rounded-full text-[10px] font-black transition-all flex items-center gap-1 cursor-pointer shadow-2xs ${
                      selectedSubOrg === 'all'
                        ? 'bg-[#1a73e8] text-white ring-2 ring-[#1a73e8]/30 border border-[#1a73e8]'
                        : 'bg-white text-[#5f6368] hover:text-[#202124] hover:bg-[#f1f3f4] border border-[#dadce0]'
                    }`}
                  >
                    <span>All Domains</span>
                    <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-bold ${selectedSubOrg === 'all' ? 'bg-white/20 text-white' : 'bg-[#e8f0fe] text-[#1a73e8]'}`}>
                      {directorate.journeys.length}
                    </span>
                  </button>

                  {directorate.subOrganizations.map((sub, i) => {
                    const isSelected = selectedSubOrg.toLowerCase().trim() === sub.toLowerCase().trim();
                    const count = directorate.journeys.filter(
                      (j) => (j.subOrganization || '').toLowerCase().trim() === sub.toLowerCase().trim()
                    ).length;

                    return (
                      <button
                        key={i}
                        onClick={() => {
                          setSelectedSubOrg(sub);
                          const matches = directorate.journeys.filter(
                            (j) => (j.subOrganization || '').toLowerCase().trim() === sub.toLowerCase().trim()
                          );
                          if (matches.length > 0) {
                            setSelectedJourneyId(matches[0].id);
                          }
                        }}
                        className={`px-3 py-1 rounded-full text-[10px] font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs ${
                          isSelected
                            ? 'bg-[#1e8e3e] text-white ring-2 ring-[#1e8e3e]/30 border border-[#1e8e3e]'
                            : 'bg-white text-[#3c4043] hover:text-[#1a73e8] hover:bg-[#e8f0fe] border border-[#dadce0]'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-[#1e8e3e]'}`} />
                        <span>{sub}</span>
                        <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-bold ${isSelected ? 'bg-white/20 text-white' : 'bg-[#e6f4ea] text-[#137333]'}`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Key Strategic Objectives & Tasks Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 pt-4 border-t border-[#dadce0] text-xs">
            <div className="bg-white p-3 rounded-xl border border-[#dadce0] shadow-xs">
              <span className="font-extrabold text-[#1a73e8] uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#f9ab00]" /> Key Strategic Objectives
              </span>
              <ul className="space-y-1">
                {directorate.keyObjectives.map((obj, i) => (
                  <li key={i} className="text-[#3c4043] font-medium flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1e8e3e] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-3 rounded-xl border border-[#dadce0] shadow-xs">
              <span className="font-extrabold text-[#1e8e3e] uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                <Workflow className="w-3.5 h-3.5 text-[#1e8e3e]" /> Operational Tasks & Execution
              </span>
              <ul className="space-y-1">
                {directorate.keyTasks.map((task, i) => (
                  <li key={i} className="text-[#3c4043] font-medium flex items-start gap-1.5">
                    <span className="text-[#f9ab00] font-bold">•</span>
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tab Switcher */}
          <div className="flex gap-2 mt-5 bg-[#f1f3f4] p-1.5 rounded-xl border border-[#dadce0] flex-wrap">
            <button
              onClick={() => setActiveTab('orgchart')}
              className={`flex-1 min-w-[140px] py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'orgchart'
                  ? 'bg-[#1a73e8] text-white shadow-xs'
                  : 'text-[#5f6368] hover:text-[#202124] hover:bg-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" /> Organization Diagram ({directorate.subOrganizations?.length || 3})
            </button>

            <button
              onClick={() => setActiveTab('journeys')}
              className={`flex-1 min-w-[140px] py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'journeys'
                  ? 'bg-[#1a73e8] text-white shadow-xs'
                  : 'text-[#5f6368] hover:text-[#202124] hover:bg-white'
              }`}
            >
              <Workflow className="w-3.5 h-3.5" /> Journey Inspector ({displayedJourneys.length})
            </button>

            <button
              onClick={() => setActiveTab('nocode')}
              className={`flex-1 min-w-[140px] py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'nocode'
                  ? 'bg-[#1e8e3e] text-white shadow-xs'
                  : 'text-[#5f6368] hover:text-[#202124] hover:bg-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" /> No-Code Prompts ({noCodeAgents.length})
            </button>

            <button
              onClick={() => setActiveTab('highcode')}
              className={`flex-1 min-w-[140px] py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'highcode'
                  ? 'bg-[#1a73e8] text-white shadow-xs'
                  : 'text-[#5f6368] hover:text-[#202124] hover:bg-white'
              }`}
            >
              <Code className="w-3.5 h-3.5" /> Google ADK Agents ({highCodeAgents.length})
            </button>
          </div>
        </div>

        {/* Tab Content Section */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 bg-[#f8f9fa]">
          {/* TAB 1: ORGANIZATION DIAGRAM */}
          {activeTab === 'orgchart' && (
            <div className="space-y-4">
              <OrgChartDiagramView
                directorate={directorate}
                selectedSubOrg={selectedSubOrg}
                onSelectSubOrg={(sub) => {
                  setSelectedSubOrg(sub);
                  setActiveTab('journeys');
                }}
                onSelectJourney={(jId) => {
                  setSelectedJourneyId(jId);
                  setActiveTab('journeys');
                }}
                onOpenAdkCode={onOpenAdkCode}
              />
            </div>
          )}

          {/* TAB 2: OPERATING JOURNEYS & PROCESS STEP INSPECTOR */}
          {activeTab === 'journeys' && (
            <div className="space-y-4">
              {selectedJourney && (
                <div className="bg-white p-5 rounded-2xl border border-[#dadce0] space-y-4 shadow-xs">
                  {/* Journey Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#dadce0] pb-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#1a73e8] font-bold block">
                        Process Journey Blueprint & Step Inspector
                      </span>
                      <h3 className="text-lg font-bold text-[#202124]">{selectedJourney.name}</h3>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {displayedJourneys.length > 1 && (
                        <div className="flex bg-[#f1f3f4] p-1 rounded-lg border border-[#dadce0] flex-wrap gap-1">
                          {displayedJourneys.map((j) => {
                            const isNoCodeJourney = journeyHasNoCodeStep(j, directorate);
                            return (
                              <button
                                key={j.id}
                                onClick={() => setSelectedJourneyId(j.id)}
                                className={`px-2.5 py-1 rounded text-[10px] font-bold transition-all flex items-center gap-1 ${
                                  selectedJourneyId === j.id
                                    ? 'bg-[#e8f0fe] text-[#1a73e8] border border-[#aecbfa]'
                                    : 'text-[#5f6368] hover:text-[#202124]'
                                }`}
                              >
                                {isNoCodeJourney && <Zap className="w-2.5 h-2.5 text-[#1e8e3e]" />}
                                {j.title || j.name}
                              </button>
                            );
                          })}
                        </div>
                      )}
                      {selectedJourney.etomDomain && (
                        <span className="px-2.5 py-1 rounded-lg bg-[#e6f4ea] text-[#137333] border border-[#ceead6] text-[10px] font-bold flex items-center gap-1">
                          <Network className="w-3 h-3 text-[#1e8e3e]" /> {selectedJourney.etomDomain}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Enhanced Detailed Purpose & Strategic Objective Box */}
                  <div className="bg-[#f8f9fa] p-4.5 rounded-2xl border border-[#dadce0] space-y-3 shadow-2xs">
                    <div className="flex items-center justify-between border-b border-[#dadce0] pb-2">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#1a73e8]" />
                        <span className="text-xs font-black uppercase tracking-wider text-[#1a73e8]">
                          Process Journey Purpose & Strategic Objective
                        </span>
                      </div>
                      <span className="text-[10px] font-bold bg-[#e8f0fe] text-[#1a73e8] px-2.5 py-0.5 rounded-full border border-[#aecbfa]">
                        {selectedJourney.code || selectedJourney.id}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      {/* Detailed Purpose & Operational Scope */}
                      <div className="md:col-span-2 bg-white p-3.5 rounded-xl border border-[#dadce0] space-y-1.5 shadow-2xs">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1a73e8] block flex items-center gap-1">
                          <Target className="w-3.5 h-3.5 text-[#1a73e8]" /> Detailed Purpose & Operational Scope
                        </span>
                        <p className="text-xs text-[#202124] leading-relaxed font-medium">
                          {selectedJourney.description || 'Executes autonomous orchestration across core telco systems to achieve zero-touch operational excellence.'}
                        </p>
                      </div>

                      {/* Strategic Business Objective */}
                      <div className="bg-white p-3.5 rounded-xl border border-[#dadce0] space-y-1.5 shadow-2xs">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#137333] block flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1e8e3e]" /> Strategic Business Objective
                        </span>
                        <p className="text-xs text-[#3c4043] leading-relaxed font-semibold">
                          {selectedJourney.objective || 'Eliminate manual friction, accelerate resolution time, and optimize subscriber experience.'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Business Impact Telemetry & 4-Card ROI Metrics Banner */}
                  {selectedJourney && (() => {
                    const impact = selectedJourney.businessImpactMetrics || selectedJourney.businessImpact || {
                      mttrReductionPercent: 45,
                      opexSavingsUSD: 250000,
                      churnReductionPercent: 3.5,
                      csatUpliftPoints: 12.5,
                    };

                    const mttrVal = impact.mttrReductionPercent !== undefined 
                      ? `-${impact.mttrReductionPercent}%` 
                      : (impact.mttrReduction || '-45%');

                    const opexVal = impact.opexSavingsUSD !== undefined 
                      ? `$${impact.opexSavingsUSD.toLocaleString()}` 
                      : (impact.opexSavings || '$250,000');

                    const churnVal = impact.churnReductionPercent !== undefined 
                      ? `-${impact.churnReductionPercent}%` 
                      : (impact.churnReduction || '-3.5%');

                    const csatVal = impact.csatUpliftPoints !== undefined 
                      ? `+${impact.csatUpliftPoints} pts` 
                      : (impact.csatUplift || '+12.5 pts');

                    return (
                      <div className="bg-gradient-to-r from-blue-50/80 via-indigo-50/50 to-purple-50/50 p-4.5 rounded-2xl border border-blue-200/80 space-y-3 shadow-xs">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-[#1a73e8]" />
                            <span className="text-xs font-black uppercase tracking-wider text-[#1a73e8]">
                              Business Impact Telemetry & ROI Metrics
                            </span>
                          </div>
                          <span className="text-[10px] bg-blue-100/80 text-blue-800 font-extrabold px-2.5 py-0.5 rounded-full border border-blue-200">
                            Domain Authentic Telemetry
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {/* Card 1: MTTR Reduction */}
                          <div className="bg-white p-3.5 rounded-xl border border-blue-200 shadow-2xs space-y-1">
                            <span className="text-[10px] font-extrabold text-blue-700 uppercase tracking-wider flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-blue-600" /> MTTR Reduction
                            </span>
                            <span className="text-lg font-black text-blue-950 block">{mttrVal}</span>
                            <span className="text-[9px] text-[#5f6368] font-medium block">Mean Time to Resolve</span>
                          </div>

                          {/* Card 2: OPEX Savings */}
                          <div className="bg-white p-3.5 rounded-xl border border-emerald-200 shadow-2xs space-y-1">
                            <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
                              <DollarSign className="w-3.5 h-3.5 text-emerald-600" /> OPEX Savings
                            </span>
                            <span className="text-lg font-black text-emerald-950 block">{opexVal}</span>
                            <span className="text-[9px] text-[#5f6368] font-medium block">Annual Operating Expense</span>
                          </div>

                          {/* Card 3: Churn Reduction */}
                          <div className="bg-white p-3.5 rounded-xl border border-purple-200 shadow-2xs space-y-1">
                            <span className="text-[10px] font-extrabold text-purple-700 uppercase tracking-wider flex items-center gap-1">
                              <ShieldCheck className="w-3.5 h-3.5 text-purple-600" /> Churn Reduction
                            </span>
                            <span className="text-lg font-black text-purple-950 block">{churnVal}</span>
                            <span className="text-[9px] text-[#5f6368] font-medium block">Subscriber Retention</span>
                          </div>

                          {/* Card 4: CSAT Uplift */}
                          <div className="bg-white p-3.5 rounded-xl border border-amber-200 shadow-2xs space-y-1">
                            <span className="text-[10px] font-extrabold text-amber-800 uppercase tracking-wider flex items-center gap-1">
                              <Smile className="w-3.5 h-3.5 text-amber-600" /> CSAT Uplift
                            </span>
                            <span className="text-lg font-black text-amber-950 block">{csatVal}</span>
                            <span className="text-[9px] text-[#5f6368] font-medium block">Customer Satisfaction Score</span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* As-Is Typical Process vs To-Be Agentic Process Comparison View */}
                  <JourneyComparisonView journey={selectedJourney} />

                  {/* Interactive Sequence of Execution Process Diagram & Step Inspector */}
                  <ProcessDiagramView
                    journey={selectedJourney}
                    directorate={directorate}
                    onOpenAdkCode={onOpenAdkCode}
                    onOpenArchitectureDiagram={(agent) => setSelectedArchitectureAgent(agent)}
                  />

                  {/* Collapsible Sample Data Section for selected journey */}
                  <div className="pt-2">
                    <div className="bg-white rounded-2xl border border-[#dadce0] overflow-hidden shadow-2xs">
                      <button
                        type="button"
                        onClick={() => setIsSampleDataOpen((prev) => !prev)}
                        aria-expanded={isSampleDataOpen}
                        className={`w-full px-4 py-3 bg-[#f8f9fa] hover:bg-[#f1f3f4] transition-all flex items-center justify-between gap-3 text-left ${
                          isSampleDataOpen ? 'border-b border-[#dadce0]' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="p-1.5 rounded-lg bg-[#e8f0fe] text-[#1a73e8] shrink-0">
                            <Database className="w-4 h-4 text-[#1a73e8]" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-[#202124] uppercase tracking-wider">
                                Sample Data
                              </span>
                              <span className="text-[10px] text-[#5f6368] font-semibold bg-[#e8eaed] px-2 py-0.5 rounded-md">
                                {isSampleDataOpen ? 'Click to collapse' : 'Click to expand'}
                              </span>
                            </div>
                            <span className="text-[11px] text-[#5f6368] font-medium block truncate">
                              {samplePayloadObj.title} {samplePayloadObj.tmfApi ? `• ${samplePayloadObj.tmfApi}` : ''}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {selectedJourney?.csvDataset && (
                            <span className="px-2 py-0.5 rounded-md bg-[#e6f4ea] text-[#137333] text-[10px] font-bold border border-[#ceead6]">
                              {selectedJourney.csvDataset.tables ? `${selectedJourney.csvDataset.tables.length} Tables` : 'CSV Grid'}
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded-md bg-[#f1f3f4] text-[#5f6368] text-[10px] uppercase font-bold border border-[#dadce0]">
                            {samplePayloadObj.format}
                          </span>
                          <div className={`p-1.5 rounded-lg bg-white border border-[#dadce0] text-[#1a73e8] shadow-2xs transition-transform duration-200 ${isSampleDataOpen ? 'rotate-180' : ''}`}>
                            <ChevronDown className="w-4 h-4" />
                          </div>
                        </div>
                      </button>

                      {isSampleDataOpen && (
                        <div className="p-3 bg-white">
                          <PayloadViewer
                            title={samplePayloadObj.title}
                            payload={samplePayloadObj.content}
                            format={samplePayloadObj.format}
                            tmfApi={samplePayloadObj.tmfApi}
                            dataset={selectedJourney?.csvDataset}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: NO-CODE AGENTS & GEMINI ENTERPRISE STEP-BY-STEP SETUP GUIDE */}
          {activeTab === 'nocode' && (
            <div className="grid grid-cols-1 gap-6">
              {noCodeAgents.map((agent) => {
                const currentStep = activeNoCodeStep[agent.id] || 1;
                const promptText = agent.geminiPromptSpec?.systemInstruction || agent.promptTemplate || agent.systemPrompt || '';
                const dataSourcesList = agent.dataSources || agent.geminiPromptSpec?.dataSourceBindings || [];
                const mcpToolsList = agent.mcpTools || [];
                const capabilitiesList = agent.capabilities || agent.geminiPromptSpec?.capabilities || [];
                const triggerMode = determineTriggerMode(agent, true);
                const triggerBadge = getTriggerBadgeConfig(triggerMode);

                return (
                  <div
                    key={agent.id}
                    className="bg-white p-6 rounded-3xl border border-[#dadce0] space-y-5 shadow-xs"
                  >
                    {/* Header & Agent Profile Summary */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#dadce0] pb-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] text-[10px] font-bold border border-[#ceead6] flex items-center gap-1">
                            <Zap className="w-3 h-3 text-[#1e8e3e]" /> No-Code Agent
                          </span>
                          <span className={`text-[10px] ${triggerBadge.textClass} ${triggerBadge.bgClass} px-2.5 py-0.5 rounded-full font-bold border ${triggerBadge.borderClass}`}>
                            {triggerBadge.label}
                          </span>
                          <span className="text-[10px] text-[#3c4043] bg-[#f1f3f4] px-2.5 py-0.5 rounded font-bold border border-[#dadce0]">
                            {agent.category}
                          </span>
                          <span className="text-[10px] text-[#1a73e8] bg-[#e8f0fe] px-2.5 py-0.5 rounded font-bold border border-[#aecbfa]">
                            Gemini Enterprise App
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-[#202124]">{agent.name}</h3>
                        <p className="text-xs text-[#5f6368] font-medium leading-relaxed">{agent.description}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 flex-wrap">
                                                <button
                          onClick={() => setSelectedArchitectureAgent(agent)}
                          className="px-3.5 py-1.5 rounded-xl bg-[#e6f4ea] text-[#137333] hover:bg-[#ceead6] text-xs font-bold flex items-center gap-1.5 transition-all border border-[#ceead6] shadow-2xs"
                        >
                          <Network className="w-3.5 h-3.5 text-[#1e8e3e]" /> Architecture Diagram
                        </button>

                        <button
                          onClick={() => handleCopyFullSetupSpec(agent)}
                          className="px-3.5 py-1.5 rounded-xl bg-[#137333] text-white hover:bg-[#0d5223] text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
                        >
                          {copiedItem === `${agent.id}_full_spec` ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Copied Full Setup Spec
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" /> Copy Full Setup Spec
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => handleExportGeminiSpec(agent)}
                          className="px-3.5 py-1.5 rounded-xl bg-[#f1f3f4] text-[#3c4043] hover:bg-[#e8eaed] text-xs font-bold flex items-center gap-1.5 transition-all border border-[#dadce0]"
                        >
                          <Download className="w-3.5 h-3.5 text-[#1a73e8]" /> Export Spec JSON
                        </button>
                      </div>
                    </div>

                    {/* Step Navigation Bar */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-[#202124]">
                        <span className="flex items-center gap-1.5 text-[#1a73e8] uppercase text-[10px] tracking-wider">
                          <Sparkles className="w-3.5 h-3.5 text-[#f9ab00]" /> Gemini Enterprise App Interactive Setup Guide
                        </span>
                        <span className="text-[10px] text-[#5f6368]">Step {currentStep} of 5</span>
                      </div>

                      <div className="grid grid-cols-5 gap-1.5 bg-[#f1f3f4] p-1.5 rounded-2xl border border-[#dadce0]">
                        {[
                          { step: 1, label: '1. Identity' },
                          { step: 2, label: '2. System Prompt' },
                          { step: 3, label: '3. Capabilities' },
                          { step: 4, label: '4. Data Sources' },
                          { step: 5, label: '5. MCP Tools' },
                        ].map((s) => (
                          <button
                            key={s.step}
                            onClick={() =>
                              setActiveNoCodeStep((prev) => ({ ...prev, [agent.id]: s.step }))
                            }
                            className={`py-2 px-1 rounded-xl text-[10px] font-bold transition-all text-center flex items-center justify-center gap-1 ${
                              currentStep === s.step
                                ? 'bg-[#137333] text-white shadow-xs'
                                : 'text-[#5f6368] hover:bg-white hover:text-[#202124]'
                            }`}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Step Content Container */}
                    <div className="bg-[#f8f9fa] p-5 rounded-2xl border border-[#dadce0] space-y-4 shadow-inner">
                      {/* Step 1: Agent Identity & Profile */}
                      {currentStep === 1 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between border-b border-[#dadce0] pb-2">
                            <h4 className="text-xs font-bold text-[#202124] flex items-center gap-1.5">
                              <FileText className="w-4 h-4 text-[#1a73e8]" /> Step 1: Agent Identity & Profile Configuration
                            </h4>
                            <button
                              onClick={() => handleCopyText(`Agent Name: ${agent.name}\nCategory: ${agent.category}\nRole: ${agent.role || 'Telecom Automation Specialist'}\nDescription: ${agent.description}`, `${agent.id}_identity`)}
                              className="text-[10px] font-bold text-[#1a73e8] hover:text-[#1557b0] bg-white px-2.5 py-1 rounded-lg border border-[#aecbfa] flex items-center gap-1 shadow-2xs"
                            >
                              {copiedItem === `${agent.id}_identity` ? (
                                <>
                                  <Check className="w-3 h-3 text-[#1e8e3e]" /> Copied Identity!
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" /> Copy Identity
                                </>
                              )}
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            <div className="bg-white p-3 rounded-xl border border-[#dadce0] space-y-1">
                              <span className="text-[10px] text-[#5f6368] font-bold uppercase tracking-wider block">Agent Name</span>
                              <span className="font-bold text-[#202124] block">{agent.name}</span>
                            </div>

                            <div className="bg-white p-3 rounded-xl border border-[#dadce0] space-y-1">
                              <span className="text-[10px] text-[#5f6368] font-bold uppercase tracking-wider block">Role / Category</span>
                              <span className="font-bold text-[#137333] block">{agent.role || agent.category}</span>
                            </div>
                          </div>

                          <div className="bg-white p-3.5 rounded-xl border border-[#dadce0] space-y-1 text-xs">
                            <span className="text-[10px] text-[#5f6368] font-bold uppercase tracking-wider block">System Description & Purpose</span>
                            <p className="text-[#3c4043] font-medium leading-relaxed">{agent.description}</p>
                          </div>

                          {agent.etomMapping && (
                            <div className="bg-[#e6f4ea] p-3 rounded-xl border border-[#ceead6] text-xs flex items-center justify-between text-[#137333]">
                              <span className="font-bold">TM Forum eTOM: {agent.etomMapping}</span>
                              {agent.odaMapping && <span className="font-bold text-[10px] bg-white px-2 py-0.5 rounded border border-[#dadce0]">{agent.odaMapping}</span>}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Step 2: System Instructions & Persona */}
                      {currentStep === 2 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between border-b border-[#dadce0] pb-2">
                            <h4 className="text-xs font-bold text-[#202124] flex items-center gap-1.5">
                              <Sparkles className="w-4 h-4 text-[#f9ab00]" /> Step 2: System Instructions & Prompt Specification
                            </h4>
                            <button
                              onClick={() => handleCopyText(promptText, `${agent.id}_prompt`)}
                              className="text-[10px] font-bold text-[#137333] hover:text-[#0d5223] bg-white px-2.5 py-1 rounded-lg border border-[#ceead6] flex items-center gap-1 shadow-2xs"
                            >
                              {copiedItem === `${agent.id}_prompt` ? (
                                <>
                                  <Check className="w-3 h-3 text-[#1e8e3e]" /> Copied System Prompt!
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3 text-[#1e8e3e]" /> Copy System Prompt
                                </>
                              )}
                            </button>
                          </div>

                          <div className="bg-white p-4 rounded-xl border border-[#dadce0] space-y-2">
                            <span className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block">
                              Gemini System Instruction Prompt:
                            </span>
                            <p className="text-xs font-mono text-[#137333] leading-relaxed font-semibold bg-[#f8f9fa] p-3 rounded-lg border border-[#dadce0] whitespace-pre-wrap">
                              {promptText || 'No system instruction defined.'}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Step 3: Model Target & Capabilities */}
                      {currentStep === 3 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between border-b border-[#dadce0] pb-2">
                            <h4 className="text-xs font-bold text-[#202124] flex items-center gap-1.5">
                              <Zap className="w-4 h-4 text-[#1a73e8]" /> Step 3: Model Target & Capabilities Configuration
                            </h4>
                            <button
                              onClick={() => handleCopyText(capabilitiesList.join(', '), `${agent.id}_caps`)}
                              className="text-[10px] font-bold text-[#1a73e8] hover:text-[#1557b0] bg-white px-2.5 py-1 rounded-lg border border-[#aecbfa] flex items-center gap-1 shadow-2xs"
                            >
                              {copiedItem === `${agent.id}_caps` ? (
                                <>
                                  <Check className="w-3 h-3 text-[#1e8e3e]" /> Copied Capabilities!
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" /> Copy Capabilities
                                </>
                              )}
                            </button>
                          </div>

                          <div className="bg-white p-3.5 rounded-xl border border-[#dadce0] space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block">
                                Recommended Reasoning Model:
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8] text-[10px] font-bold border border-[#aecbfa]">
                                gemini-2.5-pro
                              </span>
                            </div>

                            <div>
                              <span className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block mb-1.5">
                                Active Agent Capabilities ({capabilitiesList.length}):
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {capabilitiesList.map((cap, i) => (
                                  <span key={i} className="px-2.5 py-1 rounded-lg bg-[#f1f3f4] text-[#3c4043] border border-[#dadce0] text-[10px] font-bold">
                                    {cap}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Step 4: Enterprise Data Sources */}
                      {currentStep === 4 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between border-b border-[#dadce0] pb-2">
                            <h4 className="text-xs font-bold text-[#202124] flex items-center gap-1.5">
                              <Database className="w-4 h-4 text-[#1a73e8]" /> Step 4: Enterprise Data Sources & Grounding Bindings
                            </h4>
                            <button
                              onClick={() => handleCopyText(dataSourcesList.join(', '), `${agent.id}_ds`)}
                              className="text-[10px] font-bold text-[#1a73e8] hover:text-[#1557b0] bg-white px-2.5 py-1 rounded-lg border border-[#aecbfa] flex items-center gap-1 shadow-2xs"
                            >
                              {copiedItem === `${agent.id}_ds` ? (
                                <>
                                  <Check className="w-3 h-3 text-[#1e8e3e]" /> Copied Data Sources!
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" /> Copy Data Sources
                                </>
                              )}
                            </button>
                          </div>

                          <div className="bg-white p-4 rounded-xl border border-[#dadce0] space-y-3">
                            <span className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block">
                              Approved Data Source Connections:
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {dataSourcesList.map((ds, i) => (
                                <div key={i} className="p-2.5 rounded-lg bg-[#e8f0fe] border border-[#aecbfa] text-xs font-bold text-[#1a73e8] flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <ShieldCheck className="w-3.5 h-3.5 text-[#1a73e8] shrink-0" />
                                    <span>{ds}</span>
                                  </div>
                                  <button
                                    onClick={() => handleCopyText(ds, `${agent.id}_ds_${i}`)}
                                    className="text-[9px] font-bold text-[#1a73e8] hover:underline bg-white px-1.5 py-0.5 rounded border border-[#aecbfa]"
                                  >
                                    {copiedItem === `${agent.id}_ds_${i}` ? 'Copied' : 'Copy'}
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Step 5: MCP Tool Configuration */}
                      {currentStep === 5 && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between border-b border-[#dadce0] pb-2">
                            <h4 className="text-xs font-bold text-[#202124] flex items-center gap-1.5">
                              <Wrench className="w-4 h-4 text-purple-700" /> Step 5: Model Context Protocol (MCP) Tool Configuration
                            </h4>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleCopyText(mcpToolsList.join(', '), `${agent.id}_mcp`)}
                                className="text-[10px] font-bold text-purple-800 hover:text-purple-900 bg-white px-2.5 py-1 rounded-lg border border-purple-200 flex items-center gap-1 shadow-2xs"
                              >
                                {copiedItem === `${agent.id}_mcp` ? (
                                  <>
                                    <Check className="w-3 h-3 text-purple-700" /> Copied MCP Config!
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3 text-purple-700" /> Copy MCP Configuration
                                  </>
                                )}
                              </button>

                              <button
                                onClick={() => handleCopyFullSetupSpec(agent)}
                                className="text-[10px] font-bold text-white bg-[#137333] hover:bg-[#0d5223] px-3 py-1 rounded-lg transition-all flex items-center gap-1 shadow-2xs"
                              >
                                {copiedItem === `${agent.id}_full_spec` ? (
                                  <>
                                    <Check className="w-3 h-3 text-white" /> Copied Full Spec!
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" /> Copy Full Setup Spec
                                  </>
                                )}
                              </button>
                            </div>
                          </div>

                          <div className="bg-white p-4 rounded-xl border border-[#dadce0] space-y-3">
                            <span className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block">
                              Bound MCP Tool Endpoints ({mcpToolsList.length}):
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {mcpToolsList.map((tool, i) => (
                                <div
                                  key={i}
                                  className="p-2.5 rounded-xl bg-purple-50 text-purple-800 border border-purple-200 text-xs font-bold shadow-2xs flex items-center justify-between"
                                >
                                  <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-purple-600"></span>
                                    <span>{tool}</span>
                                  </div>
                                  <button
                                    onClick={() => handleCopyText(tool, `${agent.id}_mcp_tool_${i}`)}
                                    className="text-[9px] font-bold text-purple-800 hover:underline bg-white px-2 py-0.5 rounded border border-purple-200"
                                  >
                                    {copiedItem === `${agent.id}_mcp_tool_${i}` ? 'Copied' : 'Copy Tool'}
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="bg-white p-4 rounded-xl border border-[#dadce0] space-y-2 text-xs font-medium">
                            <span className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block">
                              Gemini Enterprise App Configuration Checklist:
                            </span>
                            {[
                              '1. Configure Agent Name, Identity & Category in Gemini Enterprise Admin console.',
                              '2. Paste Gemini System Instructions prompt spec into Agent Configuration.',
                              '3. Authenticate and bind Enterprise Data Sources (OneDrive, Teams, BigQuery, Salesforce, Confluence, Jira).',
                              '4. Register Model Context Protocol (MCP) tool endpoints and verify JSON schemas.',
                              '5. Run test execution checklist & publish agent to enterprise workspace.'
                            ].map((item, idx) => (
                              <div key={idx} className="flex items-start gap-2.5 p-2 rounded-lg bg-[#f8f9fa] border border-[#dadce0]">
                                <CheckCircle2 className="w-4 h-4 text-[#1e8e3e] shrink-0 mt-0.5" />
                                <span className="text-[#3c4043] font-semibold">{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Step Footer Controls */}
                    <div className="flex items-center justify-between pt-2 border-t border-[#dadce0]">
                      <button
                        disabled={currentStep === 1}
                        onClick={() =>
                          setActiveNoCodeStep((prev) => ({ ...prev, [agent.id]: Math.max(1, currentStep - 1) }))
                        }
                        className="px-3 py-1.5 rounded-xl bg-white border border-[#dadce0] text-xs font-bold text-[#3c4043] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#f1f3f4]"
                      >
                        ← Previous Step
                      </button>

                      <span className="text-[10px] font-bold text-[#5f6368]">
                        Gemini Enterprise Configuration Wizard
                      </span>

                      <button
                        disabled={currentStep === 5}
                        onClick={() =>
                          setActiveNoCodeStep((prev) => ({ ...prev, [agent.id]: Math.min(5, currentStep + 1) }))
                        }
                        className="px-3.5 py-1.5 rounded-xl bg-[#137333] hover:bg-[#0d5223] text-white text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1"
                      >
                        Next Step →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: HIGH-CODE GOOGLE ADK AGENTS */}
          {activeTab === 'highcode' && (
            <div className="grid grid-cols-1 gap-4">
              {highCodeAgents.map((agent) => {
                const triggerMode = determineTriggerMode(agent, false);
                const triggerBadge = getTriggerBadgeConfig(triggerMode);

                return (
                <div
                  key={agent.id}
                  className="bg-white p-5 rounded-2xl border border-[#dadce0] space-y-4 shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#dadce0] pb-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8] text-[10px] font-bold border border-[#aecbfa] flex items-center gap-1">
                          <Code className="w-3 h-3 text-[#1a73e8]" /> {agent.adkFramework || 'Google ADK (Python)'}
                        </span>
                        <span className={`text-[10px] ${triggerBadge.textClass} ${triggerBadge.bgClass} px-2.5 py-0.5 rounded-full font-bold border ${triggerBadge.borderClass}`}>
                          {triggerBadge.label}
                        </span>
                        <span className="text-[10px] text-[#1a73e8] bg-[#e8f0fe] px-2 py-0.5 rounded border border-[#aecbfa] font-bold">
                          Complexity: {agent.complexity}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#202124]">{agent.name}</h3>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                                            <button
                        onClick={() => setSelectedArchitectureAgent(agent)}
                        className="px-3 py-1.5 rounded-xl bg-[#e8f0fe] text-[#1a73e8] hover:bg-[#d2e3fc] text-xs font-bold flex items-center gap-1.5 transition-all border border-[#aecbfa] shadow-2xs"
                      >
                        <Network className="w-3.5 h-3.5 text-[#1a73e8]" /> Architecture Diagram
                      </button>

                      <button
                        onClick={() => handleDownloadAgentPy(agent)}
                        className="px-3 py-1.5 rounded-xl bg-white border border-[#dadce0] text-[#3c4043] hover:text-[#202124] hover:bg-[#f1f3f4] text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
                      >
                        <Download className="w-3.5 h-3.5 text-[#1a73e8]" /> Save .py Source
                      </button>

                      <button
                        onClick={() => handleExportGeminiSpec(agent)}
                        className="px-3 py-1.5 rounded-xl bg-[#f1f3f4] text-[#3c4043] hover:bg-[#e8eaed] text-xs font-bold flex items-center gap-1.5 transition-all border border-[#dadce0]"
                      >
                        <Download className="w-3.5 h-3.5 text-[#1a73e8]" /> Export Spec
                      </button>

                      <button
                        onClick={() => onOpenAdkCode(agent.pythonCode || agent.adkCodeTemplate?.code || '', agent.name, agent)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
                      >
                        <Code className="w-3.5 h-3.5" /> Inspect ADK Code & Graph
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-[#5f6368] leading-relaxed font-medium">{agent.description}</p>

                  {/* System Instruction & Tools */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="bg-[#f8f9fa] p-3.5 rounded-xl border border-[#dadce0] space-y-1">
                      <span className="text-[10px] text-[#1a73e8] font-bold uppercase tracking-wider block mb-1">
                        System Instruction
                      </span>
                      <p className="text-[#3c4043] text-[11px] leading-relaxed font-medium">{agent.systemPrompt}</p>
                    </div>

                    <div className="bg-[#f8f9fa] p-3.5 rounded-xl border border-[#dadce0] space-y-1">
                      <span className="text-[10px] text-[#1a73e8] font-bold uppercase tracking-wider block mb-1">
                        Google ADK Tools & OpenAPI Function Calls
                      </span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {agent.tools?.map((tool, i) => (
                          <span key={i} className="px-2 py-1 rounded bg-white text-[#1a73e8] font-mono text-[10px] border border-[#aecbfa] font-bold">
                            {tool.endsWith('()') ? tool : `${tool}()`}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* eTOM / ODA Mapping if present */}
                  {agent.etomMapping && (
                    <div className="p-3 bg-[#e6f4ea] border border-[#ceead6] rounded-xl text-xs flex items-center justify-between text-[#137333]">
                      <div className="flex items-center gap-2">
                        <Network className="w-4 h-4 text-[#1e8e3e] shrink-0" />
                        <div>
                          <strong className="text-[#202124]">TM Forum eTOM Alignment:</strong> {agent.etomMapping}
                        </div>
                      </div>
                      {agent.odaMapping && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white text-[#3c4043] border border-[#dadce0] font-bold">
                          {agent.odaMapping}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      {selectedArchitectureAgent && (
        <AgentArchitectureDiagramModal
          agent={selectedArchitectureAgent}
          directorate={directorate}
          onClose={() => setSelectedArchitectureAgent(null)}
          onOpenAdkCode={onOpenAdkCode}
        />
      )}
    </div>
  );
};
