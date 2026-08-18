import React, { useState } from 'react';
import { X, Copy, Check, Code, Cpu, Workflow, Terminal, Download, Sparkles, Server, CheckCircle2 } from 'lucide-react';
import type { AgentSpec } from '../data/types';

interface AdkCodeViewerModalProps {
  code: string;
  agentName: string;
  onClose: () => void;
  agentSpec?: AgentSpec;
}

export const AdkCodeViewerModal: React.FC<AdkCodeViewerModalProps> = ({
  code,
  agentName,
  onClose,
  agentSpec,
}) => {
  const [copied, setCopied] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const displayCode = code || agentSpec?.pythonCode || agentSpec?.adkCodeTemplate?.code || `# Production Google ADK Python Agent Scaffolding for ${agentName}
import os
import json
from google import genai
from google.genai import types

# Initialize Google ADK / Gemini 2.5 Pro Client
client = genai.Client()

def run_agent(input_payload: dict, state: dict) -> dict:
    """
    Executes ${agentName} reasoning engine and OpenAPI tool calls.
    """
    system_instruction = """${agentSpec?.systemPrompt || 'You are an enterprise telco automation agent operating under Google ADK.'}"""
    
    response = client.models.generate_content(
        model="gemini-2.5-pro",
        contents=json.dumps(input_payload),
        config=types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=0.2,
        )
    )
    return {"status": "success", "agent": "${agentName}", "result": response.text}
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(displayCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCode = () => {
    try {
      const filename = agentSpec?.adkCodeTemplate?.filename || 
        (agentSpec?.id ? `${agentSpec.id.replace(/-/g, '_')}.py` : `${agentName.toLowerCase().replace(/[^a-z0-9]/g, '_')}_agent.py`);
      const blob = new Blob([displayCode], { type: 'text/x-python;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 200);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 2500);
    } catch (err) {
      console.error('File download failed:', err);
    }
  };

  const toolsList = agentSpec?.tools || [
    'tmf620_catalog_query',
    'tmf641_service_order',
    'tmf639_resource_inventory',
    'tmf622_product_order'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div className="glass-modal max-w-5xl w-full rounded-3xl border border-[#dadce0] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col bg-white">
        {/* Header */}
        <div className="p-6 border-b border-[#dadce0] bg-[#f8f9fa] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#e8f0fe] border border-[#aecbfa] rounded-2xl text-[#1a73e8] shadow-xs">
              <Code className="w-6 h-6 text-[#1a73e8]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-widest text-[#1a73e8] font-extrabold block">
                  Google ADK Deployable Python Scaffolding
                </span>
                {agentSpec?.complexity && (
                  <span className="text-[10px] bg-[#e8f0fe] text-[#1a73e8] font-bold px-2 py-0.5 rounded border border-[#aecbfa]">
                    Complexity: {agentSpec.complexity}
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold text-[#202124]">{agentName}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadCode}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs ${
                downloadSuccess
                  ? 'bg-[#e6f4ea] border-[#ceead6] text-[#137333]'
                  : 'bg-white border-[#dadce0] text-[#3c4043] hover:text-[#202124] hover:bg-[#f1f3f4]'
              }`}
            >
              {downloadSuccess ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1e8e3e]" /> Saved .py File
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 text-[#1a73e8]" /> Save .py Source
                </>
              )}
            </button>

            <button
              onClick={handleCopy}
              className="px-3.5 py-1.5 rounded-xl bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Code'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white border border-[#dadce0] text-[#5f6368] hover:text-[#202124] hover:bg-[#f1f3f4] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 bg-[#f8f9fa] flex-1">
          {/* Dynamic Architecture Block Graph */}
          <div className="bg-white p-5 rounded-2xl border border-[#dadce0] space-y-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#dadce0] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#f9ab00]" />
                <span className="text-xs font-extrabold text-[#202124]">
                  Dynamic Architecture Overview & Processing Pipeline:
                </span>
              </div>
              <span className="text-[10px] text-[#137333] font-bold bg-[#e6f4ea] px-2.5 py-1 rounded-full border border-[#ceead6]">
                {agentSpec?.adkFramework || 'Google ADK Framework (google-genai)'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {/* Card 1: Input Event Payload */}
              <div className="bg-[#f8f9fa] p-4 rounded-xl border border-[#dadce0] space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#1a73e8] uppercase tracking-wider block flex items-center gap-1.5 mb-1">
                    <Terminal className="w-3.5 h-3.5 text-[#1a73e8]" /> 1. Input Event Payload & State
                  </span>
                  <p className="text-[#3c4043] text-[11px] font-medium leading-relaxed">
                    Receives JSON telemetry payloads, TMF API triggers, or real-time event streams in ADK state context.
                  </p>
                </div>
                <div className="pt-2 border-t border-[#dadce0] text-[10px]">
                  <span className="font-mono text-[#1a73e8] font-bold bg-[#e8f0fe] px-2 py-0.5 rounded border border-[#aecbfa] block truncate">
                    Trigger: {agentSpec?.category || 'TMF Open API Telemetry Event'}
                  </span>
                </div>
              </div>

              {/* Card 2: Gemini 2.5 Pro Reasoning Engine */}
              <div className="bg-[#f8f9fa] p-4 rounded-xl border border-[#dadce0] space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#1e8e3e] uppercase tracking-wider block flex items-center gap-1.5 mb-1">
                    <Cpu className="w-3.5 h-3.5 text-[#1e8e3e]" /> 2. Gemini 2.5 Pro Reasoning Engine
                  </span>
                  <p className="text-[#3c4043] text-[11px] font-medium leading-relaxed">
                    Evaluates system instructions, determines function call steps, and validates threshold bounds.
                  </p>
                </div>
                <div className="pt-2 border-t border-[#dadce0] text-[10px]">
                  <span className="font-mono text-[#1e8e3e] font-bold bg-[#e6f4ea] px-2 py-0.5 rounded border border-[#ceead6] block truncate">
                    Model: gemini-2.5-pro (Temperature: 0.2)
                  </span>
                </div>
              </div>

              {/* Card 3: OpenAPI / MCP Tool Endpoints */}
              <div className="bg-[#f8f9fa] p-4 rounded-xl border border-[#dadce0] space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#b06000] uppercase tracking-wider block flex items-center gap-1.5 mb-1">
                    <Workflow className="w-3.5 h-3.5 text-[#f9ab00]" /> 3. OpenAPI / MCP Tool Endpoints
                  </span>
                  <p className="text-[#3c4043] text-[11px] font-medium leading-relaxed">
                    Invokes TM Forum Open APIs and enterprise microservices via Google ADK tool bindings.
                  </p>
                </div>
                <div className="pt-2 border-t border-[#dadce0] text-[10px]">
                  <div className="flex flex-wrap gap-1">
                    {toolsList.slice(0, 3).map((t, idx) => (
                      <span key={idx} className="font-mono text-[9px] bg-white text-[#b06000] font-bold px-1.5 py-0.5 rounded border border-[#dadce0]">
                        {t.endsWith('()') ? t : `${t}()`}
                      </span>
                    ))}
                    {toolsList.length > 3 && (
                      <span className="text-[9px] font-bold text-[#5f6368] self-center">
                        +{toolsList.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Registered Tools Bar */}
            {toolsList.length > 0 && (
              <div className="pt-2 border-t border-[#dadce0] flex items-center justify-between text-xs flex-wrap gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5f6368] flex items-center gap-1">
                  <Server className="w-3 h-3 text-[#1a73e8]" /> Active Tool Binding Endpoints ({toolsList.length}):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {toolsList.map((tool, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-[#f1f3f4] text-[#1a73e8] font-mono text-[10px] font-bold border border-[#dadce0]">
                      {tool.endsWith('()') ? tool : `${tool}()`}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Python Code Snippet Block */}
          <div className="bg-white rounded-2xl border border-[#dadce0] overflow-hidden shadow-xs">
            <div className="bg-[#f1f3f4] px-4 py-2.5 border-b border-[#dadce0] flex items-center justify-between text-xs text-[#3c4043]">
              <span className="font-mono flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1a73e8]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#d93025]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#f9ab00]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#1e8e3e]" />
                <span className="ml-2 font-bold text-[#202124]">
                  {agentSpec?.adkCodeTemplate?.filename || (agentSpec?.id ? `${agentSpec.id.replace(/-/g, '_')}.py` : `${agentName.toLowerCase().replace(/[^a-z0-9]/g, '_')}_agent.py`)}
                </span>
              </span>
              <span className="text-[10px] text-[#5f6368] font-bold">Python 3.11+ | Google ADK</span>
            </div>

            <pre className="p-4 bg-[#f8f9fa] text-xs font-mono text-[#202124] overflow-x-auto leading-relaxed max-h-[420px]">
              <code>{displayCode}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
