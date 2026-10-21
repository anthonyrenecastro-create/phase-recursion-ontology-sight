/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Cpu, RefreshCw, Terminal, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';
import { soundService } from '../services/soundService';

const SUGGESTED_QUERIES = [
  'Overview of the 9 Zones',
  'What is Zone 5 whirlpool identity?',
  'How does Zone 8 model choice & observers?',
  'Why does PRO unite matter and consciousness?',
  'Zone 9 limits: map vs territory'
];

export const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: 'Phase Recursion Oracle online. Ask how states transform, patterns stabilize, or how observer feedback closes the recursive loop of reality.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      const { scrollHeight, clientHeight } = chatContainerRef.current;
      chatContainerRef.current.scrollTo({
        top: scrollHeight - clientHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim() || isLoading) return;

    soundService.playPhaseChime(580, 0.15, 'sine');

    const userMessage: ChatMessage = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    if (!queryText) setInput('');
    setIsLoading(true);

    setTimeout(scrollToBottom, 50);

    try {
      const responseText = await sendMessageToGemini(textToSend);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
      soundService.playPhaseChime(440, 0.2, 'sine');
    } catch {
      setMessages(prev => [...prev, {
        role: 'model',
        text: 'Reality loop convergence encountered interference. Please re-query the recursive node.',
        isError: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleChat = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    soundService.playPhaseChime(nextState ? 520 : 380, 0.2);
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 flex flex-col items-end pointer-events-auto">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="mb-4 w-[92vw] sm:w-[420px] bg-[#0c0d24]/95 backdrop-blur-2xl border border-white/15 rounded-3xl overflow-hidden shadow-2xl shadow-[#4fb7b3]/20 flex flex-col h-[520px]"
          >
            {/* Header Bar */}
            <div className="bg-gradient-to-r from-[#181944] via-[#1b2554] to-[#121330] p-4 flex justify-between items-center border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-[#a8fbd3]/20 border border-[#a8fbd3]/30">
                  <Cpu className="w-4 h-4 text-[#a8fbd3] animate-pulse" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-white tracking-wider text-sm flex items-center gap-1.5">
                    PRO ORACLE
                    <span className="text-[9px] font-mono text-[#a8fbd3] bg-black/40 px-1.5 py-0.5 rounded border border-[#a8fbd3]/30">
                      SYNTHESIZER
                    </span>
                  </h3>
                  <p className="text-[10px] text-gray-400 font-mono">
                    Recursive Theoretical Intelligence
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setMessages([{
                    role: 'model',
                    text: 'Oracle reset. Ready to inspect recursive state spaces.'
                  }])}
                  className="p-1.5 text-gray-400 hover:text-white transition-colors"
                  title="Reset conversation"
                  data-hover="true"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={toggleChat}
                  className="p-1.5 text-gray-400 hover:text-white transition-colors"
                  data-hover="true"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-3 py-2 bg-black/40 border-b border-white/5 flex gap-1.5 overflow-x-auto scrollbar-none">
              {SUGGESTED_QUERIES.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  disabled={isLoading}
                  className="text-[10px] font-mono whitespace-nowrap bg-white/5 hover:bg-[#a8fbd3]/15 text-gray-300 hover:text-[#a8fbd3] px-2.5 py-1 rounded-full border border-white/10 transition-colors shrink-0 disabled:opacity-50"
                  data-hover="true"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Messages Scroll Area */}
            <div 
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-4 space-y-3.5 scroll-smooth text-sm font-sans"
            >
              {messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={idx}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] p-3.5 rounded-2xl text-xs md:text-sm leading-relaxed ${
                        isUser
                          ? 'bg-[#4fb7b3] text-black font-medium rounded-tr-none shadow-md shadow-[#4fb7b3]/20'
                          : 'bg-[#181938]/90 text-gray-200 rounded-tl-none border border-white/10 shadow-sm'
                      }`}
                    >
                      {!isUser && (
                        <div className="flex items-center gap-1.5 mb-1 text-[10px] font-mono text-[#a8fbd3]">
                          <Sparkles className="w-3 h-3 text-[#a8fbd3]" />
                          <span>PRO Systemic Response</span>
                        </div>
                      )}
                      <div className="whitespace-pre-line">{msg.text}</div>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#181938] p-3.5 rounded-2xl rounded-tl-none border border-white/10 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#a8fbd3] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-[#4fb7b3] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-[#637ab9] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    <span className="text-[11px] font-mono text-gray-400 ml-1">Computing recursive state...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="p-3 border-t border-white/10 bg-black/60">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Inquire on recursion, observers, time..."
                  className="flex-1 bg-white/5 border border-white/10 text-white placeholder-white/30 text-xs md:text-sm px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#a8fbd3] transition-colors"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="bg-[#a8fbd3] hover:bg-white text-black p-2.5 rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  data-hover="true"
                >
                  <Send className="w-4 h-4 text-black" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Launcher Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={toggleChat}
        className="flex items-center gap-3 px-4 py-3 md:px-5 md:py-3.5 rounded-full bg-gradient-to-r from-[#4fb7b3] via-[#637ab9] to-[#a8fbd3] text-black font-heading font-black text-xs uppercase tracking-wider shadow-2xl shadow-[#4fb7b3]/40 border border-white/40 cursor-pointer group"
        data-hover="true"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4 text-black" />
            <span>Close Oracle</span>
          </>
        ) : (
          <>
            <MessageSquare className="w-4 h-4 text-black group-hover:rotate-12 transition-transform" />
            <span>Consult PRO Oracle</span>
            <span className="w-2 h-2 rounded-full bg-black animate-ping" />
          </>
        )}
      </motion.button>
    </div>
  );
};

export default AIChat;
