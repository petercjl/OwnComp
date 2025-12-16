
import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  AlertCircle, 
  Plus, 
  Minus, 
  Info, 
  Store, 
  ShoppingBag, 
  Users, 
  Sparkles,
  Search,
  History
} from 'lucide-react';
import { DiagnosisFormValues } from '../types';

interface DiagnosisFormProps {
  onSubmit: (data: DiagnosisFormValues) => void;
  isLoading: boolean;
}

const DiagnosisForm: React.FC<DiagnosisFormProps> = ({ onSubmit, isLoading }) => {
  // Helper to get T-1 (Yesterday)
  const getYesterday = () => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d;
  };

  // Helper to format date YYYY-MM-DD
  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const yesterday = getYesterday();
  const yesterdayStr = formatDate(yesterday);
  
  // Calculate Start Date for "Last 30 Days" (Yesterday - 29 days = 30 days total inclusive, or just -30)
  const last30StartDate = new Date(yesterday);
  last30StartDate.setDate(yesterday.getDate() - 29);
  const last30StartStr = formatDate(last30StartDate);

  const [formData, setFormData] = useState<DiagnosisFormValues>({
    storeName: '',
    ourProductId: '',
    competitorIds: Array(5).fill(''), // Default 5 empty slots
    dateMode: 'last30',
    startDate: last30StartStr,
    endDate: yesterdayStr,
  });

  const [customError, setCustomError] = useState<string>('');

  // Update dates when mode changes
  useEffect(() => {
    if (formData.dateMode === 'last30') {
      setFormData(prev => ({
        ...prev,
        startDate: last30StartStr,
        endDate: yesterdayStr
      }));
    }
  }, [formData.dateMode, yesterdayStr, last30StartStr]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCompetitorChange = (index: number, value: string) => {
    const newIds = [...formData.competitorIds];
    newIds[index] = value;
    setFormData(prev => ({ ...prev, competitorIds: newIds }));
  };

  const addCompetitorRow = () => {
    if (formData.competitorIds.length < 10) {
      setFormData(prev => ({ ...prev, competitorIds: [...prev.competitorIds, ''] }));
    }
  };

  const removeCompetitorRow = (index: number) => {
    if (formData.competitorIds.length > 5) {
      const newIds = formData.competitorIds.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, competitorIds: newIds }));
    }
  };

  // Date Validation Logic
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);

    // Logic: Custom range max 35 days, max date is T-1
    if (newFormData.dateMode === 'custom') {
      const start = new Date(newFormData.startDate);
      const end = new Date(newFormData.endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

      if (end > yesterday) {
        setCustomError('结束日期不能晚于昨天');
      } else if (start > end) {
        setCustomError('开始日期不能晚于结束日期');
      } else if (diffDays > 35) {
        setCustomError('自定义时间范围不能超过35天');
      } else {
        setCustomError('');
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customError) return;
    onSubmit(formData);
  };

  return (
    <div className="flex-1 bg-[#F8FAFC] p-6 md:p-10 overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-10 relative">
           <div className="absolute -left-20 -top-20 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
           <div className="absolute -right-20 -top-20 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
           
           <h1 className="text-3xl font-extrabold text-gray-900 mb-3 flex items-center gap-3 relative z-10">
             <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">竞品洞察</span>
             <Sparkles className="w-6 h-6 text-amber-400 fill-amber-400" />
           </h1>
           <p className="text-gray-500 text-lg relative z-10">
             基于大数据与 AI 模型，全方位对比竞品策略，发现增长机会。
           </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          
          {/* Main Info Card */}
          <div className="bg-white rounded-2xl p-8 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-gray-100/50">
             <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2 pb-4 border-b border-gray-100">
                <Store className="w-5 h-5 text-blue-500" />
                基础信息
             </h3>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Store Name */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                    店铺名称 <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">
                       <Search className="w-5 h-5" />
                    </div>
                    <input
                      type="text"
                      name="storeName"
                      value={formData.storeName}
                      onChange={handleInputChange}
                      placeholder="例如：Nike 官方旗舰店"
                      required
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-50 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 font-medium"
                    />
                  </div>
                </div>

                {/* Our Product ID */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
                    本品ID <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative group">
                     <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">
                       <ShoppingBag className="w-5 h-5" />
                    </div>
                    <input
                      type="text"
                      name="ourProductId"
                      value={formData.ourProductId}
                      onChange={handleInputChange}
                      placeholder="请输入您的商品ID"
                      required
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-50 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 font-medium font-mono"
                    />
                  </div>
                </div>
             </div>
          </div>

          {/* Competitors Card */}
          <div className="bg-white rounded-2xl p-8 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-gray-100/50">
             <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-500" />
                  竞品配置
                </h3>
                <span className="text-xs font-medium px-2 py-1 bg-indigo-50 text-indigo-600 rounded-md">
                   已添加 {formData.competitorIds.length}/10
                </span>
             </div>

             <div className="space-y-4">
                <div className="bg-indigo-50/30 rounded-xl p-6 border border-indigo-100/50">
                  <div className="grid gap-4">
                    {formData.competitorIds.map((id, index) => (
                      <div key={index} className="flex gap-3 items-center group animate-in slide-in-from-left-2 duration-300 fill-mode-backwards" style={{animationDelay: `${index * 50}ms`}}>
                        <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-500 shadow-sm flex-shrink-0 relative">
                           {index + 1}
                           {index < 5 && <span className="absolute -top-1.5 -right-1.5 text-rose-500 font-bold text-base leading-none">*</span>}
                        </div>
                        <div className="relative flex-1">
                          <input
                            type="text"
                            value={id}
                            onChange={(e) => handleCompetitorChange(index, e.target.value)}
                            placeholder={index === 0 ? "主竞品ID (核心对标)" : `辅助竞品ID ${index}`}
                            required={index < 5} 
                            className={`w-full px-4 py-2.5 bg-white border rounded-lg focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all font-mono ${
                              index === 0 ? 'border-indigo-300 shadow-sm' : 'border-gray-200'
                            }`}
                          />
                          {index === 0 && (
                             <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                <span className="text-[10px] font-bold bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">MAIN</span>
                             </div>
                          )}
                          {index < 5 && index > 0 && (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none">
                               <span className="text-[10px] text-rose-300">必填</span>
                            </div>
                          )}
                        </div>
                        {formData.competitorIds.length > 5 && index >= 5 && (
                          <button
                            type="button"
                            onClick={() => removeCompetitorRow(index)}
                            className="p-2.5 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                     <div className="text-xs text-gray-500 flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
                        <Info className="w-3.5 h-3.5 text-indigo-400" />
                        前 5 个竞品 ID 为必填项，建议选择销量相近的商品
                     </div>
                     {formData.competitorIds.length < 10 && (
                      <button
                        type="button"
                        onClick={addCompetitorRow}
                        className="flex items-center gap-1.5 text-sm bg-white border border-gray-200 text-gray-700 font-medium hover:border-indigo-300 hover:text-indigo-600 px-4 py-2 rounded-lg shadow-sm transition-all hover:shadow-md"
                      >
                        <Plus className="w-4 h-4" />
                        添加竞品
                      </button>
                    )}
                  </div>
                </div>
             </div>
          </div>

          {/* Date & Submit Section */}
          <div className="bg-white rounded-2xl p-8 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-gray-100/50">
             <div className="flex flex-col md:flex-row gap-8 items-start">
                
                {/* Date Selection */}
                <div className="flex-1 w-full">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <History className="w-5 h-5 text-teal-500" />
                    时间范围
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex bg-gray-100/80 p-1.5 rounded-xl w-fit">
                      <button
                        type="button"
                        onClick={() => setFormData(p => ({ ...p, dateMode: 'last30' }))}
                        className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                          formData.dateMode === 'last30' 
                            ? 'bg-white text-gray-900 shadow-sm' 
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        最近30天
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData(p => ({ ...p, dateMode: 'custom' }))}
                        className={`px-5 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                          formData.dateMode === 'custom' 
                            ? 'bg-white text-gray-900 shadow-sm' 
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        自定义时间
                      </button>
                    </div>

                    <div className={`flex items-center gap-3 border rounded-xl px-4 py-3 bg-white transition-all ${
                        formData.dateMode === 'last30' ? 'bg-gray-50 border-gray-200 opacity-75' : 'border-teal-200 ring-4 ring-teal-50'
                      }`}>
                        <div className="relative flex-1">
                          <input
                            type="date"
                            name="startDate"
                            value={formData.startDate}
                            onChange={handleDateChange}
                            disabled={formData.dateMode === 'last30'}
                            max={yesterdayStr}
                            min={(() => {
                                const d = new Date();
                                d.setFullYear(d.getFullYear() - 1); 
                                return formatDate(d);
                            })()}
                            className="w-full outline-none text-gray-800 bg-transparent disabled:text-gray-500 font-medium"
                          />
                        </div>
                        <span className="text-gray-400">
                          <Calendar className="w-4 h-4" />
                        </span>
                        <div className="w-4 h-0.5 bg-gray-200 rounded-full"></div>
                        <div className="relative flex-1">
                          <input
                            type="date"
                            name="endDate"
                            value={formData.endDate}
                            onChange={handleDateChange}
                            disabled={formData.dateMode === 'last30'}
                            max={yesterdayStr}
                            className="w-full outline-none text-gray-800 bg-transparent text-right disabled:text-gray-500 font-medium"
                          />
                        </div>
                    </div>

                     {/* Error Message */}
                     <div className="h-5">
                       {customError && (
                          <div className="text-xs text-rose-500 flex items-center gap-1.5 animate-pulse font-medium">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {customError}
                          </div>
                        )}
                     </div>
                  </div>
                </div>

                {/* Submit Action */}
                <div className="w-full md:w-auto flex flex-col justify-end h-full pt-10">
                   <button
                    type="submit"
                    disabled={isLoading || !!customError}
                    className="w-full md:w-48 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-blue-200 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:shadow-none hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 group"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        分析中...
                      </span>
                    ) : (
                      <>
                        生成诊断报告
                        <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-gray-400 text-center mt-3">
                    点击即代表同意《用户服务协议》
                  </p>
                </div>
             </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DiagnosisForm;
