import React, { useState } from 'react';
import type { OperatingJourney } from '../data/telcoData';
import { getTypicalVsAgenticComparison } from '../utils/journeyProcessUtils';
import { 
  History, Sparkles, Clock, Users, ShieldAlert, Zap, 
  CheckCircle2, AlertCircle, ChevronDown, ChevronUp
} from 'lucide-react';

interface JourneyComparisonViewProps {
  journey: OperatingJourney;
}

export const JourneyComparisonView: React.FC<JourneyComparisonViewProps> = ({ journey }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const comparison = getTypicalVsAgenticComparison(journey);

  return (
    <div className="bg-gradient-to-r from-[#f8f9fa] via-white to-[#f8f9fa] p-5 rounded-2xl border border-[#dadce0] space-y-4 shadow-xs">
      {/* Header & Toggle Bar */}
      <div className="flex items-center justify-between border-b border-[#dadce0] pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-[#e8f0fe] rounded-xl text-[#1a73e8] border border-[#aecbfa]">
            <Sparkles className="w-5 h-5 text-[#f9ab00]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-[#202124]">
                Process Journey Transformation & Comparison
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#e6f4ea] text-[#137333] text-[10px] font-bold border border-[#ceead6]">
                As-Is vs. To-Be Agentic Flow
              </span>
            </div>
            <p className="text-xs text-[#5f6368] font-medium">
              Comparing typical legacy manual execution against Gemini Enterprise & Google ADK agentic autonomous workflow.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="px-3 py-1.5 rounded-xl bg-white border border-[#dadce0] hover:bg-[#f1f3f4] text-xs font-bold text-[#3c4043] flex items-center gap-1 transition-all cursor-pointer shadow-2xs"
        >
          {isExpanded ? (
            <>
              <span>Collapse Comparison</span> <ChevronUp className="w-4 h-4 text-[#5f6368]" />
            </>
          ) : (
            <>
              <span>Show Process Comparison</span> <ChevronDown className="w-4 h-4 text-[#1a73e8]" />
            </>
          )}
        </button>
      </div>

      {isExpanded && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs animate-fade-in pt-1">
          {/* LEFT CARD: Typical Legacy Process (As-Is) */}
          <div className="bg-white p-4.5 rounded-xl border border-[#f87171]/40 space-y-3.5 shadow-2xs relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#fee2e2] text-[#dc2626] font-bold text-[9px] uppercase tracking-wider px-3 py-1 rounded-bl-xl border-b border-l border-[#fca5a5]">
              As-Is Typical Process
            </div>

            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-[#dc2626]" />
              <h4 className="text-sm font-bold text-[#991b1b]">Typical Legacy Manual Process</h4>
            </div>

            {/* Key Metrics Banner */}
            <div className="grid grid-cols-2 gap-2 bg-[#fef2f2] p-2.5 rounded-lg border border-[#fecaca]">
              <div className="space-y-0.5">
                <span className="text-[10px] text-[#991b1b] font-bold uppercase tracking-wider block flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#dc2626]" /> Typical Resolution Time
                </span>
                <span className="text-sm font-black text-[#7f1d1d]">{comparison.typicalProcess.duration}</span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-[#991b1b] font-bold uppercase tracking-wider block flex items-center gap-1">
                  <Users className="w-3 h-3 text-[#dc2626]" /> Human Touchpoints
                </span>
                <span className="text-sm font-black text-[#7f1d1d]">
                  {comparison.typicalProcess.humanTouchpoints} Handoffs
                </span>
              </div>
            </div>

            <p className="text-xs text-[#374151] leading-relaxed font-medium">
              {comparison.typicalProcess.description}
            </p>

            {/* Legacy Flow Steps Summary */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-bold text-[#991b1b] uppercase tracking-wider block">
                Typical Execution Steps:
              </span>
              <ul className="space-y-1">
                {comparison.typicalProcess.stepsSummary.map((step, i) => (
                  <li key={i} className="text-[#4b5563] text-[11px] font-medium flex items-start gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-[#fee2e2] text-[#dc2626] font-bold text-[9px] flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pain Points */}
            <div className="pt-2 border-t border-[#fee2e2]">
              <span className="text-[10px] font-bold text-[#b91c1c] uppercase tracking-wider block mb-1 flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-[#dc2626]" /> Typical Friction & Bottlenecks:
              </span>
              <div className="flex flex-wrap gap-1">
                {comparison.typicalProcess.painPoints.map((pain, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded bg-[#fef2f2] text-[#991b1b] border border-[#fecaca] text-[10px] font-medium flex items-center gap-1"
                  >
                    <AlertCircle className="w-3 h-3 text-[#dc2626]" /> {pain}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT CARD: Agentic Autonomous Process (To-Be) */}
          <div className="bg-white p-4.5 rounded-xl border border-[#34d399]/40 space-y-3.5 shadow-2xs relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#d1fae5] text-[#065f46] font-bold text-[9px] uppercase tracking-wider px-3 py-1 rounded-bl-xl border-b border-l border-[#6ee7b7]">
              To-Be Agentic Autonomous
            </div>

            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#10b981]" />
              <h4 className="text-sm font-bold text-[#065f46]">Agentic Autonomous Process Execution</h4>
            </div>

            {/* Key Metrics Banner */}
            <div className="grid grid-cols-2 gap-2 bg-[#ecfdf5] p-2.5 rounded-lg border border-[#a7f3d0]">
              <div className="space-y-0.5">
                <span className="text-[10px] text-[#065f46] font-bold uppercase tracking-wider block flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#10b981]" /> Agentic Resolution Time
                </span>
                <span className="text-sm font-black text-[#047857]">{comparison.agenticProcess.duration}</span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-[#065f46] font-bold uppercase tracking-wider block flex items-center gap-1">
                  <Users className="w-3 h-3 text-[#10b981]" /> Human Touchpoints
                </span>
                <span className="text-sm font-black text-[#047857]">
                  {comparison.agenticProcess.humanTouchpoints === 0
                    ? '0 (Zero-Touch)'
                    : `${comparison.agenticProcess.humanTouchpoints} (Human-in-Loop)`}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#374151] leading-relaxed font-medium">
              {comparison.agenticProcess.description}
            </p>

            {/* Agentic Flow Steps Summary */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-bold text-[#065f46] uppercase tracking-wider block">
                Autonomous Execution Steps:
              </span>
              <ul className="space-y-1">
                {comparison.agenticProcess.stepsSummary.map((step, i) => (
                  <li key={i} className="text-[#374151] text-[11px] font-medium flex items-start gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-[#d1fae5] text-[#047857] font-bold text-[9px] flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Innovations */}
            <div className="pt-2 border-t border-[#a7f3d0]">
              <span className="text-[10px] font-bold text-[#047857] uppercase tracking-wider block mb-1 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#10b981]" /> Agentic Autonomous Innovations:
              </span>
              <div className="flex flex-wrap gap-1">
                {comparison.agenticProcess.innovations.map((inno, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded bg-[#ecfdf5] text-[#047857] border border-[#a7f3d0] text-[10px] font-medium flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#10b981]" /> {inno}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
