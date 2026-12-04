export type CataractVerdict = 'Cataract' | 'Not Cataract';

export type SeverityStage = 'Clear' | 'Mild' | 'Moderate' | 'Severe' | 'Mature / Dense';

export interface CataractTypeDetail {
  id: string;
  name: string;
  code: string;
  present: boolean;
  confidence: number; // e.g. 94.2%
  anatomicalLocation: string;
  morphology: string;
  severityGrade: 'None' | 'Grade 1' | 'Grade 2' | 'Grade 3' | 'Grade 4';
}

export interface LOCS3Scores {
  nuclearOpalescence: number; // NO: 0.1 - 6.0
  nuclearColor: number;       // NC: 0.1 - 6.0
  cortical: number;           // C: 0.1 - 5.0
  posteriorSubcapsular: number; // P: 0.1 - 5.0
}

export interface OpticalMetrics {
  lensOpacityIndex: number; // percentage (0 - 100%)
  transmissionLoss: number; // percentage (0 - 100%)
  estimatedSnellen: string; // e.g. '20/50', '20/20'
  estimatedLogMAR: number;  // e.g. 0.40, 0.00
  backscatterIntensity: number; // 0 - 255 units
  contrastSensitivityReduction: number; // percentage e.g. 24%
}

export interface ImageQualityMetrics {
  pupilCenteringScore: number; // percentage
  focusSharpnessIndex: number; // percentage
  cornealReflectionArtifact: number; // percentage (lower is better)
  illuminationUniformity: number; // percentage
}

export interface CataractReport {
  scanId: string;
  timestamp: string;
  imageUrl: string;
  imageFileName: string;
  imageSizeBytes?: number;
  verdict: CataractVerdict;
  overallConfidence: number; // percentage, e.g. 96.8
  severityStage: SeverityStage;
  primarySubtype: string;
  locs3: LOCS3Scores;
  types: CataractTypeDetail[];
  optical: OpticalMetrics;
  imageQuality: ImageQualityMetrics;
  clinicalNotes: string;
  triageRecommendation: string;
  followUpWindow: string;
}

export interface SampleCase {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  expectedVerdict: CataractVerdict;
  severity: SeverityStage;
}
