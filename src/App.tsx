import { useState, useMemo, useEffect } from 'react';
import { TELCO_DIRECTORATES } from './data/telcoData';
import type { Directorate } from './data/telcoData';
import { Header } from './components/Header';
import type { FilterState } from './components/Header';
import { KpiSummary } from './components/KpiSummary';
import { DirectorateGrid } from './components/DirectorateGrid';
import { DirectorateView } from './components/DirectorateView';
import { EtomMatrixView } from './components/EtomMatrixView';
import { AdkCodeViewerModal } from './components/AdkCodeViewerModal';
import { Building2, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'directorates' | 'etom'>('directorates');
  const [selectedDirectorate, setSelectedDirectorate] = useState<Directorate | null>(null);

  // Synchronize URL Hash routing with selected directorate webpage
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.includes('/directorate/') || hash.startsWith('#directorate-')) {
        const rawId = hash.includes('/directorate/') 
          ? hash.split('/directorate/')[1] 
          : hash.replace('#directorate-', '');
        const cleanId = rawId.split('?')[0].trim().toLowerCase();
        
        const matched = TELCO_DIRECTORATES.find(
          (d) => d.id.toLowerCase() === cleanId || d.acronym.toLowerCase() === cleanId
        );
        if (matched) {
          setSelectedDirectorate(matched);
          return;
        }
      }
      setSelectedDirectorate(null);
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectDirectorate = (d: Directorate) => {
    setSelectedDirectorate(d);
    window.location.hash = `#/directorate/${d.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToMain = () => {
    setSelectedDirectorate(null);
    window.location.hash = '#/';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ADK Code Viewer Modal State
  const [adkCodeModalState, setAdkCodeModalState] = useState<{
    isOpen: boolean;
    code: string;
    agentName: string;
    agentSpec?: any;
  }>({
    isOpen: false,
    code: '',
    agentName: '',
  });

  // Advanced Multi-Criteria Filter State
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    directorateId: 'all',
    actorTag: 'all',
    agentType: 'all',
    etomDomain: 'all',
    odaComponent: 'all',
  });

  // Filter Directorates, Operating Process Journeys & Agents dynamically
  const filteredDirectorates = useMemo(() => {
    return TELCO_DIRECTORATES.filter((d) => {
      // 1. Directorate ID Filter
      if (filters.directorateId !== 'all' && d.id !== filters.directorateId) {
        return false;
      }

      // 2. Actor Tag Filter
      if (filters.actorTag !== 'all') {
        const tag = filters.actorTag.toLowerCase();
        const hasMatchingActor = d.journeys.some((j) =>
          j.steps.some(
            (s) =>
              s.actor.toLowerCase().includes(tag) ||
              s.name.toLowerCase().includes(tag) ||
              (s.action && s.action.toLowerCase().includes(tag))
          )
        );
        if (!hasMatchingActor) return false;
      }

      // 3. Agent Type Filter
      if (filters.agentType !== 'all') {
        const targetType = filters.agentType.toLowerCase();
        const hasMatchingAgentType =
          d.agents.some((a) => (a.type || '').toLowerCase() === targetType) ||
          d.journeys.some(
            (j) =>
              j.steps.some((s) => {
                if (!s.agentInvolved) return false;
                const target = s.agentInvolved.toLowerCase().trim();
                const matchedAgent = d.agents.find(
                  (a) => a.id.toLowerCase() === target || a.name.toLowerCase() === target
                );
                return matchedAgent
                  ? (matchedAgent.type || '').toLowerCase() === targetType
                  : target.includes(targetType.replace('-', ''));
              }) ||
              j.assignedAgents?.some((a) => (a.type || '').toLowerCase() === targetType) ||
              j.primaryAgents?.some((agentId) => {
                const target = agentId.toLowerCase().trim();
                const matchedAgent = d.agents.find(
                  (a) => a.id.toLowerCase() === target || a.name.toLowerCase() === target
                );
                return matchedAgent && (matchedAgent.type || '').toLowerCase() === targetType;
              })
          );
        if (!hasMatchingAgentType) return false;
      }

      // 4. eTOM Domain Filter
      if (filters.etomDomain !== 'all') {
        const etomQuery = filters.etomDomain.toLowerCase();
        const hasMatchingEtom =
          d.etomFocus?.some((f) => f.toLowerCase().includes(etomQuery)) ||
          d.journeys.some((j) => j.etomDomain?.toLowerCase().includes(etomQuery)) ||
          d.agents.some((a) => a.etomMapping?.toLowerCase().includes(etomQuery));
        if (!hasMatchingEtom) return false;
      }

      // 5. ODA Component Filter
      if (filters.odaComponent !== 'all') {
        const odaQuery = filters.odaComponent.toLowerCase();
        const hasMatchingOda =
          d.odaFocus?.some((f) => f.toLowerCase().includes(odaQuery)) ||
          d.journeys.some((j) => j.odaComponent?.toLowerCase().includes(odaQuery)) ||
          d.agents.some((a) => a.odaMapping?.toLowerCase().includes(odaQuery));
        if (!hasMatchingOda) return false;
      }

      // 6. Global Search Query Filter
      if (filters.searchQuery.trim() !== '') {
        const q = filters.searchQuery.toLowerCase();
        const matchTitle = d.title.toLowerCase().includes(q) || d.acronym.toLowerCase().includes(q);
        const matchDesc = d.description.toLowerCase().includes(q);
        const matchJourney = d.journeys.some(
          (j) =>
            j.name.toLowerCase().includes(q) ||
            j.objective.toLowerCase().includes(q) ||
            j.steps.some((s) => s.name.toLowerCase().includes(q) || (s.action && s.action.toLowerCase().includes(q)) || (s.agentInvolved && s.agentInvolved.toLowerCase().includes(q)))
        );
        const matchAgent = d.agents.some(
          (a) =>
            a.name.toLowerCase().includes(q) ||
            a.description.toLowerCase().includes(q) ||
            a.category.toLowerCase().includes(q) ||
            (a.promptTemplate && a.promptTemplate.toLowerCase().includes(q)) ||
            (a.systemPrompt && a.systemPrompt.toLowerCase().includes(q))
        );

        if (!matchTitle && !matchDesc && !matchJourney && !matchAgent) {
          return false;
        }
      }

      return true;
    });
  }, [filters]);

  // Compute Total Match Metrics
  const totalMatches = useMemo(() => {
    let journeysCount = 0;
    let agentsCount = 0;

    filteredDirectorates.forEach((d) => {
      journeysCount += d.journeys.length;
      agentsCount += d.agents.length;
    });

    return {
      directorates: filteredDirectorates.length,
      journeys: journeysCount,
      agents: agentsCount,
    };
  }, [filteredDirectorates]);

  const handleOpenAdkCode = (code: string, agentName: string, agentSpec?: any) => {
    setAdkCodeModalState({
      isOpen: true,
      code,
      agentName,
      agentSpec,
    });
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#202124] flex flex-col font-sans selection:bg-[#1a73e8] selection:text-white">
      {/* Executive Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        filters={filters}
        setFilters={setFilters}
        totalMatches={totalMatches}
        onGoHome={handleBackToMain}
        selectedDirectorate={selectedDirectorate}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {selectedDirectorate ? (
          /* Separate Web Page View for Selected Directorate */
          <DirectorateView
            directorate={selectedDirectorate}
            onClose={handleBackToMain}
            onOpenAdkCode={handleOpenAdkCode}
            filters={filters}
          />
        ) : (
          /* Main Dashboard View: Catalog & eTOM Matrix */
          <>
            {/* KPI Executive Telemetry Cards */}
            <KpiSummary />

            {/* View Switcher: Directorates Catalog vs eTOM Matrix */}
            {activeTab === 'directorates' && (
              <DirectorateGrid
                directorates={filteredDirectorates}
                onSelectDirectorate={handleSelectDirectorate}
                filters={filters}
              />
            )}

            {activeTab === 'etom' && (
              <EtomMatrixView
                onSelectDirectorate={(d) => {
                  handleSelectDirectorate(d);
                }}
              />
            )}
          </>
        )}
      </main>

      {/* ADK Code & Architecture Graph Modal */}
      {adkCodeModalState.isOpen && (
        <AdkCodeViewerModal
          code={adkCodeModalState.code}
          agentName={adkCodeModalState.agentName}
          agentSpec={adkCodeModalState.agentSpec}
          onClose={() => setAdkCodeModalState({ isOpen: false, code: '', agentName: '' })}
        />
      )}

      {/* Executive Footer Bar */}
      <footer className="bg-white border-t border-[#dadce0] py-6 px-4 text-xs text-[#5f6368] mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1a73e8]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#d93025]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#f9ab00]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#1e8e3e]" />
            </div>
            <span className="font-bold text-[#202124]">Telco Agentic Enterprise Canvas</span>
            <span className="text-[#dadce0]">|</span>
            <span className="font-medium">Gemini Enterprise & Google ADK Architecture</span>
          </div>

          <div className="flex items-center gap-4 flex-wrap justify-center font-medium">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1e8e3e]" /> Enterprise Security Approved
            </span>
            <span className="flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-[#1a73e8]" /> TM Forum eTOM & ODA Standardized
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
