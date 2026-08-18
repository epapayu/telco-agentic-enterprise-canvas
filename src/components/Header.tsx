import React, { useState } from 'react';
import { 
  Cpu, Network, Sparkles, Search, Filter, RotateCcw, 
  ChevronDown, Zap, Code
} from 'lucide-react';
import { TELCO_DIRECTORATES } from '../data/telcoData';

export interface FilterState {
  searchQuery: string;
  directorateId: string;
  actorTag: string;
  agentType: 'all' | 'no-code' | 'high-code';
  etomDomain: string;
  odaComponent: string;
}

interface HeaderProps {
  activeTab: 'directorates' | 'etom';
  setActiveTab: (tab: 'directorates' | 'etom') => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  totalMatches: { directorates: number; journeys: number; agents: number };
  onGoHome?: () => void;
  selectedDirectorate?: any;
}

const ACTOR_TAG_OPTIONS = [
  { value: 'all', label: 'All Actors' },
  { value: 'BSS', label: 'BSS (Billing & Customer)' },
  { value: 'OSS', label: 'OSS (Service & Inventory)' },
  { value: 'Network', label: 'Network (5G Core & RAN)' },
  { value: 'Human-in-the-Loop', label: 'Human-in-the-Loop' },
];

const ETOM_OPTIONS = [
  { value: 'all', label: 'All eTOM Domains' },
  { value: 'Fulfillment', label: '1.4 Fulfillment' },
  { value: 'Assurance', label: '1.5 Assurance' },
  { value: 'Billing', label: '1.6 Billing & Revenue' },
  { value: 'Strategy & Infrastructure', label: '1.1 Strategy & Enterprise' },
];

const ODA_OPTIONS = [
  { value: 'all', label: 'All ODA Components' },
  { value: 'ODA Core Commerce', label: 'ODA Core Commerce' },
  { value: 'ODA Production', label: 'ODA Production' },
  { value: 'ODA Resource Management', label: 'ODA Resource Management' },
  { value: 'ODA Intelligence', label: 'ODA Intelligence (AIOps)' },
  { value: 'ODA Service Management', label: 'ODA Service Management' },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  filters,
  setFilters,
  totalMatches,
  onGoHome,
  selectedDirectorate,
}) => {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const activeFilterCount = [
    filters.directorateId !== 'all',
    filters.actorTag !== 'all',
    filters.agentType !== 'all',
    filters.etomDomain !== 'all',
    filters.odaComponent !== 'all',
    filters.searchQuery.trim() !== '',
  ].filter(Boolean).length;

  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      directorateId: 'all',
      actorTag: 'all',
      agentType: 'all',
      etomDomain: 'all',
      odaComponent: 'all',
    });
  };

  const noCodeCount = TELCO_DIRECTORATES.flatMap((d) => d.agents).filter(
    (a) => (a.type || '').toLowerCase() === 'no-code'
  ).length;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-[#dadce0] px-4 sm:px-6 py-3.5 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto space-y-3">
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Google Telco Brand Header */}
          <div 
            onClick={() => onGoHome && onGoHome()} 
            className={`flex items-center gap-3 ${onGoHome ? 'cursor-pointer group' : ''}`}
          >
            <div className="relative p-2.5 bg-white border border-[#dadce0] rounded-2xl shadow-sm flex items-center justify-center group-hover:border-[#1a73e8] transition-colors">
              {/* Google 4-Color Accent Dots */}
              <div className="flex items-center gap-1.5 p-1">
                <span className="w-3 h-3 rounded-full bg-[#1a73e8]" />
                <span className="w-3 h-3 rounded-full bg-[#d93025]" />
                <span className="w-3 h-3 rounded-full bg-[#f9ab00]" />
                <span className="w-3 h-3 rounded-full bg-[#1e8e3e]" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-extrabold text-[#202124] tracking-tight flex items-center gap-2 group-hover:text-[#1a73e8] transition-colors">
                  Telco Agentic Enterprise Canvas
                </h1>
                {selectedDirectorate ? (
                  <span className="px-2.5 py-0.5 text-[11px] font-bold bg-[#e8f0fe] text-[#1a73e8] border border-[#aecbfa] rounded-full flex items-center gap-1">
                    {selectedDirectorate.acronym} Page View
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 text-[11px] font-bold bg-[#e8f0fe] text-[#1a73e8] border border-[#aecbfa] rounded-full flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#f9ab00]" /> Google ADK & TM Forum Aligned
                  </span>
                )}
              </div>
              <p className="text-xs text-[#5f6368] mt-0.5 font-medium">
                {selectedDirectorate 
                  ? `Active Directorate: ${selectedDirectorate.title} (${selectedDirectorate.agents?.length || 0} Agents)`
                  : '15 Telco Directorates • 300 Operating Processes • 4 Specialized Divisions per Directorate • eTOM / ODA Standardized'
                }
              </p>
            </div>
          </div>

          {/* Navigation Mode Switcher Tabs (2 Main Views: Directorates & eTOM) */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex bg-[#f1f3f4] p-1 rounded-2xl border border-[#dadce0] w-full sm:w-auto">
              <button
                onClick={() => {
                  setActiveTab('directorates');
                  if (onGoHome) onGoHome();
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'directorates' && !selectedDirectorate
                    ? 'bg-[#1a73e8] text-white shadow-sm'
                    : 'text-[#5f6368] hover:text-[#202124] hover:bg-white/60'
                }`}
              >
                <Cpu className="w-4 h-4" /> Directorates Catalog
              </button>
              <button
                onClick={() => {
                  setActiveTab('etom');
                  if (onGoHome) onGoHome();
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'etom' && !selectedDirectorate
                    ? 'bg-[#1e8e3e] text-white shadow-sm'
                    : 'text-[#5f6368] hover:text-[#202124] hover:bg-white/60'
                }`}
              >
                <Network className="w-4 h-4" /> eTOM & ODA Matrix
              </button>
            </div>
          </div>
        </div>

        {/* Search & Multi-Filter Control Bar */}
        <div className="bg-[#f8f9fa] p-3 rounded-2xl border border-[#dadce0] space-y-3">
          <div className="flex flex-col md:flex-row items-center gap-3">
            {/* Search Keyword Input */}
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5f6368]" />
              <input
                type="text"
                placeholder="Search across 150+ process steps, journeys, agents, eTOM codes, ODA components..."
                value={filters.searchQuery}
                onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
                className="w-full pl-10 pr-8 py-2 bg-white border border-[#dadce0] rounded-xl text-xs text-[#202124] placeholder-[#80868b] focus:outline-none focus:border-[#1a73e8] focus:ring-2 focus:ring-[#e8f0fe] transition-all font-medium"
              />
              {filters.searchQuery && (
                <button
                  onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#5f6368] hover:text-[#202124]"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Quick Agent Type Selector Pill */}
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#dadce0] shrink-0 text-xs shadow-xs">
              <button
                onClick={() => setFilters((prev) => ({ ...prev, agentType: 'all' }))}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  filters.agentType === 'all'
                    ? 'bg-[#e8f0fe] text-[#1a73e8] font-bold'
                    : 'text-[#5f6368] hover:text-[#202124]'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilters((prev) => ({ ...prev, agentType: 'no-code' }))}
                className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 transition-all ${
                  filters.agentType === 'no-code'
                    ? 'bg-[#e6f4ea] text-[#137333] font-bold border border-[#ceead6]'
                    : 'text-[#5f6368] hover:text-[#202124]'
                }`}
              >
                <Zap className="w-3 h-3 text-[#1e8e3e]" /> No-Code ({noCodeCount})
              </button>
              <button
                onClick={() => setFilters((prev) => ({ ...prev, agentType: 'high-code' }))}
                className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 transition-all ${
                  filters.agentType === 'high-code'
                    ? 'bg-[#e8f0fe] text-[#1a73e8] font-bold border border-[#aecbfa]'
                    : 'text-[#5f6368] hover:text-[#202124]'
                }`}
              >
                <Code className="w-3 h-3 text-[#1a73e8]" /> Google ADK
              </button>
            </div>

            {/* Advanced Filters Toggle Button */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <button
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 w-full md:w-auto shadow-xs ${
                  activeFilterCount > 0
                    ? 'bg-[#e8f0fe] border-[#1a73e8] text-[#1a73e8]'
                    : 'bg-white border-[#dadce0] text-[#3c4043] hover:bg-[#f1f3f4]'
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Filter Engine</span>
                {activeFilterCount > 0 && (
                  <span className="w-4 h-4 rounded-full bg-[#1a73e8] text-white text-[10px] flex items-center justify-center font-bold">
                    {activeFilterCount}
                  </span>
                )}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAdvancedFilters ? 'rotate-180' : ''}`} />
              </button>

              {activeFilterCount > 0 && (
                <button
                  onClick={handleResetFilters}
                  title="Reset all filters"
                  className="p-2 rounded-xl bg-white border border-[#dadce0] text-[#5f6368] hover:text-[#202124] hover:bg-[#f1f3f4] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Expandable Advanced Filters Row */}
          {showAdvancedFilters && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#dadce0] text-xs animate-fade-in">
              {/* Directorate Filter */}
              <div>
                <label className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block mb-1">
                  Directorate (15 Total)
                </label>
                <select
                  value={filters.directorateId}
                  onChange={(e) => setFilters((prev) => ({ ...prev, directorateId: e.target.value }))}
                  className="w-full p-2 bg-white border border-[#dadce0] rounded-xl text-[#202124] focus:border-[#1a73e8] focus:outline-none font-medium"
                >
                  <option value="all">All 15 Directorates</option>
                  {TELCO_DIRECTORATES.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.acronym} - {d.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Actor Tag Filter */}
              <div>
                <label className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block mb-1">
                  Actor / Operator Tag
                </label>
                <select
                  value={filters.actorTag}
                  onChange={(e) => setFilters((prev) => ({ ...prev, actorTag: e.target.value }))}
                  className="w-full p-2 bg-white border border-[#dadce0] rounded-xl text-[#202124] focus:border-[#1a73e8] focus:outline-none font-medium"
                >
                  {ACTOR_TAG_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* eTOM Domain Filter */}
              <div>
                <label className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block mb-1">
                  eTOM Level 2/3 Process Domain
                </label>
                <select
                  value={filters.etomDomain}
                  onChange={(e) => setFilters((prev) => ({ ...prev, etomDomain: e.target.value }))}
                  className="w-full p-2 bg-white border border-[#dadce0] rounded-xl text-[#202124] focus:border-[#1a73e8] focus:outline-none font-medium"
                >
                  {ETOM_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* ODA Component Filter */}
              <div>
                <label className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider block mb-1">
                  ODA Microservice Boundary
                </label>
                <select
                  value={filters.odaComponent}
                  onChange={(e) => setFilters((prev) => ({ ...prev, odaComponent: e.target.value }))}
                  className="w-full p-2 bg-white border border-[#dadce0] rounded-xl text-[#202124] focus:border-[#1a73e8] focus:outline-none font-medium"
                >
                  {ODA_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Active Filter Result Stats Banner */}
          <div className="flex items-center justify-between text-[11px] text-[#5f6368] pt-1.5 border-t border-[#dadce0]">
            <div className="flex items-center gap-3">
              <span className="font-medium text-[#3c4043]">
                Matching Results: <strong className="text-[#1a73e8] font-bold">{totalMatches.directorates}</strong> Directorates •{' '}
                <strong className="text-[#137333] font-bold">{totalMatches.journeys}</strong> Process Journeys •{' '}
                <strong className="text-[#b06000] font-bold">{totalMatches.agents}</strong> Agents
              </span>
            </div>

            {activeFilterCount > 0 && (
              <span className="text-[#5f6368] text-[10px] font-medium bg-white px-2 py-0.5 rounded border border-[#dadce0]">
                {activeFilterCount} active filters
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
