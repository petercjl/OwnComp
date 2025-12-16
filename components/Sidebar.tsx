
import React from 'react';
import { 
  MessageSquare, 
  Palette, 
  LayoutGrid, 
  Star, 
  ScanLine, 
  ChevronRight, 
  Coins, 
  ChevronsUpDown,
  Command,
  Zap
} from 'lucide-react';
import { UserProfile } from '../types';

interface SidebarProps {
  user: UserProfile;
}

const Sidebar: React.FC<SidebarProps> = ({ user }) => {
  const menuItems = [
    { icon: MessageSquare, label: 'AI 对话', active: false },
    { icon: Palette, label: 'AI 创作', active: false },
    { icon: LayoutGrid, label: '全部应用', active: false },
    { icon: Star, label: '收藏管理', active: false },
    { icon: ScanLine, label: '竞品洞察', active: true },
  ];

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col flex-shrink-0 fixed left-0 top-0 z-20 font-sans shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      {/* Logo Area */}
      <div className="h-20 flex items-center px-6">
        <div className="flex items-center gap-3 font-bold text-xl tracking-tight">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
             <Command className="w-5 h-5" />
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
            竞品洞察
          </span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto py-2 px-4 space-y-1.5">
        <div className="text-xs font-semibold text-gray-400 px-3 mb-2 uppercase tracking-wider">Apps</div>
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 group ${
              item.active 
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200 translate-x-1' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${item.active ? 'text-white' : 'text-gray-400 group-hover:text-blue-500'}`} />
              <span>{item.label}</span>
            </div>
            {item.active && <ChevronRight className="w-4 h-4 text-white opacity-80" />}
          </button>
        ))}
      </nav>

      {/* Bottom User Section */}
      <div className="p-4 mt-auto">
        <div className="bg-gradient-to-b from-gray-50 to-white border border-gray-100 rounded-2xl p-4 shadow-sm">
            {/* Credits */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                   <Coins className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                   <span className="text-xs text-gray-400 font-medium">剩余积分</span>
                   <span className="text-sm font-bold text-gray-800">{user.points.toLocaleString()}</span>
                </div>
              </div>
              <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors group">
                 <Zap className="w-4 h-4 text-gray-400 group-hover:text-amber-500" />
              </button>
            </div>

            <div className="h-px bg-gray-100 mb-4" />

            {/* User Profile */}
            <button className="w-full flex items-center gap-3 hover:bg-gray-50 p-1.5 -ml-1.5 rounded-xl transition-colors">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-100 to-rose-100 border-2 border-white shadow-sm flex items-center justify-center text-lg">
                  👐
                </div>
                <div className="flex-1 text-left">
                    <div className="text-sm font-semibold text-gray-700">{user.username}</div>
                    <div className="text-xs text-gray-400">Pro Plan</div>
                </div>
                <ChevronsUpDown className="w-4 h-4 text-gray-300" />
            </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
