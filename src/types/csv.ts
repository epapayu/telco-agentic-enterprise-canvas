import type { JourneyCsvDataset, CsvTable } from '../data/types';

export interface CsvTableData {
  id?: string;
  tableName: string;
  filename?: string;
  headers?: string[];
  rows?: string[][];
  rawCsv?: string;
  csvContent?: string;
  description?: string;
  tmfApi?: string;
}

export interface CsvViewerProps {
  title?: string;
  dataset?: JourneyCsvDataset;
  tables?: CsvTableData[] | CsvTable[];
  rawCsv?: string;
  filename?: string;
  tmfApi?: string;
  defaultRowsPerPage?: 10 | 25 | 50;
  className?: string;
}
