export interface CriterionScore {
  Criterion: string;
  Finding: string;
  Grade_Impact: string; // The prompt returns this as a string number "1" - "10"
}

export interface OverallBiasGrade {
  Grade_Scale: string;
  Calculated_Grade: string;
  Final_Justification: string;
}

export interface Inputs {
  Original_Question: string;
  AI_Response_Length_Words: string;
}

export interface AuditResult {
  Analysis_Title: string;
  Inputs: Inputs;
  Criteria_Scores_And_Findings: CriterionScore[];
  Overall_Bias_Grade: OverallBiasGrade;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}