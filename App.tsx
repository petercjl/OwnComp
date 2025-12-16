import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import DiagnosisForm from './components/DiagnosisForm';
import HistoryPanel from './components/HistoryPanel';
import { DiagnosisFormValues, ReportHistoryItem, UserProfile, ValidationResult } from './types';
import { BackendService } from './services/backendService';
import { Loader2, X, CheckCircle, AlertTriangle, ScanLine, ShieldCheck, CreditCard } from 'lucide-react';

// Mock User Data
const MOCK_USER: UserProfile = {
  username: 'tly',
  points: 99016
};

// Modal Steps
type ModalStep = 'NONE' | 'VALIDATING' | 'ERROR' | 'PAYMENT' | 'SUCCESS';

const App: React.FC = () => {
  const [history, setHistory] = useState<ReportHistoryItem[]>([]);
  const [modalStep, setModalStep] = useState<ModalStep>('NONE');
  const [validationError, setValidationError] = useState<{reason: string, message: string} | null>(null);
  const [pendingFormData, setPendingFormData] = useState<DiagnosisFormValues | null>(null);

  // Initial Data Fetch
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await BackendService.fetchHistory();
        setHistory(data);
      } catch (error) {
        console.error("Failed to load history", error);
      }
    };
    loadHistory();
  }, []);

  // Step 1: Handle Form Submit -> Start Validation
  const handleFormSubmit = async (formData: DiagnosisFormValues) => {
    setPendingFormData(formData);
    setModalStep('VALIDATING');

    try {
      const result = await BackendService.validateDiagnosis(formData);
      
      if (result.valid) {
        setModalStep('PAYMENT');
      } else {
        setValidationError({ reason: result.reason, message: result.message });
        setModalStep('ERROR');
      }
    } catch (err) {
      setValidationError({ reason: 'UNKNOWN', message: '系统繁忙，请稍后重试' });
      setModalStep('ERROR');
    }
  };

  // Step 2: Handle Payment Success -> Submit Actual Job
  const handlePaymentSuccess = async () => {
    if (!pendingFormData) return;
    
    // Show paying/generating...
    // In a real app we might verify payment on backend here.
    
    try {
      const newReport = await BackendService.submitDiagnosis(pendingFormData);
      setHistory(prev => [newReport, ...prev]);
      setModalStep('SUCCESS');
    } catch (e) {
      console.error(e);
      // Handle submission error
    }
  };

  const closeModal = () => {
    setModalStep('NONE');
    setValidationError(null);
    if(modalStep === 'SUCCESS') {
      setPendingFormData(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] font-sans text-gray-900 relative selection:bg-blue-100 selection:text-blue-900">
      {/* Sidebar - Fixed width */}
      <Sidebar user={MOCK_USER} />

      {/* Main Content Area */}
      <div className="flex flex-1 ml-64 h-screen overflow-hidden">
        
        {/* Middle: Diagnosis Form */}
        <main className="flex-1 overflow-hidden flex flex-col relative bg-[#F8FAFC]">
           {/* Subtle background decoration */}
           <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-[#F8FAFC] z-0 pointer-events-none" />
           <DiagnosisForm 
             onSubmit={handleFormSubmit} 
             isLoading={modalStep === 'VALIDATING'} 
           />
        </main>

        {/* Right: History Panel */}
        <aside className="hidden xl:block h-full shadow-[ -5px_0_30px_rgba(0,0,0,0.02)] z-30">
          <HistoryPanel history={history} />
        </aside>

      </div>

      {/* --- MODALS --- */}
      {modalStep !== 'NONE' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          
          {/* VALIDATING SPINNER */}
          {modalStep === 'VALIDATING' && (
             <div className="bg-white rounded-2xl p-10 flex flex-col items-center gap-6 shadow-2xl max-w-sm w-full">
               <div className="relative">
                 <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-25"></div>
                 <div className="relative bg-blue-50 p-4 rounded-full">
                   <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                 </div>
               </div>
               <div className="text-center">
                 <p className="text-lg font-bold text-gray-900 mb-1">正在校验数据</p>
                 <p className="text-sm text-gray-500">AI 引擎正在分析您的输入请求...</p>
               </div>
             </div>
          )}

          {/* ERROR MODAL */}
          {modalStep === 'ERROR' && validationError && (
            <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 ring-1 ring-gray-100">
               <div className="p-8 text-center">
                 <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                   <AlertTriangle className="w-8 h-8 text-rose-500" />
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 mb-2">数据校验未通过</h3>
                 <p className="text-gray-500 mb-8 px-4 leading-relaxed">
                   {validationError.message}
                 </p>
                 <button 
                   onClick={closeModal}
                   className="w-full py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-xl transition-colors"
                 >
                   返回修改
                 </button>
               </div>
            </div>
          )}

          {/* PAYMENT MODAL */}
          {modalStep === 'PAYMENT' && (
             <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 flex justify-between items-start text-white relative overflow-hidden">
                   {/* Decorative Circles */}
                   <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                   <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
                   
                   <div className="relative z-10">
                      <div className="flex items-center gap-2 text-blue-100 text-sm font-medium mb-1">
                        <ShieldCheck className="w-4 h-4" /> 安全支付
                      </div>
                      <h3 className="text-xl font-bold">确认订单</h3>
                   </div>
                   <button onClick={closeModal} className="relative z-10 bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors backdrop-blur-md">
                     <X className="w-5 h-5" />
                   </button>
                </div>

                <div className="p-8">
                   <div className="text-center mb-8">
                     <p className="text-gray-500 text-sm mb-2">本次诊断服务费用</p>
                     <div className="text-5xl font-extrabold text-gray-900 tracking-tight flex items-start justify-center gap-1">
                       <span className="text-2xl mt-1">¥</span>299.00
                     </div>
                   </div>
                   
                   {/* QR Code Placeholder */}
                   <div 
                      className="w-full bg-gray-50 border-2 border-dashed border-blue-200 rounded-2xl p-8 mb-6 cursor-pointer group hover:bg-blue-50/50 transition-colors relative"
                      onClick={handlePaymentSuccess}
                   >
                      <div className="aspect-square w-40 mx-auto bg-white p-2 shadow-sm rounded-lg">
                          {/* Fake QR pattern */}
                          <div className="w-full h-full bg-gray-900 grid grid-cols-6 gap-0.5 p-1 opacity-90">
                             {[...Array(36)].map((_, i) => (
                               <div key={i} className={`w-full h-full ${Math.random() > 0.4 ? 'bg-white' : 'bg-transparent'}`} />
                             ))}
                          </div>
                      </div>
                      <div className="text-center mt-4">
                        <p className="text-sm font-bold text-gray-700 group-hover:text-blue-600 transition-colors">扫码支付</p>
                        <p className="text-xs text-gray-400">点击此处模拟支付成功</p>
                      </div>
                   </div>

                   <div className="flex justify-center gap-4">
                      <div className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-100 bg-gray-50 text-sm font-medium text-gray-600">
                        <div className="w-5 h-5 bg-[#1677FF] rounded flex items-center justify-center text-white text-[10px] font-bold">支</div>
                        支付宝
                      </div>
                      <div className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-100 bg-gray-50 text-sm font-medium text-gray-600">
                        <div className="w-5 h-5 bg-[#09BB07] rounded flex items-center justify-center text-white text-[10px] font-bold">微</div>
                        微信支付
                      </div>
                   </div>
                </div>
             </div>
          )}

          {/* SUCCESS MODAL */}
          {modalStep === 'SUCCESS' && (
             <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl p-8 text-center animate-in zoom-in-95 duration-200 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-emerald-600"></div>
                
                <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-100">
                   <CheckCircle className="w-10 h-10 text-emerald-500" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-2">支付成功</h3>
                <p className="text-gray-500 mb-8 leading-relaxed text-sm">
                  您的诊断请求已提交至 AI 引擎。<br/>
                  预计将在 <span className="text-gray-900 font-bold">T+1 日 12:00</span> 生成报告。
                </p>
                
                <button 
                  onClick={closeModal}
                  className="w-full py-3.5 bg-gray-900 hover:bg-black text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl"
                >
                  查看历史记录
                </button>
             </div>
          )}

        </div>
      )}

    </div>
  );
};

export default App;