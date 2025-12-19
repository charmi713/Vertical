
export enum StudioType {
  HEALTHCARE = 'healthcare',
  FINANCE = 'finance',
  RETAIL = 'retail',
  EDUCATION = 'education'
}

export interface StudioConfig {
  id: StudioType;
  title: string;
  description: string;
  icon: string;
  color: string;
  accent: string;
  features: string[];
}

export interface AnalysisResult {
  summary: string;
  confidence: number;
  data: any[];
  recommendations: string[];
}
