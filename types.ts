
export type AppView = 'HOME' | 'QUIZ' | 'RESULTS';

export enum Dimension {
  ENERGY = 'Energy Orientation',
  DECISION = 'Decision Style',
  STRUCTURE = 'Structure Preference',
  PROCESSING = 'Emotional Processing'
}

export interface Question {
  id: number;
  text: string;
  dimension: Dimension;
  // If true, 5 (Strongly Agree) maps to the "high" end of the spectrum (e.g. Outward).
  // If false, it maps to the "low" end (e.g. Inward).
  direction: boolean; 
}

export interface ScoreData {
  [Dimension.ENERGY]: number;
  [Dimension.DECISION]: number;
  [Dimension.STRUCTURE]: number;
  [Dimension.PROCESSING]: number;
}

export interface SpectrumResult {
  title: string;
  lowLabel: string;
  highLabel: string;
  description: string;
  strengths: string[];
  watchouts: string[];
  growthPrompt: string;
}
