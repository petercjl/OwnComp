
import React from 'react';
import { Clock, FileText, CheckCircle2, AlertTriangle, Loader2, Download, ArrowRight } from 'lucide-react';
import { ReportHistoryItem } from '../types';

interface HistoryPanelProps {
  history: ReportHistoryItem[];
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history }) => {
  return (
    <div className="w-[420px] border-l border-gray-100 bg-white flex flex-col h-full flex-shrink-0 font-sans z-20">
      <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-white/50 backdrop-blur-sm">
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
            <Clock className="w-4 h-4 text-indigo-600" />
          </div>
          历史报告
        </h2>
        <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
          {history.length} ITEMS
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#F8FAFC] custom-scrollbar">
        {history.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
               <FileText className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-gray-900 font-semibold mb-2">暂无历史报告</h3>
            <p className="text-sm text-gray-500 max-w-[200px]">
              提交您的第一个诊断请求，AI 分析报告将显示在这里。
            </p>
          </div>
        ) : (
          history.map((item) => (
            <div 
              key={item.id} 
              className="bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_20px_-4px_rgba(0,0,0,0.1)] hover:border-blue-100 hover:-translate-y-1 transition-all duration-300 relative group"
            >
               {/* Header: Status & Task ID */}
               <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Task ID</div>
                    <div className="font-mono text-xs font-medium text-gray-600 bg-gray-50 px-1.5 py-0.5 rounded break-all max-w-[140px]">
                      {item.taskId}
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 border shadow-sm
                    ${item.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                      item.status === 'processing' ? 'bg-blue-50 text-blue-700 border-blue-100' : 
                      'bg-rose-50 text-rose-700 border-rose-100'}`
                  }>
                    {item.status === 'completed' && <CheckCircle2 className="w-3 h-3" />}
                    {item.status === 'processing' && <Loader2 className="w-3 h-3 animate-spin" />}
                    {item.status === 'failed' && <AlertTriangle className="w-3 h-3" />}
                    {item.status === 'completed' ? '已完成' : item.status === 'processing' ? '处理中' : '失败'}
                  </span>
               </div>

               {/* Content Grid */}
               <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-gray-50/80 p-2.5 rounded-lg border border-gray-100">
                    <span className="text-[10px] text-gray-400 block mb-0.5">本品 ID</span>
                    <span className="font-semibold text-sm text-gray-800 font-mono">{item.ourProductId}</span>
                  </div>
                  <div className="bg-gray-50/80 p-2.5 rounded-lg border border-gray-100">
                    <span className="text-[10px] text-gray-400 block mb-1">竞品组</span>
                    <div className="flex flex-wrap gap-1">
                      {item.competitorIds.length > 0 ? (
                        item.competitorIds.map((id, idx) => (
                          <span key={idx} className="font-mono text-[10px] bg-white border border-gray-200 px-1.5 py-0.5 rounded text-gray-600 leading-none">
                            {id}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-gray-400">-</span>
                      )}
                    </div>
                  </div>
               </div>

               {/* Timeline */}
               <div className="space-y-2 mb-5">
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">请求时间</span>
                    <span className="text-gray-500 font-mono">
                      {new Date(item.requestTime).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour:'2-digit', minute:'2-digit'})}
                    </span>
                 </div>
                 {item.status === 'processing' && (
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-blue-500 font-medium">预计完成</span>
                        <span className="text-blue-600 font-bold font-mono">
                        {new Date(item.expectedCompletionTime).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour:'2-digit', minute:'2-digit'})}
                        </span>
                    </div>
                 )}
               </div>

               {/* Action Area */}
               <div className="pt-3 border-t border-gray-50">
                   {item.status === 'completed' ? (
                       <button className="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all bg-gray-900 text-white hover:bg-black hover:shadow-lg shadow-gray-200 group-hover:scale-[1.02]">
                         <Download className="w-4 h-4" />
                         下载分析报告
                       </button>
                   ) : (
                       <div className="w-full py-2.5 rounded-xl bg-gray-50 text-gray-400 text-xs font-medium text-center border border-gray-100 flex items-center justify-center gap-2">
                         {item.status === 'processing' ? 'AI 正在生成中...' : '请重试'}
                       </div>
                   )}
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryPanel;
