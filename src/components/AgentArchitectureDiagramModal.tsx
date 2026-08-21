import React, { useState } from 'react';
import { 
  X, Copy, Check, Network, Cpu, Database, Wrench, 
  Layers, ShieldCheck, Code, Radio, Zap, Eye, Terminal
} from 'lucide-react';
import type { AgentSpec, Directorate } from '../data/types';
import { generateAgentArchitectureData, type AgentArchitectureData } from '../utils/agentDiagramUtils';
import { MermaidRenderer } from './MermaidRenderer';

interface AgentArchitectureDiagramModalProps {
  agent: AgentSpec;
  directorate: Directorate;
  onClose: () => void;
  onOpenAdkCode?: (code: string, agentName: string, agentSpec?: AgentSpec) => void;
}

export const AgentArchitectureDiagramModal: React.FC<AgentArchitectureDiagramModalProps> = ({
  agent,
  directorate,
  onClose,
  onOpenAdkCode,
}) => {
  const [activeView, setActiveView] = useState<'diagram' | 'visual' | 'specs'>('diagram');
  const [mermaidSubView, setMermaidSubView] = useState<'rendered' | 'source'>('rendered');
  const [copiedMermaid, setCopiedMermaid] = useState(false);

  const archData: AgentArchitectureData = generateAgentArchitectureData(agent, directorate);
  const isNoCode = archData.agentType === 'no-code';

  const handleCopyMermaid = () => {
    navigator.clipboard.writeText(archData.mermaidCode);
    setCopiedMermaid(true);
    setTimeout(() => setCopiedMermaid(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div className="glass-modal max-w-6xl w-full rounded-3xl border border-[#dadce0] shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col bg-white">
        
        {/* Header */}
        <div className="p-6 border-b border-[#dadce0] bg-[#f8f9fa] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-2xl border shadow-xs ${
              isNoCode 
                ? 'bg-[#e6f4ea] border-[#ceead6] text-[#137333]' 
                : 'bg-[#e8f0fe] border-[#aecbfa] text-[#1a73e8]'
            }`}>
              <Network className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-[10px] uppercase tracking-widest font-extrabold px-2.5 py-0.5 rounded-full border ${
                  isNoCode 
                    ? 'bg-[#e6f4ea] text-[#137333] border-[#ceead6]' 
                    : 'bg-[#e8f0fe] text-[#1a73e8] border-[#aecbfa]'
                }`}>
                  {isNoCode ? 'No-Code Gemini Enterprise' : 'High-Code Google ADK'}
                </span>
                <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${archData.triggerModeBadge.bgClass} ${archData.triggerModeBadge.textClass} ${archData.triggerModeBadge.borderClass}`}>
                  {archData.triggerModeBadge.label}
                </span>
                <span className="text-[10px] bg-[#f1f3f4] text-[#3c4043] font-bold px-2 py-0.5 rounded border border-[#dadce0]">
                  Complexity: {archData.complexity}
                </span>
              </div>
              <h2 className="text-xl font-black text-[#202124] mt-1">{archData.agentName}</h2>
              <p className="text-xs text-[#5f6368] font-medium">
                {archData.directorateName} &bull; <strong className="text-[#3c4043]">{archData.subOrganization}</strong> &bull; Role: {archData.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyMermaid}
              className="px-3.5 py-2 rounded-xl bg-white border border-[#dadce0] hover:bg-[#f1f3f4] text-xs font-bold text-[#3c4043] flex items-center gap-1.5 transition-all shadow-xs"
            >
              {copiedMermaid ? (
                <>
                  <Check className="w-4 h-4 text-[#1e8e3e]" /> Copied Mermaid!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#1a73e8]" /> Copy Mermaid Code
                </>
              )}
            </button>

            {!isNoCode && onOpenAdkCode && (
              <button
                onClick={() => {
                  onClose();
                  onOpenAdkCode(agent.pythonCode || agent.adkCodeTemplate?.code || '', agent.name, agent);
                }}
                className="px-3.5 py-2 rounded-xl bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
              >
                <Code className="w-4 h-4" /> Inspect ADK Python Code
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#e8eaed] text-[#5f6368] hover:text-[#202124] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 pt-3 bg-white border-b border-[#dadce0] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('diagram')}
              className={`pb-3 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
                activeView === 'diagram'
                  ? 'border-[#1a73e8] text-[#1a73e8]'
                  : 'border-transparent text-[#5f6368] hover:text-[#202124]'
              }`}
            >
              <Network className="w-4 h-4" /> Rendered Architecture Diagram
            </button>

            <button
              onClick={() => setActiveView('visual')}
              className={`pb-3 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
                activeView === 'visual'
                  ? 'border-[#1a73e8] text-[#1a73e8]'
                  : 'border-transparent text-[#5f6368] hover:text-[#202124]'
              }`}
            >
              <Layers className="w-4 h-4" /> Visual Topology Pipeline
            </button>

            <button
              onClick={() => setActiveView('specs')}
              className={`pb-3 px-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
                activeView === 'specs'
                  ? 'border-[#1a73e8] text-[#1a73e8]'
                  : 'border-transparent text-[#5f6368] hover:text-[#202124]'
              }`}
            >
              <Database className="w-4 h-4" /> Tools & Datasets Matrix
            </button>
          </div>

          {activeView === 'diagram' && (
            <div className="flex items-center bg-[#f1f3f4] p-1 rounded-xl border border-[#dadce0] mb-2 text-xs">
              <button
                onClick={() => setMermaidSubView('rendered')}
                className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all ${
                  mermaidSubView === 'rendered'
                    ? 'bg-white text-[#1a73e8] shadow-2xs'
                    : 'text-[#5f6368] hover:text-[#202124]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" /> Diagram View
              </button>
              <button
                onClick={() => setMermaidSubView('source')}
                className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all ${
                  mermaidSubView === 'source'
                    ? 'bg-white text-[#1a73e8] shadow-2xs'
                    : 'text-[#5f6368] hover:text-[#202124]'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" /> Mermaid Source
              </button>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-[#f8f9fa]">
          
          {/* VIEW 1: RENDERED MERMAID DIAGRAM */}
          {activeView === 'diagram' && (
            <div className="space-y-4">
              {mermaidSubView === 'rendered' ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-[#dadce0] shadow-xs">
                    <div>
                      <h4 className="text-xs font-bold text-[#202124] uppercase tracking-wider flex items-center gap-2">
                        <Network className="w-4 h-4 text-[#1a73e8]" />
                        End-to-End Agent Architecture Diagram
                      </h4>
                      <p className="text-[11px] text-[#5f6368] font-medium mt-0.5">
                        Interactive vector SVG illustrating Ingestion Triggers &rarr; Reasoning Core & Sub-Agents &rarr; Tool Calling Layer &rarr; Datasets &rarr; Actions & Telemetry.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold text-[#3c4043]">
                      <span className="px-2.5 py-1 rounded-lg bg-[#e8f0fe] text-[#1a73e8] border border-[#aecbfa]">
                        Model: {archData.model}
                      </span>
                    </div>
                  </div>

                  {/* Rendered Live Mermaid Diagram */}
                  <MermaidRenderer 
                    chart={archData.mermaidCode}
                    id={archData.agentId}
                    className="shadow-sm"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-[#dadce0] shadow-xs">
                    <div>
                      <h4 className="text-xs font-bold text-[#202124] uppercase tracking-wider">
                        Mermaid Architecture Diagram Syntax
                      </h4>
                      <p className="text-[11px] text-[#5f6368]">
                        Copy and paste directly into GitHub Markdown, Notion, Confluence, or Mermaid Live Editor.
                      </p>
                    </div>

                    <button
                      onClick={handleCopyMermaid}
                      className="px-4 py-2 rounded-xl bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
                    >
                      {copiedMermaid ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copiedMermaid ? 'Copied to Clipboard!' : 'Copy Mermaid Code'}
                    </button>
                  </div>

                  <div className="bg-[#202124] p-4.5 rounded-2xl shadow-md border border-[#3c4043] overflow-x-auto">
                    <pre className="text-xs font-mono text-emerald-400 whitespace-pre leading-relaxed">
                      {archData.mermaidCode}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VIEW 2: VISUAL TOPOLOGY FLOW */}
          {activeView === 'visual' && (
            <div className="space-y-6">
              
              {/* Architecture Pipeline Stages */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
                
                {/* Stage 1: Ingestion & Triggers */}
                <div className="bg-white p-4 rounded-2xl border border-amber-200 shadow-xs space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-amber-700 font-extrabold text-[11px] uppercase tracking-wider">
                      <Radio className="w-4 h-4 text-amber-600" /> 1. Ingestion Triggers
                    </div>
                    <p className="text-[10px] text-[#5f6368] font-medium">Real-time event streams & incoming APIs</p>
                    <div className="space-y-1.5 pt-1">
                      {archData.triggers.slice(0, 3).map((tr, i) => (
                        <div key={i} className="p-2 rounded-lg bg-amber-50/70 border border-amber-200/80 text-[11px] font-bold text-amber-900 leading-snug">
                          {tr}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-amber-100 flex items-center justify-between text-[10px] text-amber-800 font-bold">
                    <span>Protocol</span>
                    <span>REST / Kafka / Webhook</span>
                  </div>
                </div>

                {/* Stage 2: Agent Core & Sub-Agents */}
                <div className={`p-4 rounded-2xl border shadow-xs space-y-3 flex flex-col justify-between ${
                  isNoCode ? 'bg-emerald-50/30 border-emerald-300' : 'bg-blue-50/30 border-blue-300'
                }`}>
                  <div className="space-y-2">
                    <div className={`flex items-center gap-1.5 font-extrabold text-[11px] uppercase tracking-wider ${
                      isNoCode ? 'text-emerald-800' : 'text-blue-800'
                    }`}>
                      <Cpu className="w-4 h-4" /> 2. Reasoning Core
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-[#dadce0] shadow-2xs space-y-1">
                      <span className="text-[10px] font-extrabold text-[#202124] block">{archData.agentName}</span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full inline-block ${
                        isNoCode ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        Model: {archData.model}
                      </span>
                    </div>
                    <div className="space-y-1 pt-1">
                      <span className="text-[10px] font-extrabold text-[#5f6368] uppercase tracking-wider block">Specialist Sub-Routines:</span>
                      {archData.subAgents.map((sa, i) => (
                        <div key={i} className="p-1.5 rounded-md bg-white border border-[#dadce0] text-[10px] font-bold text-[#3c4043] flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1a73e8]"></span>
                          {sa}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#dadce0] flex items-center justify-between text-[10px] font-bold text-[#5f6368]">
                    <span>Reasoning Engine</span>
                    <span>Zero-Shot / CoT</span>
                  </div>
                </div>

                {/* Stage 3: Tools Calling Layer */}
                <div className="bg-white p-4 rounded-2xl border border-purple-200 shadow-xs space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-purple-800 font-extrabold text-[11px] uppercase tracking-wider">
                      <Wrench className="w-4 h-4 text-purple-700" /> 3. Tools Calling Layer
                    </div>
                    <p className="text-[10px] text-[#5f6368] font-medium">{isNoCode ? 'Model Context Protocol (MCP)' : 'Google ADK OpenAPI Tools'}</p>
                    <div className="space-y-1.5 pt-1">
                      {archData.toolsCalling.slice(0, 4).map((tc, i) => (
                        <div key={i} className="p-2 rounded-lg bg-purple-50/70 border border-purple-200/80 text-[10px] space-y-0.5">
                          <strong className="text-purple-950 font-mono block truncate">{tc.name}</strong>
                          <span className="text-purple-700 font-semibold text-[9px] block">{tc.protocol}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-purple-100 flex items-center justify-between text-[10px] text-purple-800 font-bold">
                    <span>Active Tools</span>
                    <span>{archData.toolsCalling.length} Endpoints</span>
                  </div>
                </div>

                {/* Stage 4: Enterprise Datasets & Storage */}
                <div className="bg-white p-4 rounded-2xl border border-[#dadce0] shadow-xs space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[#3c4043] font-extrabold text-[11px] uppercase tracking-wider">
                      <Database className="w-4 h-4 text-[#1a73e8]" /> 4. Datasets & Storage
                    </div>
                    <p className="text-[10px] text-[#5f6368] font-medium">Enterprise Data Lake & System APIs</p>
                    <div className="space-y-1.5 pt-1">
                      {archData.datasets.map((ds, i) => (
                        <div key={i} className="p-2 rounded-lg bg-[#f8f9fa] border border-[#dadce0] text-[10px] space-y-0.5">
                          <strong className="text-[#202124] block truncate">{ds.name}</strong>
                          <div className="flex items-center justify-between text-[9px] text-[#5f6368] font-semibold">
                            <span>{ds.type}</span>
                            <span className="text-[#1a73e8] font-bold">{ds.accessMode}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#dadce0] flex items-center justify-between text-[10px] text-[#5f6368] font-bold">
                    <span>Grounding</span>
                    <span>Live & Historical</span>
                  </div>
                </div>

                {/* Stage 5: Downstream Actions & Telemetry */}
                <div className="bg-white p-4 rounded-2xl border border-rose-200 shadow-xs space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-rose-800 font-extrabold text-[11px] uppercase tracking-wider">
                      <Zap className="w-4 h-4 text-rose-600" /> 5. Output & Actions
                    </div>
                    <p className="text-[10px] text-[#5f6368] font-medium">Execution payloads & audit telemetry</p>
                    <div className="space-y-1.5 pt-1">
                      {archData.downstreamOutputs.map((act, i) => (
                        <div key={i} className="p-2 rounded-lg bg-rose-50/70 border border-rose-200/80 text-[10px] font-bold text-rose-950 leading-snug">
                          {act}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-rose-100 flex items-center justify-between text-[10px] text-rose-800 font-bold">
                    <span>Auditability</span>
                    <span>100% Trace Logged</span>
                  </div>
                </div>

              </div>

              {/* Guardrails & Safety Architecture Summary */}
              <div className="bg-white p-5 rounded-2xl border border-[#dadce0] shadow-xs space-y-3">
                <div className="flex items-center justify-between border-b border-[#dadce0] pb-2">
                  <div className="flex items-center gap-2 text-xs font-black text-[#202124] uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-[#1e8e3e]" />
                    Enterprise Governance, Security & TM Forum SLA Architecture
                  </div>
                  <span className="text-[10px] font-extrabold bg-[#e6f4ea] text-[#137333] px-2.5 py-0.5 rounded-full border border-[#ceead6]">
                    Production Guardrails Enforced
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-[#f8f9fa] rounded-xl border border-[#dadce0] space-y-1">
                    <strong className="text-[#202124] block text-[11px]">Idempotency & Concurrency</strong>
                    <p className="text-[10px] text-[#5f6368] leading-relaxed">
                      Every tool invocation generates a cryptographically unique transaction correlation ID (<code>TXN-*</code>) preventing duplicate mutations.
                    </p>
                  </div>

                  <div className="p-3 bg-[#f8f9fa] rounded-xl border border-[#dadce0] space-y-1">
                    <strong className="text-[#202124] block text-[11px]">Human-in-the-Loop Thresholds</strong>
                    <p className="text-[10px] text-[#5f6368] leading-relaxed">
                      Critical mutations exceeding standard operational limits trigger structured escalation briefs for supervisory review.
                    </p>
                  </div>

                  <div className="p-3 bg-[#f8f9fa] rounded-xl border border-[#dadce0] space-y-1">
                    <strong className="text-[#202124] block text-[11px]">Data Privacy & Zero-Trust</strong>
                    <p className="text-[10px] text-[#5f6368] leading-relaxed">
                      PII and sensitive customer tokens are masked before reasoning, adhering strictly to GDPR, CPRA, and TM Forum security models.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* VIEW 3: TOOLS & DATASETS MATRIX */}
          {activeView === 'specs' && (
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-2xl border border-[#dadce0] shadow-xs space-y-4">
                <h4 className="text-xs font-black text-[#202124] uppercase tracking-wider border-b border-[#dadce0] pb-2">
                  Complete Tool Calling & Dataset Access Matrix
                </h4>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-[#f1f3f4] text-[#3c4043] font-bold border-b border-[#dadce0]">
                        <th className="p-2.5 rounded-l-lg">Tool / Function Name</th>
                        <th className="p-2.5">Protocol / Standard</th>
                        <th className="p-2.5">Target Backend System</th>
                        <th className="p-2.5 rounded-r-lg">Access Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dadce0]">
                      {archData.toolsCalling.map((tc, idx) => (
                        <tr key={idx} className="hover:bg-[#f8f9fa]">
                          <td className="p-2.5 font-mono font-bold text-[#1a73e8]">{tc.name}</td>
                          <td className="p-2.5 font-semibold text-[#3c4043]">{tc.protocol}</td>
                          <td className="p-2.5 font-bold text-[#202124]">{tc.targetSystem}</td>
                          <td className="p-2.5 text-[#5f6368]">{tc.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#dadce0] shadow-xs space-y-4">
                <h4 className="text-xs font-black text-[#202124] uppercase tracking-wider border-b border-[#dadce0] pb-2">
                  Authorized Enterprise Datasets & Storage Connectors
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {archData.datasets.map((ds, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-[#f8f9fa] border border-[#dadce0] space-y-1">
                      <div className="flex items-center justify-between">
                        <strong className="text-xs text-[#202124]">{ds.name}</strong>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#e8f0fe] text-[#1a73e8] border border-[#aecbfa]">
                          {ds.accessMode}
                        </span>
                      </div>
                      <p className="text-[10px] text-[#5f6368]">
                        Category: <span className="font-semibold text-[#3c4043]">{ds.type}</span> &bull; Grounding Source for {archData.agentName}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#dadce0] bg-[#f8f9fa] flex items-center justify-between text-xs">
          <span className="text-[11px] text-[#5f6368] font-medium">
            Agent ID: <code className="font-bold text-[#202124]">{archData.agentId}</code> &bull; TM Forum eTOM & ODA Aligned
          </span>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white border border-[#dadce0] hover:bg-[#e8eaed] text-xs font-bold text-[#3c4043] transition-all"
          >
            Close Diagram
          </button>
        </div>

      </div>
    </div>
  );
};
