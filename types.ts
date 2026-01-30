export interface GuideStep {
  id: number;
  title: string;
  description: string;
  details?: string[]; // Bullet points for extra detail
  tip?: string; // Optional helpful tip
}

export interface Guide {
  id: string;
  title: string;
  category: string;
  steps: GuideStep[];
}

export enum GuideCategory {
  SIMPLES = 'Simples Nacional',
  MEI = 'MEI',
  LUCRO_PRESUMIDO = 'Lucro Presumido',
  OUTROS = 'Outros',
}