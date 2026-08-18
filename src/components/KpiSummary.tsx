import React from 'react';
import { SUMMARY_STATS } from '../data/telcoData';
import { Building2, Bot, Code, Network, Zap, CheckCircle2 } from 'lucide-react';

export const KpiSummary: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      {/* Stat 1: Total Directorates */}
      <div className="glass-panel p-4 rounded-2xl border border-[#dadce0] hover:border-[#f9ab00] transition-all group relative overflow-hidden bg-white shadow-xs">
        <div className="absolute top-0 right-0 w-2 h-full bg-[#f9ab00]" />
        <div className="flex items-center justify-between text-[#5f6368] mb-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#3c4043]">Directorates</span>
          <div className="p-1.5 rounded-xl bg-[#fef7e0] text-[#b06000] group-hover:scale-110 transition-transform">
            <Building2 className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-black text-[#202124] tracking-tight">{SUMMARY_STATS.totalDirectorates}</div>
        <div className="text-[11px] text-[#b06000] mt-1 font-bold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f9ab00]" /> 100% Operations
        </div>
      </div>

      {/* Stat 2: Total Agents */}
      <div className="glass-panel p-4 rounded-2xl border border-[#dadce0] hover:border-[#1a73e8] transition-all group relative overflow-hidden bg-white shadow-xs">
        <div className="absolute top-0 right-0 w-2 h-full bg-[#1a73e8]" />
        <div className="flex items-center justify-between text-[#5f6368] mb-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#3c4043]">Agent Catalog</span>
          <div className="p-1.5 rounded-xl bg-[#e8f0fe] text-[#1a73e8] group-hover:scale-110 transition-transform">
            <Bot className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-black text-[#202124] tracking-tight">{SUMMARY_STATS.totalAgents}</div>
        <div className="text-[11px] text-[#1a73e8] mt-1 font-bold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1a73e8]" /> {SUMMARY_STATS.totalJourneys} Processes
        </div>
      </div>

      {/* Stat 3: No-Code Agents */}
      <div className="glass-panel p-4 rounded-2xl border border-[#dadce0] hover:border-[#1e8e3e] transition-all group relative overflow-hidden bg-white shadow-xs">
        <div className="absolute top-0 right-0 w-2 h-full bg-[#1e8e3e]" />
        <div className="flex items-center justify-between text-[#5f6368] mb-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#3c4043]">No-Code Agents</span>
          <div className="p-1.5 rounded-xl bg-[#e6f4ea] text-[#137333] group-hover:scale-110 transition-transform">
            <Zap className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-black text-[#202124] tracking-tight">{SUMMARY_STATS.noCodeAgentsCount}</div>
        <div className="text-[11px] text-[#137333] mt-1 font-bold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1e8e3e]" /> Gemini Enterprise
        </div>
      </div>

      {/* Stat 4: High-Code ADK Agents */}
      <div className="glass-panel p-4 rounded-2xl border border-[#dadce0] hover:border-[#1a73e8] transition-all group relative overflow-hidden bg-white shadow-xs">
        <div className="absolute top-0 right-0 w-2 h-full bg-[#1a73e8]" />
        <div className="flex items-center justify-between text-[#5f6368] mb-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#3c4043]">Google ADK Code</span>
          <div className="p-1.5 rounded-xl bg-[#e8f0fe] text-[#1a73e8] group-hover:scale-110 transition-transform">
            <Code className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-black text-[#202124] tracking-tight">{SUMMARY_STATS.highCodeAgentsCount}</div>
        <div className="text-[11px] text-[#1a73e8] mt-1 font-bold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1a73e8]" /> Agent Runtime
        </div>
      </div>

      {/* Stat 5: TM Forum eTOM Aligned */}
      <div className="glass-panel p-4 rounded-2xl border border-[#dadce0] hover:border-[#d93025] transition-all group relative overflow-hidden bg-white shadow-xs">
        <div className="absolute top-0 right-0 w-2 h-full bg-[#d93025]" />
        <div className="flex items-center justify-between text-[#5f6368] mb-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#3c4043]">TM Forum eTOM</span>
          <div className="p-1.5 rounded-xl bg-[#fce8e6] text-[#c5221f] group-hover:scale-110 transition-transform">
            <Network className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-black text-[#202124] tracking-tight">100%</div>
        <div className="text-[11px] text-[#c5221f] mt-1 font-bold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#d93025]" /> L2/L3 Standardized
        </div>
      </div>

      {/* Stat 6: ODA Microservice Ready */}
      <div className="glass-panel p-4 rounded-2xl border border-[#dadce0] hover:border-[#1a73e8] transition-all group relative overflow-hidden bg-white shadow-xs">
        <div className="absolute top-0 right-0 w-2 h-full bg-[#1a73e8]" />
        <div className="flex items-center justify-between text-[#5f6368] mb-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#3c4043]">ODA Open APIs</span>
          <div className="p-1.5 rounded-xl bg-[#e8f0fe] text-[#1a73e8] group-hover:scale-110 transition-transform">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-black text-[#202124] tracking-tight">Open APIs</div>
        <div className="text-[11px] text-[#1a73e8] mt-1 font-bold truncate">TMF620, 622, 639, 641</div>
      </div>
    </div>
  );
};
