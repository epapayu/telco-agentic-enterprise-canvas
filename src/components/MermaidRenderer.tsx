import React, { useEffect, useRef, useState, useId } from 'react';
import mermaid from 'mermaid';
import { ZoomIn, ZoomOut, RotateCcw, Copy, Check, AlertCircle } from 'lucide-react';

interface MermaidRendererProps {
  chart: string;
  id?: string;
  className?: string;
}

mermaid.initialize({
  startOnLoad: false,
  theme: 'neutral',
  securityLevel: 'loose',
  fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  flowchart: {
    useMaxWidth: true,
    htmlLabels: true,
    curve: 'basis',
    nodeSpacing: 50,
    rankSpacing: 50,
  },
});

export const MermaidRenderer: React.FC<MermaidRendererProps> = ({
  chart,
  id: customId,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reactId = useId().replace(/:/g, '_');
  const renderId = customId ? `mermaid_${customId.replace(/[^a-zA-Z0-9_]/g, '_')}` : `mermaid_${reactId}`;
  
  const [svgHtml, setSvgHtml] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [copied, setCopied] = useState<boolean>(false);
  const [isRendered, setIsRendered] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    setError(null);
    setIsRendered(false);

    const renderChart = async () => {
      try {
        const uniqueId = `${renderId}_${Date.now()}`;
        // Clean and prepare the chart definition
        const cleanChart = chart.trim();
        if (!cleanChart) {
          if (isMounted) setSvgHtml('');
          return;
        }

        const { svg } = await mermaid.render(uniqueId, cleanChart);
        if (isMounted) {
          setSvgHtml(svg);
          setError(null);
          setIsRendered(true);
        }
      } catch (err: any) {
        console.error('Mermaid render error:', err);
        if (isMounted) {
          setError(err?.message || 'Failed to render Mermaid diagram.');
          setIsRendered(false);
        }
      }
    };

    renderChart();

    return () => {
      isMounted = false;
    };
  }, [chart, renderId]);

  const handleCopy = () => {
    navigator.clipboard.writeText(chart);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(2.5, prev + 0.2));
  const handleZoomOut = () => setZoom((prev) => Math.max(0.4, prev - 0.2));
  const handleResetZoom = () => setZoom(1);

  return (
    <div className={`flex flex-col bg-white rounded-2xl border border-[#dadce0] shadow-xs overflow-hidden ${className}`}>
      {/* Interactive Controls Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#f8f9fa] border-b border-[#dadce0] text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#1e8e3e] animate-pulse"></span>
          <span className="font-extrabold text-[#202124] uppercase tracking-wider text-[10px]">
            Live Rendered Architecture Flowchart
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Zoom Controls */}
          <div className="flex items-center bg-white rounded-xl border border-[#dadce0] p-0.5 shadow-2xs">
            <button
              onClick={handleZoomOut}
              title="Zoom Out"
              className="p-1.5 rounded-lg text-[#5f6368] hover:text-[#202124] hover:bg-[#f1f3f4] transition-colors"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-bold text-[#3c4043] px-2 min-w-[40px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              title="Zoom In"
              className="p-1.5 rounded-lg text-[#5f6368] hover:text-[#202124] hover:bg-[#f1f3f4] transition-colors"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleResetZoom}
              title="Reset Zoom"
              className="p-1.5 rounded-lg text-[#5f6368] hover:text-[#202124] hover:bg-[#f1f3f4] transition-colors ml-0.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="px-2.5 py-1.5 rounded-xl bg-white border border-[#dadce0] hover:bg-[#f1f3f4] text-[#3c4043] text-[10px] font-bold flex items-center gap-1 shadow-2xs transition-all"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-[#1e8e3e]" /> Copied Source
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-[#1a73e8]" /> Copy Mermaid
              </>
            )}
          </button>
        </div>
      </div>

      {/* Render Canvas Area */}
      <div 
        ref={containerRef}
        className="p-6 bg-white overflow-auto min-h-[380px] max-h-[600px] flex items-center justify-center relative cursor-grab active:cursor-grabbing"
      >
        {error ? (
          <div className="p-5 rounded-2xl bg-[#fce8e6] border border-[#f5c2cb] text-[#c5221f] text-xs space-y-2 max-w-md">
            <div className="flex items-center gap-2 font-bold">
              <AlertCircle className="w-4 h-4 text-[#d93025]" />
              Failed to render diagram
            </div>
            <p className="text-[11px] font-mono whitespace-pre-wrap">{error}</p>
          </div>
        ) : !isRendered ? (
          <div className="flex flex-col items-center justify-center gap-2 text-[#5f6368]">
            <div className="w-6 h-6 border-2 border-[#1a73e8] border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs font-semibold">Rendering Mermaid Architecture Diagram...</span>
          </div>
        ) : (
          <div
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: 'center center',
              transition: 'transform 0.15s ease-out',
            }}
            className="flex items-center justify-center w-full transition-transform"
            dangerouslySetInnerHTML={{ __html: svgHtml }}
          />
        )}
      </div>

      {/* Footer Instructions */}
      <div className="px-4 py-2 bg-[#f8f9fa] border-t border-[#dadce0] flex items-center justify-between text-[10px] text-[#5f6368] font-medium">
        <span>Interactive diagram rendered dynamically with live zoom controls</span>
        <span className="font-semibold text-[#1a73e8]">SVG Vector Resolution</span>
      </div>
    </div>
  );
};
