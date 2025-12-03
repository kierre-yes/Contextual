import { useState, useEffect } from 'react';
import type { Message } from './types/chat.types';
import { generateResponse } from './services/gemini.services';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { Sidebar } from './components/Sidebar';
import { Bot, Sun, Moon, Github } from 'lucide-react';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSend = async (input: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    const loadingMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isLoading: true,
    };
    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const response = await generateResponse(input);
      
      setMessages((prev) => {
        const filtered = prev.filter((m) => !m.isLoading);
        return [
          ...filtered,
          {
            id: Date.now().toString(),
            role: 'assistant',
            content: response,
            timestamp: new Date(),
          },
        ];
      });
    } catch (error) {
      setMessages((prev) => {
        const filtered = prev.filter((m) => !m.isLoading);
        return [
          ...filtered,
          {
            id: Date.now().toString(),
            role: 'assistant',
            content: '❌ Error: ' + (error as Error).message,
            timestamp: new Date(),
          },
        ];
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
  };

  return (
    <div className="flex h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white overflow-hidden font-sans transition-colors duration-300">
      <Sidebar onNewChat={handleNewChat} />
      
      <div className="flex-1 flex flex-col relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-purple-50/50 dark:from-blue-900/20 dark:to-purple-900/20 pointer-events-none" />

        <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between z-10 text-[#1A2A80] dark:text-blue-400 shadow-sm transition-colors duration-300">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white dark:bg-slate-800 rounded-xl shadow-lg shadow-[#1A2A80]/20 border-[#1A2A80] border-2 dark:border-slate-700">
              <img src="/modal-logo.png" alt="Gemini Logo" className="w-6 h-6 object-contain" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#1A2A80] dark:text-blue-400 flex items-center gap-2 tracking-tight">
                Contextual
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">
                Your code buddy that helps you to streamline development.
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <a
              href="https://github.com/kierre-yes"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#1A2A80] dark:text-blue-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 z-10 scroll-smooth">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center max-w-2xl animate-fade-in">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl inline-block mb-8 shadow-xl border border-slate-100 dark:border-slate-700 transition-colors duration-300">
              <img src="/modal-logo.png" alt=" Logo" className="w-20 h-20 object-contain" />
                </div>
                <h2 className="text-4xl font-bold text-slate-800 dark:text-white mb-4 tracking-tight">
                  Hello! Co-<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-[#1A2A80] dark:from-blue-400 dark:to-blue-200">Contextual</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-300 mb-10 text-lg leading-relaxed">
                  Contextual can help you with code generation, debugging, refactoring and such. Just Ask Anything!
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                  <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#1A2A80]/50 dark:hover:border-blue-500/50 hover:shadow-lg hover:shadow-[#1A2A80]/5 dark:hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1 group cursor-default">
                    <h3 className="font-semibold text-[#1A2A80] dark:text-blue-400 mb-2 group-hover:text-[#1A2A80]/80 dark:group-hover:text-blue-300 transition-colors">Clean Coder</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">Adheres to clean code, gives refactored code in any language.</p>
                  </div>
                  <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#1A2A80]/50 dark:hover:border-blue-500/50 hover:shadow-lg hover:shadow-[#1A2A80]/5 dark:hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1 group cursor-default">
                    <h3 className="font-semibold text-[#1A2A80] dark:text-blue-400 mb-2 group-hover:text-[#1A2A80]/80 dark:group-hover:text-blue-300 transition-colors">Debugging</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">Find and fix bugs in code.</p>
                  </div>
                  <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#1A2A80]/50 dark:hover:border-blue-500/50 hover:shadow-lg hover:shadow-[#1A2A80]/5 dark:hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1 group cursor-default">
                    <h3 className="font-semibold text-[#1A2A80] dark:text-blue-400 mb-2 group-hover:text-[#1A2A80]/80 dark:group-hover:text-blue-300 transition-colors">Code Guru</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">Explains hard programming concepts.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
            </div>
          )}
        </div>

        <ChatInput onSend={handleSend} disabled={loading} />
      </div>
    </div>
  );
}

export default App;
