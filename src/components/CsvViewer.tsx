import React, { useState, useMemo } from 'react';
import {
  Search,
  Download,
  FileSpreadsheet,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  X,
  Archive,
  Check,
  Table as TableIcon,
} from 'lucide-react';
import { parseCsv } from '../utils/csvParser';
import { createZipArchive } from '../utils/zipUtils';
import type { CsvViewerProps, CsvTableData } from '../types/csv';

export const CsvViewer: React.FC<CsvViewerProps> = ({
  title,
  dataset,
  tables,
  rawCsv,
  filename = 'dataset.csv',
  tmfApi,
  defaultRowsPerPage = 10,
  className = '',
}) => {
  // Normalize dataset or tables array into unified table objects
  const tableList: CsvTableData[] = useMemo(() => {
    if (dataset && dataset.tables && dataset.tables.length > 0) {
      return dataset.tables.map((t, idx) => ({
        id: `table-${idx}`,
        tableName: t.tableName,
        filename: t.filename || `${t.tableName.toLowerCase().replace(/\s+/g, '_')}.csv`,
        headers: t.headers,
        rows: t.rows,
        rawCsv: t.rawCsv,
        csvContent: t.rawCsv,
      }));
    }

    if (tables && tables.length > 0) {
      return tables.map((t, idx) => ({
        id: (t as CsvTableData).id || `table-${idx}`,
        tableName: t.tableName,
        filename: t.filename || `${t.tableName.toLowerCase().replace(/\s+/g, '_')}.csv`,
        headers: t.headers,
        rows: t.rows,
        rawCsv: t.rawCsv || (t as CsvTableData).csvContent,
        csvContent: (t as CsvTableData).csvContent || t.rawCsv,
        description: (t as CsvTableData).description,
        tmfApi: (t as CsvTableData).tmfApi,
      }));
    }

    if (rawCsv) {
      return [
        {
          id: 'table-0',
          tableName: title || 'CSV Table Dataset',
          filename: filename,
          rawCsv: rawCsv,
          csvContent: rawCsv,
          tmfApi: tmfApi,
        },
      ];
    }

    return [];
  }, [dataset, tables, rawCsv, title, filename, tmfApi]);

  const [activeTableIdx, setActiveTableIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState<number>(defaultRowsPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [downloadedZip, setDownloadedZip] = useState(false);
  const [downloadedSingle, setDownloadedSingle] = useState(false);

  const currentTable = tableList[activeTableIdx] || tableList[0];

  // Get or parse headers and rows for current table
  const parsedData = useMemo(() => {
    if (!currentTable) return { headers: [], rows: [] };

    // If pre-parsed headers exist
    if (currentTable.headers && currentTable.headers.length > 0) {
      return {
        headers: currentTable.headers,
        rows: currentTable.rows || [],
      };
    }

    // Parse raw CSV content
    const content = currentTable.rawCsv || currentTable.csvContent || '';
    return parseCsv(content);
  }, [currentTable]);

  // Generate full CSV string representation for single download
  const currentCsvString = useMemo(() => {
    if (!currentTable) return '';
    if (currentTable.rawCsv || currentTable.csvContent) {
      return currentTable.rawCsv || currentTable.csvContent || '';
    }
    if (parsedData.headers.length > 0) {
      const headerLine = parsedData.headers.map((h) => `"${String(h ?? '').replace(/"/g, '""')}"`).join(',');
      const rowLines = parsedData.rows.map((row) =>
        row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(',')
      );
      return [headerLine, ...rowLines].join('\n');
    }
    return '';
  }, [currentTable, parsedData]);

  // Filter rows based on live search query
  const filteredRows = useMemo(() => {
    if (!searchQuery.trim()) return parsedData.rows;
    const q = searchQuery.toLowerCase();
    return parsedData.rows.filter((row) =>
      row.some((cell) => String(cell ?? '').toLowerCase().includes(q))
    );
  }, [parsedData.rows, searchQuery]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredRows.length / rowsPerPage));
  const validCurrentPage = Math.max(1, Math.min(currentPage, totalPages));

  const paginatedRows = useMemo(() => {
    const start = (validCurrentPage - 1) * rowsPerPage;
    return filteredRows.slice(start, start + rowsPerPage);
  }, [filteredRows, validCurrentPage, rowsPerPage]);

  // 1-Click Single Table CSV Download
  const handleDownloadSingle = () => {
    if (!currentTable || !currentCsvString) return;
    const blob = new Blob([currentCsvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      currentTable.filename ||
      `${currentTable.tableName.toLowerCase().replace(/\s+/g, '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadedSingle(true);
    setTimeout(() => setDownloadedSingle(false), 2000);
  };

  // 1-Click Multi-Table ZIP Download
  const handleDownloadZip = () => {
    if (tableList.length === 0) return;

    const zipFiles = tableList.map((t) => {
      let content = t.rawCsv || t.csvContent || '';
      if (!content && t.headers && t.rows) {
        const headerLine = t.headers.map((h) => `"${String(h ?? '').replace(/"/g, '""')}"`).join(',');
        const rowLines = t.rows.map((row) =>
          row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(',')
        );
        content = [headerLine, ...rowLines].join('\n');
      }
      return {
        filename: t.filename || `${t.tableName.toLowerCase().replace(/\s+/g, '_')}.csv`,
        content: content,
      };
    });

    const zipBlob = createZipArchive(zipFiles);
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement('a');
    a.href = url;
    const zipName = (title || dataset?.sourceSystem || 'telco_journey_csv_package')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_');
    a.download = `${zipName}.zip`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadedZip(true);
    setTimeout(() => setDownloadedZip(false), 2000);
  };

  if (tableList.length === 0) {
    return (
      <div className={`p-6 text-center text-xs text-[#5f6368] bg-white rounded-2xl border border-[#dadce0] ${className}`}>
        No CSV dataset available.
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-2xl border border-[#dadce0] overflow-hidden shadow-xs space-y-0 ${className}`}>
      {/* Top Header Bar */}
      <div className="bg-[#f8f9fa] px-4 py-3 border-b border-[#dadce0] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="p-1.5 rounded-lg bg-[#e8f0fe] text-[#1a73e8] border border-[#aecbfa]">
            <FileSpreadsheet className="w-4 h-4 text-[#1a73e8]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-xs font-extrabold text-[#202124]">
                {title || currentTable?.tableName}
              </h4>
              {dataset?.sourceSystem && (
                <span className="px-2 py-0.5 rounded-full bg-[#f1f3f4] text-[#3c4043] text-[10px] font-bold border border-[#dadce0]">
                  Source: {dataset.sourceSystem}
                </span>
              )}
            </div>
            {currentTable?.description && (
              <p className="text-[10px] text-[#5f6368] font-medium">{currentTable.description}</p>
            )}
          </div>
          {(currentTable?.tmfApi || tmfApi) && (
            <span className="px-2 py-0.5 rounded bg-[#e6f4ea] text-[#137333] text-[10px] font-mono font-bold border border-[#ceead6]">
              {currentTable?.tmfApi || tmfApi}
            </span>
          )}
        </div>

        {/* Download Action Buttons */}
        <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
          {tableList.length > 1 && (
            <button
              onClick={handleDownloadZip}
              className="px-3 py-1.5 rounded-lg bg-[#1e8e3e] hover:bg-[#137333] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
              title="Download all tables as a ZIP archive"
            >
              {downloadedZip ? <Check className="w-3.5 h-3.5" /> : <Archive className="w-3.5 h-3.5" />}
              <span>{downloadedZip ? 'ZIP Downloaded!' : 'Download All (ZIP)'}</span>
            </button>
          )}

          <button
            onClick={handleDownloadSingle}
            className="px-3 py-1.5 rounded-lg bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
            title="Download current table as CSV"
          >
            {downloadedSingle ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
            <span>{downloadedSingle ? 'CSV Downloaded!' : 'Download CSV'}</span>
          </button>
        </div>
      </div>

      {/* Multi-Table Journey Tabs (rendered if > 1 table) */}
      {tableList.length > 1 && (
        <div className="flex items-center gap-1.5 px-4 pt-2 bg-[#f8f9fa] border-b border-[#dadce0] overflow-x-auto">
          {tableList.map((t, idx) => {
            const tableRowsCount = t.rows?.length || parseCsv(t.rawCsv || t.csvContent || '').rows.length;
            const isActive = activeTableIdx === idx;

            return (
              <button
                key={t.id || idx}
                onClick={() => {
                  setActiveTableIdx(idx);
                  setCurrentPage(1);
                  setSearchQuery('');
                }}
                className={`px-3.5 py-1.5 rounded-t-lg text-xs font-bold transition-all flex items-center gap-2 border-t border-x shrink-0 ${
                  isActive
                    ? 'bg-white text-[#1a73e8] border-[#dadce0] border-b-transparent shadow-xs'
                    : 'bg-[#f1f3f4] text-[#5f6368] hover:bg-[#e8eaed] border-transparent'
                }`}
              >
                <TableIcon className={`w-3 h-3 ${isActive ? 'text-[#1a73e8]' : 'text-[#5f6368]'}`} />
                <span>{t.tableName}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  isActive ? 'bg-[#e8f0fe] text-[#1a73e8]' : 'bg-[#e8eaed] text-[#5f6368]'
                }`}>
                  {tableRowsCount}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Search & Control Toolbar */}
      <div className="p-3 bg-white border-b border-[#dadce0] flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Live Search Field */}
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#5f6368]" />
          <input
            type="text"
            placeholder="Search table rows..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-9 pr-7 py-1.5 bg-[#f8f9fa] border border-[#dadce0] rounded-xl text-xs text-[#202124] placeholder-[#5f6368] focus:outline-none focus:border-[#1a73e8]"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setCurrentPage(1);
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#5f6368] hover:text-[#202124]"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Rows Per Page & Record Counter */}
        <div className="flex items-center gap-3 text-xs text-[#5f6368] w-full sm:w-auto justify-between sm:justify-end">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-medium">Rows per page:</span>
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value) as 10 | 25 | 50);
                setCurrentPage(1);
              }}
              className="bg-[#f8f9fa] border border-[#dadce0] rounded-lg px-2 py-1 text-xs font-bold text-[#202124] focus:outline-none focus:border-[#1a73e8]"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          <span className="font-medium text-[11px]">
            {filteredRows.length > 0 ? (
              <>
                {(validCurrentPage - 1) * rowsPerPage + 1}-
                {Math.min(validCurrentPage * rowsPerPage, filteredRows.length)} of {filteredRows.length} rows
              </>
            ) : (
              '0 records'
            )}
          </span>
        </div>
      </div>

      {/* Formatted HTML Table Grid */}
      <div className="overflow-x-auto max-h-[420px]">
        <table className="w-full text-xs text-left border-collapse">
          <thead className="bg-[#f1f3f4] text-[#202124] sticky top-0 z-10 border-b border-[#dadce0]">
            <tr>
              {parsedData.headers.map((head, idx) => (
                <th
                  key={idx}
                  className="px-3.5 py-2.5 font-extrabold uppercase tracking-wider text-[10px] text-[#3c4043] border-r border-[#dadce0] last:border-r-0 whitespace-nowrap bg-[#f1f3f4]"
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dadce0]">
            {paginatedRows.length > 0 ? (
              paginatedRows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={`transition-colors hover:bg-[#e8f0fe]/60 ${
                    rIdx % 2 === 0 ? 'bg-white' : 'bg-[#f8f9fa]'
                  }`}
                >
                  {row.map((cell, cIdx) => {
                    const cellStr = String(cell ?? '');
                    const uppercaseCell = cellStr.toUpperCase();
                    const isBoolTrue = uppercaseCell === 'TRUE' || uppercaseCell === 'YES';
                    const isBoolFalse = uppercaseCell === 'FALSE' || uppercaseCell === 'NO';
                    const isCritical =
                      uppercaseCell.includes('CRITICAL') ||
                      uppercaseCell.includes('HIGH') ||
                      uppercaseCell.includes('FAILED') ||
                      uppercaseCell.includes('ERROR');
                    const isPassed =
                      uppercaseCell.includes('PASSED') ||
                      uppercaseCell.includes('ACTIVE') ||
                      uppercaseCell.includes('SUCCESS');

                    return (
                      <td
                        key={cIdx}
                        className="px-3.5 py-2 border-r border-[#dadce0] last:border-r-0 font-mono text-[11px] text-[#202124] whitespace-nowrap"
                      >
                        {isBoolTrue ? (
                          <span className="px-2 py-0.5 rounded bg-[#e6f4ea] text-[#137333] font-bold text-[10px] border border-[#ceead6]">
                            TRUE
                          </span>
                        ) : isBoolFalse ? (
                          <span className="px-2 py-0.5 rounded bg-[#fce8e6] text-[#c5221f] font-bold text-[10px] border border-[#fad2cf]">
                            FALSE
                          </span>
                        ) : isCritical ? (
                          <span className="px-2 py-0.5 rounded bg-[#fce8e6] text-[#c5221f] font-bold text-[10px] border border-[#fad2cf]">
                            {cellStr}
                          </span>
                        ) : isPassed ? (
                          <span className="px-2 py-0.5 rounded bg-[#e6f4ea] text-[#137333] font-bold text-[10px] border border-[#ceead6]">
                            {cellStr}
                          </span>
                        ) : (
                          cellStr
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={parsedData.headers.length || 1}
                  className="py-8 text-center text-xs text-[#5f6368]"
                >
                  No matching CSV records found for "{searchQuery}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Pagination Bar */}
      <div className="px-4 py-2.5 bg-[#f8f9fa] border-t border-[#dadce0] flex items-center justify-between gap-2">
        <span className="text-[11px] text-[#5f6368] font-medium">
          Page {validCurrentPage} of {totalPages}
        </span>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={validCurrentPage === 1}
            className="p-1 rounded hover:bg-[#e8eaed] disabled:opacity-30 disabled:hover:bg-transparent text-[#3c4043] transition-colors"
            title="First Page"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={validCurrentPage === 1}
            className="p-1 rounded hover:bg-[#e8eaed] disabled:opacity-30 disabled:hover:bg-transparent text-[#3c4043] transition-colors"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="px-2.5 py-0.5 rounded bg-white border border-[#dadce0] text-xs font-bold text-[#1a73e8]">
            {validCurrentPage}
          </span>

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={validCurrentPage === totalPages}
            className="p-1 rounded hover:bg-[#e8eaed] disabled:opacity-30 disabled:hover:bg-transparent text-[#3c4043] transition-colors"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={validCurrentPage === totalPages}
            className="p-1 rounded hover:bg-[#e8eaed] disabled:opacity-30 disabled:hover:bg-transparent text-[#3c4043] transition-colors"
            title="Last Page"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
