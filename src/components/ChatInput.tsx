import { useState, type KeyboardEvent } from 'react';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled: boolean;
}

export const ChatInput = ({ onSend, disabled }: ChatInputProps) => {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSend(input);
      setInput('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-[#1A2A80] dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-6 z-20 transition-colors duration-300">
      <div className="max-w-4xl mx-auto relative">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A2A80]/5 to-blue-600/5 dark:from-blue-900/10 dark:to-purple-900/10 rounded-xl blur-xl -z-10"></div>
        <div className="flex items-end space-x-3 bg-white dark:bg-slate-800 p-2 rounded-xl border-2 border-[#1A2A80] dark:border-slate-700 shadow-xl focus-within:ring-2 focus-within:ring-[#1A2A80]/20 dark:focus-within:ring-blue-500/20 transition-all duration-300">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask anything code related."
            className="flex-1 bg-transparent text-slate-800 dark:text-white p-3 resize-none focus:outline-none placeholder-slate-400 dark:placeholder-slate-500 min-h-[50px] max-h-[200px]"
            rows={1}
            disabled={disabled}
            style={{ minHeight: '52px' }}
          />
          <button
            onClick={handleSend}
            disabled={disabled || !input.trim()}
            className="bg-[#1A2A80] dark:bg-blue-600 hover:bg-[#1A2A80]/90 dark:hover:bg-blue-700 disabled:bg-[#1A2A80] dark:disabled:bg-slate-700 cursor-pointer disabled:text-white dark:disabled:text-slate-500 p-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center text-white shadow-sm hover:-translate-y-0.5 border border-transparent"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-xs text-[#1A2A80] dark:text-blue-400 mt-3 text-center font-medium">
          Press <kbd className="bg-[#1A2A80] dark:bg-slate-800 px-1.5 py-0.5 rounded text-white dark:text-blue-400 border border-[#1A2A80] dark:border-slate-700">Enter</kbd> to send, <kbd className="bg-[#1A2A80] dark:bg-slate-800 px-1.5 py-0.5 rounded text-white dark:text-blue-400 border border-[#1A2A80] dark:border-slate-700">Shift+Enter</kbd> for new line.
        </p>
      </div>
    </div>
  );
};
