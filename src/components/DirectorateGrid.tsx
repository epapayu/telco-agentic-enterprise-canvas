import type { Directorate } from '../data/telcoData';
import { 
  Building2, TrendingUp, Server, PackageCheck, Scale, BrainCircuit, 
  Smartphone, Users, DollarSign, Radio, ShieldCheck, ShieldAlert, 
  Megaphone, Compass, Wrench, ChevronRight, Zap, Code, Workflow, Layers
} from 'lucide-react';

interface DirectorateGridProps {
  directorates: Directorate[];
  onSelectDirectorate: (directorate: Directorate) => void;
  filters?: any;
}

// Map string icon names to Lucide Icons dynamically
const ICON_MAP: Record<string, React.ElementType> = {
  Building2,
  TrendingUp,
  Server,
  PackageCheck,
  Scale,
  BrainCircuit,
  Smartphone,
  Users,
  DollarSign,
  Radio,
  ShieldCheck,
  ShieldAlert,
  Megaphone,
  Compass,
  Wrench,
};

export const DirectorateGrid: React.FC<DirectorateGridProps> = ({
  directorates,
  onSelectDirectorate,
}) => {
  return (
    <div className="space-y-4">
      {/* Sub-header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-[#dadce0] shadow-xs">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#1a73e8]" />
          <h2 className="text-xs font-bold text-[#202124] uppercase tracking-wider">
            Telco Directorate Blueprint Catalog ({directorates.length} of 15 Active)
          </h2>
        </div>

        {/* Info pills */}
        <div className="flex items-center gap-2 text-xs flex-wrap">
          <span className="px-2.5 py-1 rounded-lg bg-[#f1f3f4] text-[#3c4043] border border-[#dadce0] text-[10px] font-bold">
            Google ADK Multi-Agent Architecture
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-[#e6f4ea] text-[#137333] border border-[#ceead6] text-[10px] font-bold">
            TM Forum eTOM Compliant
          </span>
        </div>
      </div>

      {/* Empty State when zero directorates match filter */}
      {directorates.length === 0 && (
        <div className="glass-panel p-12 rounded-3xl text-center space-y-3 bg-white">
          <div className="w-12 h-12 rounded-2xl bg-[#f1f3f4] border border-[#dadce0] flex items-center justify-center mx-auto text-[#5f6368]">
            <Building2 className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#202124]">No Directorates Match Filter Criteria</h3>
          <p className="text-xs text-[#5f6368] max-w-md mx-auto font-medium">
            Try adjusting your search query, actor tag, eTOM domain, or agent type filters in the header toolbar.
          </p>
        </div>
      )}

      {/* Grid of Directorates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {directorates.map((directorate) => {
          const IconComponent = ICON_MAP[directorate.icon] || Building2;
          const noCodeCount = directorate.agents.filter((a) => a.type === 'no-code').length;
          const highCodeCount = directorate.agents.filter((a) => a.type === 'high-code').length;

          return (
            <div
              key={directorate.id}
              onClick={() => onSelectDirectorate(directorate)}
              className="glass-panel glass-panel-hover p-5 rounded-2xl cursor-pointer flex flex-col justify-between group relative overflow-hidden bg-white border border-[#dadce0] hover:border-[#1a73e8]"
            >
              <div>
                {/* Header Badge & Icon */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-[#f8f9fa] border border-[#dadce0] text-[#1a73e8] shadow-xs group-hover:scale-105 transition-transform group-hover:border-[#1a73e8]/40">
                      <IconComponent className="w-6 h-6 text-[#1a73e8]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold tracking-widest text-[#1a73e8] uppercase bg-[#e8f0fe] px-2 py-0.5 rounded border border-[#aecbfa]">
                        {directorate.acronym}
                      </span>
                      <h3 className="text-base font-bold text-[#202124] group-hover:text-[#1a73e8] transition-colors leading-tight mt-1">
                        {directorate.title}
                      </h3>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#5f6368] group-hover:text-[#1a73e8] group-hover:translate-x-1 transition-all shrink-0" />
                </div>

                {/* Description */}
                <p className="text-xs text-[#5f6368] line-clamp-2 mb-4 leading-relaxed font-medium">
                  {directorate.description}
                </p>

                {/* Key Objectives Bullet Pills */}
                <div className="space-y-1.5 mb-4">
                  <span className="text-[10px] font-bold text-[#5f6368] uppercase tracking-wider">Key Objectives:</span>
                  {directorate.keyObjectives.slice(0, 2).map((obj, i) => (
                    <div key={i} className="text-[11px] text-[#3c4043] flex items-start gap-1.5 leading-snug font-medium">
                      <span className="text-[#1a73e8] font-bold">•</span>
                      <span className="line-clamp-1">{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Agent & Journey Badges */}
              <div className="pt-3 border-t border-[#f1f3f4] flex items-center justify-between text-xs gap-2 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-[#e6f4ea] text-[#137333] border border-[#ceead6] text-[10px] font-bold flex items-center gap-1">
                    <Zap className="w-2.5 h-2.5 text-[#1e8e3e]" /> {noCodeCount} No-Code
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-[#e8f0fe] text-[#1a73e8] border border-[#aecbfa] text-[10px] font-bold flex items-center gap-1">
                    <Code className="w-2.5 h-2.5 text-[#1a73e8]" /> {highCodeCount} ADK
                  </span>
                </div>

                <div className="text-[10px] text-[#5f6368] flex items-center gap-1 font-bold bg-[#f8f9fa] px-2 py-0.5 rounded border border-[#dadce0]">
                  <Workflow className="w-3 h-3 text-[#f9ab00]" />
                  <span>{directorate.journeys.length} Processes</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
