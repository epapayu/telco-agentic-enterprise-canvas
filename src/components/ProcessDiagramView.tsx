import React, { useState } from 'react';
import type { OperatingJourney, Directorate, AgentSpec, JourneyStep } from '../data/telcoData';
import { TELCO_DIRECTORATES } from '../data/telcoData';
import { determineTriggerMode, getTriggerBadgeConfig } from '../utils/agentDiagramUtils';
import { 
  Workflow, Zap, Code, Sparkles, ChevronRight, 
  ArrowRight, Network, ChevronLeft
} from 'lucide-react';

interface ProcessDiagramViewProps {
  journey: OperatingJourney;
  directorate: Directorate;
  onOpenAdkCode: (code: string, agentName: string, agentSpec?: AgentSpec) => void;
  onOpenArchitectureDiagram?: (agent: AgentSpec) => void;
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

export const ProcessDiagramView: React.FC<ProcessDiagramViewProps> = ({
  journey,
  directorate,
  onOpenAdkCode,
  onOpenArchitectureDiagram,
}) => {
  const [selectedStepNumber, setSelectedStepNumber] = useState<number>(1);
  const [expandedGeminiSpec, setExpandedGeminiSpec] = useState<boolean>(false);

  const selectedStep: JourneyStep = 
    journey.steps.find((s) => s.stepNumber === selectedStepNumber) ||
    journey.steps[0];

  const selectedAgentSpec = resolveAgentSpec(directorate, selectedStep?.agentInvolved);
  const isNoCodeAgent = selectedAgentSpec
    ? (selectedAgentSpec.type || '').toLowerCase() === 'no-code'
    : (selectedStep?.agentInvolved || '').toLowerCase().includes('nocode');

  const handlePrevStep = () => {
    if (selectedStepNumber > 1) {
      setSelectedStepNumber(selectedStepNumber - 1);
      setExpandedGeminiSpec(false);
    }
  };

  const handleNextStep = () => {
    if (selectedStepNumber < journey.steps.length) {
      setSelectedStepNumber(selectedStepNumber + 1);
      setExpandedGeminiSpec(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* SECTION HEADER & CONTROL BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#dadce0] pb-3">
        <div className="flex items-center gap-2">
          <Workflow className="w-5 h-5 text-[#1a73e8]" />
          <h3 className="text-sm font-bold text-[#202124] uppercase tracking-wider">
            Process Execution Sequence Diagram & Step Inspector
          </h3>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-[10px] text-[#5f6368] font-bold bg-[#f1f3f4] px-2.5 py-1 rounded-lg border border-[#dadce0]">
            Click any step box in diagram to inspect details
          </span>
          <span className="text-[10px] text-[#137333] font-bold bg-[#e6f4ea] px-2.5 py-1 rounded-lg border border-[#ceead6]">
            {journey.steps.length} Sequence Steps
          </span>
        </div>
      </div>

      {/* PROCESS DIAGRAM VISUALIZATION (FLOWCHART NODES & CONNECTORS) */}
      <div className="bg-white p-5 rounded-2xl border border-[#dadce0] shadow-xs space-y-4 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[700px] gap-2 pb-2">
          {journey.steps.map((step, idx) => {
            const isSelected = step.stepNumber === selectedStepNumber;
            const agentSpec = resolveAgentSpec(directorate, step.agentInvolved);
            const isStepNoCode = agentSpec
              ? (agentSpec.type || '').toLowerCase() === 'no-code'
              : (step.agentInvolved || '').toLowerCase().includes('nocode');

            return (
              <React.Fragment key={step.stepNumber}>
                {/* STEP NODE BOX */}
                <div
                  onClick={() => {
                    setSelectedStepNumber(step.stepNumber);
                    setExpandedGeminiSpec(false);
                  }}
                  className={`flex-1 min-w-[170px] max-w-[240px] p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 relative group flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#e8f0fe]/40 border-[#1a73e8] shadow-md ring-2 ring-[#aecbfa]/80 scale-[1.02]'
                      : 'bg-[#f8f9fa] border-[#dadce0] hover:border-[#1a73e8]/60 hover:bg-white shadow-2xs'
                  }`}
                >
                  {/* Step Header: Step Number & Actor Pill */}
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span
                      className={`w-6 h-6 rounded-full font-extrabold text-[11px] flex items-center justify-center border ${
                        isSelected
                          ? 'bg-[#1a73e8] text-white border-[#1557b0]'
                          : 'bg-white text-[#1a73e8] border-[#aecbfa]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>

                    <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-white text-[#3c4043] border border-[#dadce0] truncate max-w-[100px]">
                      {step.actor}
                    </span>
                  </div>

                  {/* Step Title */}
                  <h4 className="text-xs font-bold text-[#202124] leading-tight line-clamp-2 mb-2 group-hover:text-[#1a73e8] transition-colors">
                    {step.name}
                  </h4>

                  {/* System Involved Badge */}
                  <p className="text-[10px] font-mono text-[#5f6368] truncate mb-2">
                    {step.systemInvolved || 'Telco Core API'}
                  </p>

                  {/* Agent Tag Pill */}
                  <div className="pt-2 border-t border-[#dadce0]/60 flex items-center justify-between">
                    {step.agentInvolved ? (
                      isStepNoCode ? (
                        <span className="text-[9px] font-bold bg-[#e6f4ea] text-[#137333] px-2 py-0.5 rounded border border-[#ceead6] flex items-center gap-1">
                          <Zap className="w-2.5 h-2.5 text-[#1e8e3e]" /> No-Code
                        </span>
                      ) : (
                        <span className="text-[9px] font-bold bg-[#e8f0fe] text-[#1a73e8] px-2 py-0.5 rounded border border-[#aecbfa] flex items-center gap-1">
                          <Code className="w-2.5 h-2.5 text-[#1a73e8]" /> ADK High-Code
                        </span>
                      )
                    ) : (
                      <span className="text-[9px] font-medium text-[#5f6368]">Pipeline Step</span>
                    )}

                    <span className="text-[9px] font-bold text-[#1a73e8]">
                      {isSelected ? 'Selected' : 'Click details ➔'}
                    </span>
                  </div>
                </div>

                {/* FLOW CONNECTOR ARROW */}
                {idx < journey.steps.length - 1 && (
                  <div className="flex items-center justify-center shrink-0 px-1 text-[#a0a5ab]">
                    <div className="w-6 h-0.5 bg-[#dadce0] relative flex items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-[#1a73e8] absolute" />
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* SELECTED STEP DETAILS INSPECTOR DRAWER */}
      {selectedStep && (
        <div className="bg-white p-5 rounded-2xl border-2 border-[#1a73e8]/40 space-y-4 shadow-sm animate-fade-in relative">
          {/* Drawer Top Header & Sequence Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#dadce0] pb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#1a73e8] text-white flex items-center justify-center font-extrabold text-sm shadow-xs shrink-0">
                {selectedStep.stepNumber}
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#1a73e8] tracking-wider block">
                  Active Selected Process Step ({selectedStep.stepNumber} of {journey.steps.length})
                </span>
                <h3 className="text-base font-bold text-[#202124]">{selectedStep.name}</h3>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevStep}
                disabled={selectedStepNumber === 1}
                className="px-3 py-1.5 rounded-xl border border-[#dadce0] bg-white hover:bg-[#f1f3f4] text-xs font-bold text-[#3c4043] disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Prev Step
              </button>
              <button
                onClick={handleNextStep}
                disabled={selectedStepNumber === journey.steps.length}
                className="px-3 py-1.5 rounded-xl border border-[#1a73e8] bg-[#e8f0fe] hover:bg-[#d2e3fc] text-xs font-bold text-[#1a73e8] disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 transition-all cursor-pointer"
              >
                Next Step <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Grid of Step Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {/* Box 1: Event Trigger & Action */}
            <div className="bg-[#f8f9fa] p-3.5 rounded-xl border border-[#dadce0] space-y-1.5">
              <span className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block">
                Trigger Event & Action
              </span>
              <p className="font-semibold text-[#202124]">{selectedStep.action || selectedStep.name}</p>
              <p className="text-[#5f6368] text-[11px] leading-relaxed">{selectedStep.description}</p>
              {selectedStep.trigger && (
                <div className="pt-1.5 border-t border-[#dadce0]/60">
                  <span className="text-[9px] font-bold text-[#1a73e8] block">Trigger:</span>
                  <span className="text-[10px] text-[#3c4043] font-mono">{selectedStep.trigger}</span>
                </div>
              )}
            </div>

            {/* Box 2: Actor & Systems Involved */}
            <div className="bg-[#f8f9fa] p-3.5 rounded-xl border border-[#dadce0] space-y-2">
              <span className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block">
                Actor & System Mapping
              </span>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-lg bg-white border border-[#dadce0] text-[#202124] font-bold text-[10px]">
                  Actor: {selectedStep.actor}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#e8f0fe] border border-[#aecbfa] text-[#1a73e8] font-mono font-bold text-[10px]">
                  System: {selectedStep.systemInvolved || 'Telco Core API'}
                </span>
              </div>
              {selectedStep.tmfApi && (
                <div className="pt-1.5 border-t border-[#dadce0]/60 flex items-center gap-1.5">
                  <Network className="w-3.5 h-3.5 text-[#1e8e3e]" />
                  <span className="text-[10px] font-mono font-bold text-[#137333]">
                    {selectedStep.tmfApi}
                  </span>
                </div>
              )}
            </div>

            {/* Box 3: AI Agent Binding & Action Buttons */}
            <div className="bg-[#f8f9fa] p-3.5 rounded-xl border border-[#dadce0] space-y-2 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block mb-1">
                  AI Agent Assignment & Action
                </span>
                {selectedStep.agentInvolved ? (() => {
                  const stepTriggerMode = selectedAgentSpec ? determineTriggerMode(selectedAgentSpec, isNoCodeAgent) : null;
                  const stepTriggerBadge = stepTriggerMode ? getTriggerBadgeConfig(stepTriggerMode) : null;

                  return isNoCodeAgent ? (
                    <div className="space-y-1.5">
                      <span className="text-xs font-bold text-[#137333] flex items-center gap-1 bg-[#e6f4ea] p-2 rounded-lg border border-[#ceead6]">
                        <Zap className="w-4 h-4 text-[#1e8e3e]" /> No-Code: {selectedAgentSpec?.name || selectedStep.agentInvolved}
                      </span>
                      {stepTriggerBadge && (
                        <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border inline-block ${stepTriggerBadge.bgClass} ${stepTriggerBadge.textClass} ${stepTriggerBadge.borderClass}`}>
                          {stepTriggerBadge.label}
                        </span>
                      )}
                      {selectedAgentSpec?.mcpTools && selectedAgentSpec.mcpTools.length > 0 && (
                        <span className="text-[10px] font-bold text-purple-700 block">
                          Bound to {selectedAgentSpec.mcpTools.length} MCP Protocol Tools
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <span className="text-xs font-bold text-[#1a73e8] flex items-center gap-1 bg-[#e8f0fe] p-2 rounded-lg border border-[#aecbfa]">
                        <Code className="w-4 h-4 text-[#1a73e8]" /> High-Code: {selectedAgentSpec?.name || selectedStep.agentInvolved}
                      </span>
                      {stepTriggerBadge && (
                        <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border inline-block ${stepTriggerBadge.bgClass} ${stepTriggerBadge.textClass} ${stepTriggerBadge.borderClass}`}>
                          {stepTriggerBadge.label}
                        </span>
                      )}
                      <span className="text-[10px] font-bold text-[#5f6368] block">
                        Framework: {selectedAgentSpec?.adkFramework || 'Google ADK Python'}
                      </span>
                    </div>
                  );
                })() : (
                  <span className="text-xs text-[#5f6368] font-medium block">Core System Process (No Agent)</span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-[#dadce0]/60 space-y-1.5">
                {selectedStep.agentInvolved && selectedAgentSpec && onOpenArchitectureDiagram && (
                  <button
                    onClick={() => onOpenArchitectureDiagram(selectedAgentSpec)}
                    className="w-full py-1.5 px-2.5 rounded-lg bg-[#e8f0fe] border border-[#aecbfa] hover:bg-[#d2e3fc] text-[#1a73e8] text-[10px] font-bold transition-all flex items-center justify-center gap-1 shadow-2xs cursor-pointer"
                  >
                    <Network className="w-3.5 h-3.5 text-[#1a73e8]" /> View Agent Architecture Diagram
                  </button>
                )}

                {selectedStep.agentInvolved && (
                  isNoCodeAgent ? (
                    <button
                      onClick={() => setExpandedGeminiSpec(!expandedGeminiSpec)}
                      className="w-full py-1.5 px-2.5 rounded-lg bg-white border border-[#ceead6] hover:bg-[#e6f4ea] text-[#137333] text-[10px] font-bold transition-all flex items-center justify-center gap-1 shadow-2xs cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#f9ab00]" />
                      {expandedGeminiSpec ? 'Hide Gemini Prompt Spec ▴' : 'Inspect Gemini Spec & MCP Tools ▾'}
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        const codeToPass = selectedAgentSpec?.pythonCode || selectedAgentSpec?.adkCodeTemplate?.code || '';
                        const nameToPass = selectedAgentSpec?.name || selectedStep.agentInvolved || 'High-Code Agent';
                        onOpenAdkCode(codeToPass, nameToPass, selectedAgentSpec);
                      }}
                      className="w-full py-1.5 px-2.5 rounded-lg bg-white border border-[#aecbfa] hover:bg-[#e8f0fe] text-[#1a73e8] text-[10px] font-bold transition-all flex items-center justify-center gap-1 shadow-2xs cursor-pointer"
                    >
                      <Code className="w-3.5 h-3.5 text-[#1a73e8]" /> Inspect ADK Code & Graph
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* EXPANDED GEMINI ENTERPRISE SPEC FOR SELECTED NO-CODE STEP */}
          {isNoCodeAgent && expandedGeminiSpec && selectedAgentSpec && (
            <div className="bg-[#f8f9fa] p-4 rounded-xl border border-[#dadce0] space-y-3 text-xs animate-fade-in shadow-inner">
              <div className="flex items-center justify-between border-b border-[#dadce0] pb-2">
                <span className="font-extrabold text-[#202124] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#f9ab00]" /> Gemini Enterprise App Specification: {selectedAgentSpec.name}
                </span>
                <span className="text-[10px] font-bold bg-[#e6f4ea] text-[#137333] px-2 py-0.5 rounded border border-[#ceead6]">
                  Category: {selectedAgentSpec.category}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5f6368] block mb-1">
                  System Instruction / Prompt Spec:
                </span>
                <p className="text-xs font-mono text-[#137333] bg-white p-3 rounded-lg border border-[#dadce0] leading-relaxed font-semibold">
                  {selectedAgentSpec.geminiPromptSpec?.systemInstruction ||
                    selectedAgentSpec.promptTemplate ||
                    selectedAgentSpec.systemPrompt ||
                    'System instruction specified in Gemini Enterprise Agent Platform.'}
                </p>
              </div>

              {/* MCP Tools */}
              {selectedAgentSpec.mcpTools && selectedAgentSpec.mcpTools.length > 0 && (
                <div className="pt-2 border-t border-[#dadce0]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#5f6368] block mb-1.5">
                    Bound MCP Protocol Tools ({selectedAgentSpec.mcpTools.length}):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedAgentSpec.mcpTools.map((tool, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-bold flex items-center gap-1 shadow-2xs"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
