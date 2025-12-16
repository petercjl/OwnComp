
export interface DiagnosisFormValues {
  storeName: string;
  ourProductId: string; // Renamed from productId
  competitorIds: string[]; // Changed to array
  dateMode: 'last30' | 'custom';
  startDate: string;
  endDate: string;
}

export interface ReportHistoryItem {
  id: string; // Internal UUID
  taskId: string; // The display ID (e.g., 0b5900...)
  ourProductId: string;
  competitorIds: string[];
  requestTime: string; // ISO String
  expectedCompletionTime: string; // ISO String (T+1 12:00)
  status: 'completed' | 'processing' | 'failed';
  downloadUrl?: string;
}

export interface UserProfile {
  username: string;
  points: number;
  avatarUrl?: string;
}

export type ValidationResult = 
  | { valid: true }
  | { valid: false; reason: 'STORE_NOT_WHITELISTED' | 'CATEGORY_MISMATCH' | 'UNKNOWN'; message: string };
