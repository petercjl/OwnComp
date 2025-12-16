
import { DiagnosisFormValues, ReportHistoryItem, ValidationResult } from '../types';

const API_BASE_URL = '/api/v1';

export const BackendService = {
  /**
   * Validates the data before payment.
   * Logic: Returns error if storeName is 'error' or 'fail', otherwise valid.
   */
  validateDiagnosis: async (data: DiagnosisFormValues): Promise<ValidationResult> => {
    console.log(`[Backend] Validating...`, data);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulation logic for demonstration
        if (data.storeName.toLowerCase().includes('error')) {
           resolve({ 
             valid: false, 
             reason: 'STORE_NOT_WHITELISTED', 
             message: '该店铺尚未报白，请联系您的指导老师进行处理。' 
           });
           return;
        }
        if (data.storeName.toLowerCase().includes('fail')) {
           resolve({ 
             valid: false, 
             reason: 'CATEGORY_MISMATCH', 
             message: '竞品商品与本品商品不处于同一个一级类目，请修改竞品ID。' 
           });
           return;
        }
        resolve({ valid: true });
      }, 1500);
    });
  },

  /**
   * Submits the diagnosis after payment.
   */
  submitDiagnosis: async (data: DiagnosisFormValues): Promise<ReportHistoryItem> => {
    return new Promise((resolve) => {
      const now = new Date();
      // Calculate T+1 12:00
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(12, 0, 0, 0);

      setTimeout(() => {
        resolve({
          id: Math.random().toString(36).substring(7),
          taskId: '0b' + Math.random().toString(16).substring(2, 12) + Math.random().toString(16).substring(2, 12),
          ourProductId: data.ourProductId,
          competitorIds: data.competitorIds.filter(id => id.trim() !== ''),
          requestTime: now.toISOString(),
          expectedCompletionTime: tomorrow.toISOString(),
          status: 'processing'
        });
      }, 1000);
    });
  },

  fetchHistory: async (): Promise<ReportHistoryItem[]> => {
    // Mock Data with new structure
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { 
            id: '1', 
            taskId: '0b59003d176544239982', 
            ourProductId: '100234', 
            competitorIds: ['200111', '200112', '200113', '200114', '200115'],
            requestTime: '2023-11-10T10:00:00Z', 
            expectedCompletionTime: '2023-11-11T12:00:00Z',
            status: 'completed',
            downloadUrl: '#'
          },
          { 
            id: '2', 
            taskId: 'a123003d176544237771', 
            ourProductId: '883921', 
            competitorIds: ['991001', '991002', '991003', '991004', '991005'],
            requestTime: '2023-11-14T15:30:00Z', 
            expectedCompletionTime: '2023-11-15T12:00:00Z',
            status: 'processing'
          },
        ]);
      }, 500);
    });
  }
};
