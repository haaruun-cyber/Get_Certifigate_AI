
export interface Certificate {
  id: string;
  fullName: string;
  courseName: string;
  issueDate: string;
  issuer: string;
  grade?: string;
  description?: string;
}

export enum AppState {
  HOME = 'HOME',
  RESULTS = 'RESULTS',
  ADMIN = 'ADMIN'
}

export interface VerificationResult {
  isValid: boolean;
  certificate?: Certificate;
  error?: string;
}
