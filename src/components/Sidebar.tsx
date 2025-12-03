import { Plus, MessageSquare, Code, PanelLeftClose, PanelLeftOpen, Copyright } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  onNewChat: () => void;
}

export const Sidebar = ({ onNewChat }: SidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const examplePrompts = [
    "Write a quick sort in Python",
    "Explain Big O notation",
    "Create a REST API endpoint",
    "What are React hooks?",
  ];

  return (
    <div className={`${isCollapsed ? 'w-20' : 'w-72'} bg-white dark:bg-slate-900 text-slate-800 dark:text-white border-r border-slate-200 dark:border-slate-800 p-4 flex flex-col z-20 shadow-xl transition-all duration-300 relative`}>
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={`absolute top-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-1.5 shadow-md hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 z-50 cursor-pointer transition-all duration-300 ${isCollapsed ? 'left-1/2 -translate-x-1/2' : 'right-4'}`}
      >
        {isCollapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
      </button>

      <button
        onClick={onNewChat}
        className={`group cursor-pointer bg-[#1A2A80] dark:bg-blue-600 hover:bg-[#1A2A80]/90 dark:hover:bg-blue-700 text-white ${isCollapsed ? 'p-3 rounded-full mt-24' : 'px-5 py-4 rounded-xl mt-16'} mb-8 font-semibold transition-all duration-300 flex items-center justify-center shadow-lg shadow-[#1A2A80]/20 dark:shadow-blue-900/20 hover:shadow-xl hover:shadow-[#1A2A80]/30 dark:hover:shadow-blue-900/30 hover:-translate-y-1 active:translate-y-0 active:shadow-md mx-auto`}
      >
        <Plus size={20} className={`${!isCollapsed && 'group-hover:rotate-90'} transition-transform duration-300`} />
        {!isCollapsed && <span className="ml-3 tracking-wide">New Thread</span>}
      </button>
      
      <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600 scrollbar-track-transparent hover:scrollbar-thumb-slate-400 dark:hover:scrollbar-thumb-slate-500 pr-2">
        {!isCollapsed && (
          <>
            <h3 className="text-[#1A2A80] dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-5 flex items-center space-x-2 px-1">
              <MessageSquare size={16} strokeWidth={2.5} />
              <span>Example Prompts</span>
            </h3>
            
            <div className="space-y-3">
              {examplePrompts.map((prompt, idx) => (
                <div
                  key={idx}
                  className="relative text-sm text-slate-600 dark:text-slate-300 p-4 bg-gradient-to-br from-slate-50 to-slate-50/50 dark:from-slate-800 dark:to-slate-800/50 hover:from-slate-100 hover:to-slate-50 dark:hover:from-slate-700 dark:hover:to-slate-800 rounded-xl cursor-pointer transition-all duration-300 flex items-start space-x-3 border border-slate-200/50 dark:border-slate-700 hover:border-[#1A2A80]/30 dark:hover:border-blue-500/30 hover:shadow-md hover:shadow-[#1A2A80]/5 dark:hover:shadow-blue-500/5 group hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Code 
                    size={18} 
                    className="mt-0.5 flex-shrink-0 text-[#1A2A80] dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" 
                    strokeWidth={2}
                  />
                  <span className="line-clamp-2 leading-relaxed group-hover:text-[#1A2A80] dark:group-hover:text-blue-300 transition-colors duration-200 font-medium">
                    {prompt}
                  </span>
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#1A2A80]/0 via-[#1A2A80]/5 to-transparent dark:via-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
              ))}
            </div>
          </>
        )}
        
        <div className="h-4" />
      </div>
      
      <div className={`mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 ${isCollapsed ? 'flex justify-center' : ''}`}>
        <div className={`flex items-center ${isCollapsed ? 'justify-center p-2' : 'space-x-3 px-3 py-3'} rounded-lg bg-[#1A2A80] opacity-80 hover:opacity-100 transition-all duration-300 group cursor-default`}>
          <div className="relative">
            <div className="absolute inset-0 blur-sm bg-[#1A2A80] animate-pulse" />
          </div>
          {!isCollapsed && (
            <div>
              <p className="text-sm text-white flex items-center gap-1">
                <Copyright size={12} />
                <span className="font-medium">2025, </span>
                <span className="font-semibold">Contextual</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
