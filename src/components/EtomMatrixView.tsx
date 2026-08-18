import { useState } from 'react';
import { TELCO_DIRECTORATES } from '../data/telcoData';
import { Network, Layers, Cpu, CheckCircle2, ChevronRight } from 'lucide-react';

interface EtomDomainSpec {
  code: string;
  name: string;
  category: string;
  description: string;
  tmfApis: string[];
  odaComponents: string[];
}

const ETOM_DOMAINS: EtomDomainSpec[] = [
  {
    code: '1.4',
    name: 'Fulfillment & Service Order Orchestration',
    category: 'Operations',
    description: 'Manages customer request handling, feasibility, solutioning, product ordering, and service provisioning.',
    tmfApis: ['TMF620 Product Catalog', 'TMF622 Product Order', 'TMF641 Service Order'],
    odaComponents: ['ODA Core Commerce', 'ODA Production (Orchestration)']
  },
  {
    code: '1.5',
    name: 'Assurance & Resource Fault Management',
    category: 'Operations',
    description: 'Monitors real-time network telemetry, correlates alarms, isolates root causes, and executes autonomous self-healing routines.',
    tmfApis: ['TMF628 Performance Mgmt', 'TMF639 Resource Inventory', 'TMF642 Alarm Mgmt'],
    odaComponents: ['ODA Intelligence (AIOps)', 'ODA Production']
  },
  {
    code: '1.6',
    name: 'Billing & Revenue Assurance',
    category: 'Operations',
    description: 'Processes rated switch CDRs, performs real-time revenue leakage audits, handles customer billing, and manages carrier settlements.',
    tmfApis: ['TMF635 Usage Mgmt', 'TMF678 Customer Bill Charge'],
    odaComponents: ['ODA Core Commerce', 'ODA Decoupled Integration']
  },
  {
    code: '1.1',
    name: 'Strategy, Infrastructure & Product Lifecycle',
    category: 'Strategy & Enterprise',
    description: 'Governs corporate vision, 5G spectrum auction strategy, cloud network architecture, supply chain procurement, and regulatory compliance.',
    tmfApis: ['TMF620 Product Catalog', 'TMF632 Party Mgmt'],
    odaComponents: ['ODA Architecture Domain', 'ODA Governance']
  }
];

interface EtomMatrixViewProps {
  onSelectDirectorate?: (directorate: any) => void;
}

export const EtomMatrixView: React.FC<EtomMatrixViewProps> = ({ onSelectDirectorate }) => {
  const [selectedDomainCode, setSelectedDomainCode] = useState<string>('all');

  const filteredDomains = selectedDomainCode === 'all' 
    ? ETOM_DOMAINS 
    : ETOM_DOMAINS.filter(d => d.code === selectedDomainCode);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Standard Alignment Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-[#dadce0] bg-white space-y-4 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#dadce0] pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#e6f4ea] border border-[#ceead6] rounded-2xl text-[#137333]">
              <Network className="w-7 h-7 text-[#1e8e3e]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] text-[10px] font-extrabold border border-[#ceead6]">
                  Global Standard Baseline
                </span>
                <span className="text-[10px] text-[#1a73e8] bg-[#e8f0fe] px-2.5 py-0.5 rounded-full border border-[#aecbfa] font-extrabold">
                  ODA Decoupled Integration Layer
                </span>
              </div>
              <h2 className="text-xl font-black text-[#202124] tracking-tight mt-1">
                TM Forum eTOM Level 2/3 & ODA Architectural Mapping
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs flex-wrap">
            <div className="flex bg-[#f1f3f4] p-1 rounded-xl border border-[#dadce0]">
              <button
                onClick={() => setSelectedDomainCode('all')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  selectedDomainCode === 'all'
                    ? 'bg-[#1a73e8] text-white shadow-xs'
                    : 'text-[#5f6368] hover:text-[#202124]'
                }`}
              >
                All eTOM Domains
              </button>
              {ETOM_DOMAINS.map(d => (
                <button
                  key={d.code}
                  onClick={() => setSelectedDomainCode(d.code)}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    selectedDomainCode === d.code
                      ? 'bg-[#1e8e3e] text-white shadow-xs'
                      : 'text-[#5f6368] hover:text-[#202124]'
                  }`}
                >
                  {d.code}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-[#5f6368] max-w-4xl leading-relaxed font-medium">
          All Telco Agentic Enterprise Canvas process journeys and Google ADK high-code agent tools map directly to TM Forum Business Process Framework (eTOM) Level 2/3 domains and Open Digital Architecture (ODA) microservice boundaries.
        </p>

        {/* TMF Open API Chips Bar */}
        <div className="flex items-center gap-2 flex-wrap text-xs pt-2">
          <span className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider">
            Standard TMF Open APIs Embedded:
          </span>
          {['TMF620 (Catalog)', 'TMF622 (Ordering)', 'TMF639 (Resource Inventory)', 'TMF641 (Service Order)', 'TMF678 (Bill Charge)', 'TMF628 (Performance)'].map((api, i) => (
            <span key={i} className="px-2.5 py-1 rounded-lg bg-[#f8f9fa] border border-[#dadce0] text-[#1a73e8] font-mono font-bold text-[10px]">
              {api}
            </span>
          ))}
        </div>
      </div>

      {/* Grid of eTOM Process Domains & Agent Assignments */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredDomains.map(domain => {
          // Find matching directorate agents assigned to this domain
          const matchingDirectorates = TELCO_DIRECTORATES.filter(d => 
            d.agents.some(a => a.etomMapping?.includes(domain.code) || a.etomMapping?.includes(domain.category) || d.etomFocus?.some(f => f.includes(domain.code)))
          );

          return (
            <div
              key={domain.code}
              className="glass-panel p-5 rounded-2xl border border-[#dadce0] bg-white space-y-4 shadow-xs"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#dadce0] pb-3">
                <div>
                  <span className="px-2 py-0.5 rounded bg-[#e8f0fe] text-[#1a73e8] border border-[#aecbfa] text-[10px] font-black">
                    eTOM {domain.code} • {domain.category}
                  </span>
                  <h3 className="text-base font-bold text-[#202124] mt-1">{domain.name}</h3>
                </div>
                <Layers className="w-5 h-5 text-[#1e8e3e] shrink-0" />
              </div>

              <p className="text-xs text-[#5f6368] leading-relaxed font-medium">{domain.description}</p>

              {/* TMF Open APIs & ODA Components */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="bg-[#f8f9fa] p-2.5 rounded-xl border border-[#dadce0]">
                  <span className="text-[10px] font-bold text-[#1a73e8] uppercase block mb-1">
                    Standard TM Forum APIs
                  </span>
                  <ul className="space-y-0.5">
                    {domain.tmfApis.map((api, i) => (
                      <li key={i} className="text-[#3c4043] font-mono text-[10px] font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-[#1e8e3e]" /> {api}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#f8f9fa] p-2.5 rounded-xl border border-[#dadce0]">
                  <span className="text-[10px] font-bold text-[#1e8e3e] uppercase block mb-1">
                    ODA Component Boundary
                  </span>
                  <ul className="space-y-0.5">
                    {domain.odaComponents.map((oda, i) => (
                      <li key={i} className="text-[#3c4043] text-[10px] font-semibold flex items-center gap-1">
                        <span className="text-[#f9ab00]">•</span> {oda}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Directorates Assigned */}
              <div className="pt-2 border-t border-[#f1f3f4] space-y-2">
                <span className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block">
                  Assigned Telco Directorates & Agents:
                </span>

                <div className="flex flex-wrap gap-1.5">
                  {matchingDirectorates.length > 0 ? (
                    matchingDirectorates.map(dir => (
                      <button
                        key={dir.id}
                        onClick={() => onSelectDirectorate && onSelectDirectorate(dir)}
                        className="px-2.5 py-1 rounded-lg bg-[#f8f9fa] hover:bg-[#e8f0fe] text-[#3c4043] hover:text-[#1a73e8] border border-[#dadce0] text-[11px] font-bold flex items-center gap-1 transition-all"
                      >
                        <Cpu className="w-3 h-3 text-[#1a73e8]" />
                        <span>{dir.acronym} ({dir.agents.length} Agents)</span>
                        <ChevronRight className="w-3 h-3 opacity-60" />
                      </button>
                    ))
                  ) : (
                    <span className="text-xs text-[#5f6368] font-medium">Mapped across core network & IT directorates.</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
