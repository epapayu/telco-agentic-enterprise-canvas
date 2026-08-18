import React, { useState } from 'react';
import { Copy, Check, Server, Table as TableIcon, Code } from 'lucide-react';
import { CsvViewer } from './CsvViewer';
import type { JourneyCsvDataset } from '../data/types';

interface PayloadViewerProps {
  title: string;
  payload: string;
  format?: 'json' | 'csv' | 'text';
  tmfApi?: string;
  dataset?: JourneyCsvDataset;
}

export const PayloadViewer: React.FC<PayloadViewerProps> = ({
  title,
  payload,
  format = 'json',
  tmfApi,
  dataset,
}) => {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'raw'>(
    format === 'csv' || Boolean(dataset) ? 'grid' : 'raw'
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(payload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isCsvMode = format === 'csv' || Boolean(dataset);

  if (isCsvMode && viewMode === 'grid') {
    return (
      <div className="space-y-2">
        <div className="flex justify-end">
          <button
            onClick={() => setViewMode('raw')}
            className="px-2.5 py-1 rounded-lg bg-[#f1f3f4] hover:bg-[#e8eaed] text-[#3c4043] text-[11px] font-bold flex items-center gap-1 border border-[#dadce0] transition-all"
          >
            <Code className="w-3 h-3 text-[#5f6368]" />
            <span>Switch to Raw CSV Text</span>
          </button>
        </div>
        <CsvViewer dataset={dataset} rawCsv={payload} title={title} tmfApi={tmfApi} />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#dadce0] overflow-hidden shadow-xs">
      {/* Header Bar */}
      <div className="bg-[#f8f9fa] px-4 py-2.5 border-b border-[#dadce0] flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded bg-[#e8f0fe] text-[#1a73e8]">
            <Server className="w-3.5 h-3.5 text-[#1a73e8]" />
          </div>
          <span className="text-xs font-bold text-[#202124]">{title}</span>

          {tmfApi && (
            <span className="px-2 py-0.5 rounded bg-[#e6f4ea] text-[#137333] text-[10px] font-mono font-bold border border-[#ceead6]">
              {tmfApi}
            </span>
          )}

          <span className="px-2 py-0.5 rounded bg-[#f1f3f4] text-[#5f6368] text-[10px] uppercase font-bold border border-[#dadce0]">
            {format}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {isCsvMode && (
            <button
              onClick={() => setViewMode('grid')}
              className="px-2.5 py-1 rounded-lg bg-[#e8f0fe] text-[#1a73e8] border border-[#aecbfa] text-[11px] font-bold flex items-center gap-1 hover:bg-[#d2e3fc] transition-all"
            >
              <TableIcon className="w-3 h-3 text-[#1a73e8]" />
              <span>Switch to Tabular Grid</span>
            </button>
          )}

          <button
            onClick={handleCopy}
            className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#f1f3f4] text-[#3c4043] hover:text-[#202124] border border-[#dadce0] text-[11px] font-bold flex items-center gap-1 transition-all shadow-2xs"
          >
            {copied ? <Check className="w-3 h-3 text-[#1e8e3e]" /> : <Copy className="w-3 h-3 text-[#1a73e8]" />}
            <span>{copied ? 'Copied!' : 'Copy Dataset'}</span>
          </button>
        </div>
      </div>

      {/* Code / Content Area */}
      <div className="p-4 bg-[#f8f9fa] overflow-x-auto max-h-[360px] border-t border-[#dadce0]">
        <pre className="text-xs font-mono text-[#202124] leading-relaxed">
          <code>{payload}</code>
        </pre>
      </div>
    </div>
  );
};
