export type ReportType = 'Vibration' | 'Thermal' | 'Acoustic' | 'Electrical';

export interface Report {
  id: number;
  name: string;
  size: string;
  type: ReportType;
  date: string;
}