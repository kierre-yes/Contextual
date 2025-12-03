import type { Message } from '../types/chat.types';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { User, Copy, Check } from 'lucide-react';
import remarkGfm from 'remark-gfm';
import { useState } from 'react';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
  const isUser = message.role === 'user';
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6 group`}>
      <div className={`flex items-start max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        <div className={`p-2 rounded-full flex-shrink-0 shadow-sm ${isUser ? 'bg-[#1A2A80] ml-3' : 'bg-white border border-[#1A2A80] dark:bg-blue-900/50 dark:border-blue-700 mr-3'}`}>
          {isUser ? (
            <User size={20} className="text-white" />
          ) : (
            <img src="/modal-logo.png" alt="Gemini" className="w-5 h-5 object-contain" />
          )}
        </div>
        <div className={`rounded-2xl p-5 shadow-md overflow-hidden min-w-0 break-words ${
          isUser 
            ? 'bg-[#1A2A80] text-white rounded-tr-none' 
            : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700 rounded-tl-none'
        }`}>
          {message.isLoading ? (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></div>
            </div>
          ) : isUser ? (
            <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
          ) : (
            <div className="prose prose-slate dark:prose-invert max-w-none prose-p:leading-relaxed prose-pre:p-0 prose-pre:bg-transparent prose-pre:border-none prose-pre:shadow-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ node, inline, className, children, ...props }: any) {
                    const match = /language-(\w+)/.exec(className || '');
                    const codeString = String(children).replace(/\n$/, '');
                    const index = Math.random(); 

                    return !inline && match ? (
                      <div className="rounded-xl my-4 overflow-hidden border border-slate-800 shadow-lg bg-[#1e1e1e] max-w-full">
                        <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-slate-700">
                          <span className="text-xs font-medium text-slate-400 uppercase">{match[1]}</span>
                          <button
                            onClick={() => handleCopy(codeString, index)}
                            className="flex items-center space-x-1 text-xs text-slate-400 hover:text-white transition-colors"
                          >
                            {copiedIndex === index ? (
                              <>
                                <Check size={14} className="text-green-400" />
                                <span className="text-green-400">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy size={14} />
                                <span className="hover:text-white">Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <SyntaxHighlighter
                          style={vscDarkPlus}
                          language={match[1]}
                          PreTag="div"
                          customStyle={{ margin: 0, padding: '1.5rem', background: 'transparent' }}
                          {...props}
                        >
                          {codeString}
                        </SyntaxHighlighter>
                      </div>
                    ) : (
                      <code className="bg-slate-100 dark:bg-slate-700 text-[#393D7E] dark:text-blue-300 px-1.5 py-0.5 rounded-md text-sm font-medium border border-slate-200 dark:border-slate-600" {...props}>
                        {children}
                      </code>
                    );
                  },
                  table({ children }) {
                    return (
                      <div className="overflow-x-auto my-4 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
                        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                          {children}
                        </table>
                      </div>
                    );
                  },
                  thead({ children }) {
                    return <thead className="bg-slate-50 dark:bg-slate-700/50">{children}</thead>;
                  },
                  th({ children }) {
                    return (
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {children}
                      </th>
                    );
                  },
                  td({ children }) {
                    return <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-700/50">{children}</td>;
                  },
                  a({ href, children }) {
                    return (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline decoration-blue-300 dark:decoration-blue-400 hover:decoration-blue-800 dark:hover:decoration-blue-300 transition-colors">
                        {children}
                      </a>
                    );
                  },
                  ul({ children }) {
                    return <ul className="list-disc list-outside ml-5 space-y-1 text-slate-700 dark:text-slate-300">{children}</ul>;
                  },
                  ol({ children }) {
                    return <ol className="list-decimal list-outside ml-5 space-y-1 text-slate-700 dark:text-slate-300">{children}</ol>;
                  },
                  blockquote({ children }) {
                    return (
                      <blockquote className="border-l-4 border-blue-500 pl-4 py-1 my-4 bg-blue-50/50 dark:bg-blue-900/20 rounded-r-lg text-slate-700 dark:text-slate-300 italic">
                        {children}
                      </blockquote>
                    );
                  }
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}
          <p className={`text-[10px] mt-2 font-medium ${isUser ? 'text-blue-200' : 'text-slate-400 dark:text-slate-500'}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>
    </div>
  );
};
