import React from 'react';
import type { Directorate, AgentSpec } from '../data/telcoData';
import { 
  Users, Zap, Code, ChevronRight
} from 'lucide-react';

interface OrgChartDiagramViewProps {
  directorate: Directorate;
  selectedSubOrg: string;
  onSelectSubOrg: (subOrg: string) => void;
  onSelectJourney?: (journeyId: string) => void;
  onOpenAdkCode?: (code: string, agentName: string, agentSpec?: AgentSpec) => void;
}

export const OrgChartDiagramView: React.FC<OrgChartDiagramViewProps> = ({
  directorate,
  selectedSubOrg,
  onSelectSubOrg,
  onSelectJourney,
}) => {
  const subOrgs = directorate.subOrganizations || [
    'Core Strategy & Planning',
    'Operations & Service Management',
    'Analytics & Governance'
  ];

  return (
    <div className="bg-[#f8f9fa] p-5 rounded-2xl border border-[#dadce0] space-y-5 shadow-2xs">
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-[#dadce0] pb-3">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[#1a73e8]" />
          <div>
            <h3 className="text-sm font-black text-[#202124] uppercase tracking-wider">
              {directorate.acronym} Directorate Organizational Structure & Agent Hierarchy Diagram
            </h3>
            <p className="text-[11px] text-[#5f6368] font-medium">
              Hierarchical breakdown of leadership, sub-organization divisions, process journeys, and assigned AI agents.
            </p>
          </div>
        </div>
        <span className="text-[10px] font-extrabold bg-[#e8f0fe] text-[#1a73e8] px-2.5 py-1 rounded-full border border-[#aecbfa]">
          {subOrgs.length} Divisions / Sub-Orgs
        </span>
      </div>

      {/* Level 1: Executive Leader Root Node */}
      <div className="flex flex-col items-center justify-center relative">
        <div className="w-full max-w-md bg-white p-4 rounded-2xl border-2 border-[#1a73e8] shadow-md space-y-2 text-center relative z-10 hover:shadow-lg transition-all">
          <div className="flex items-center justify-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#1a73e8] text-white text-[10px] font-black uppercase tracking-wider">
              Executive Leadership Root
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8] text-[10px] font-extrabold border border-[#aecbfa]">
              {directorate.acronym}
            </span>
          </div>
          <h4 className="text-base font-black text-[#202124]">{directorate.leaderTitle}</h4>
          <p className="text-xs text-[#5f6368] font-medium">{directorate.leadRole}</p>
          <div className="flex items-center justify-center gap-2 pt-1">
            {directorate.kpis.slice(0, 2).map((kpi, idx) => (
              <span key={idx} className="text-[10px] font-bold bg-[#f1f3f4] text-[#3c4043] px-2 py-0.5 rounded-md border border-[#dadce0]">
                {kpi.name}: <strong className="text-[#1a73e8]">{kpi.value}</strong>
              </span>
            ))}
          </div>
        </div>

        {/* Tree Connector Line */}
        <div className="w-0.5 h-6 bg-[#1a73e8] my-0"></div>
        <div className="w-3 h-3 rounded-full bg-[#1a73e8] -mt-1 mb-2"></div>
      </div>

      {/* Level 2: Sub-Organizations / Divisions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
        {subOrgs.map((subOrg, index) => {
          const isSelected = selectedSubOrg.toLowerCase().trim() === subOrg.toLowerCase().trim();
          
          // Journeys under this sub-org
          const subOrgJourneys = directorate.journeys.filter(
            (j) => (j.subOrganization || '').toLowerCase().trim() === subOrg.toLowerCase().trim()
          );

          // Agents under this sub-org
          const subOrgAgents = directorate.agents.filter(
            (a) => (a.subOrganization || '').toLowerCase().trim() === subOrg.toLowerCase().trim()
          );

          const noCodeCount = subOrgAgents.filter((a) => (a.type || '').toLowerCase() === 'no-code').length;
          const highCodeCount = subOrgAgents.filter((a) => (a.type || '').toLowerCase() === 'high-code').length;

          return (
            <div
              key={index}
              onClick={() => onSelectSubOrg(subOrg)}
              className={`bg-white p-4.5 rounded-2xl border transition-all cursor-pointer space-y-3.5 shadow-2xs flex flex-col justify-between ${
                isSelected
                  ? 'border-2 border-[#1e8e3e] bg-[#f6fbf7] ring-2 ring-[#1e8e3e]/20 shadow-md'
                  : 'border-[#dadce0] hover:border-[#1a73e8] hover:shadow-sm'
              }`}
            >
              <div className="space-y-2">
                {/* Division Header */}
                <div className="flex items-start justify-between gap-2 border-b border-[#dadce0] pb-2.5">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1e8e3e] block">
                      Division 0{index + 1}
                    </span>
                    <h5 className="text-xs font-bold text-[#202124] leading-snug">{subOrg}</h5>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold shrink-0 ${
                    isSelected ? 'bg-[#1e8e3e] text-white' : 'bg-[#e6f4ea] text-[#137333] border border-[#ceead6]'
                  }`}>
                    {isSelected ? 'Active Filter' : 'Select'}
                  </span>
                </div>

                {/* Agent Fleet Breakdown Chips */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-bold bg-[#e6f4ea] text-[#137333] px-2 py-0.5 rounded-md border border-[#ceead6] flex items-center gap-1">
                    <Zap className="w-3 h-3 text-[#1e8e3e]" /> {noCodeCount} No-Code
                  </span>
                  <span className="text-[10px] font-bold bg-[#e8f0fe] text-[#1a73e8] px-2 py-0.5 rounded-md border border-[#aecbfa] flex items-center gap-1">
                    <Code className="w-3 h-3 text-[#1a73e8]" /> {highCodeCount} ADK Python
                  </span>
                  <span className="text-[10px] font-bold bg-[#f1f3f4] text-[#3c4043] px-2 py-0.5 rounded-md border border-[#dadce0]">
                    {subOrgJourneys.length} Journeys
                  </span>
                </div>

                {/* Operating Process Journeys List */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5f6368] block">
                    Operating Process Journeys Owned:
                  </span>
                  <div className="space-y-1">
                    {subOrgJourneys.map((j) => (
                      <div
                        key={j.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectSubOrg(subOrg);
                          if (onSelectJourney) onSelectJourney(j.id);
                        }}
                        className="p-2 rounded-lg bg-[#f8f9fa] border border-[#dadce0] hover:border-[#1a73e8] hover:bg-[#e8f0fe] transition-colors flex items-center justify-between text-[11px] font-semibold text-[#202124]"
                      >
                        <div className="flex items-center gap-1.5 truncate">
                          <span className="px-1.5 py-0.2 rounded bg-white text-[#1a73e8] font-bold text-[9px] border border-[#aecbfa]">
                            {j.code || j.id}
                          </span>
                          <span className="truncate">{j.title || j.name}</span>
                        </div>
                        <ChevronRight className="w-3 h-3 text-[#5f6368] shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Division Footnote */}
              <div className="pt-2 border-t border-[#dadce0] flex items-center justify-between text-[10px] text-[#5f6368] font-medium">
                <span>Autonomous SLA Coverage</span>
                <span className="font-bold text-[#1e8e3e]">99.9% Target</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
