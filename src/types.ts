export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  location: string;
  imageUrl: string;
  availability: string;
}

export interface AnalysisResult {
  condition: string;
  severity: 'low' | 'medium' | 'high';
  recommendedSpecialties: string[];
  explanation: string;
  nextSteps: string[];
}
