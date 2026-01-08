
import React, { useState, useRef, useEffect } from 'react';
import { GeminiService } from '../services/geminiService';
import { GenerateContentResponse } from '@google/genai';

const Chat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamingText]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    setStreamingText('');

    try {
      if (!chatSessionRef.current) {
        chatSessionRef.current = GeminiService.createChatSession();
      }
      
      const streamResponse = await chatSessionRef.current.sendMessageStream({ message: userMsg });
      
      let fullText = '';
      for await (const chunk of streamResponse) {
        const c = chunk as GenerateContentResponse;
        const textChunk = c.text || '';
        fullText += textChunk;
        setStreamingText(fullText);
      }
      
      setMessages(prev => [...prev, { role: 'model', text: fullText }]);
      setStreamingText('');
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', text: 'Encontramos uma interrupção em nossa frequência digital. Por favor, tente novamente.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button - More ergonomic and stylish */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-10 right-10 z-[100] group flex items-center gap-6"
      >
        <div className="bg-white/80 backdrop-blur-md px-6 py-3 border border-black/5 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-4 group-hover:translate-x-0 hidden md:block">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-black">Consultoria On-line</p>
        </div>
        <div className="w-16 h-16 bg-black text-white flex items-center justify-center rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:scale-110 active:scale-95 transition-all duration-500 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-zinc-800 to-transparent"></div>
          <span className="text-xs font-black tracking-widest z-10">GC</span>
        </div>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-0 right-0 md:bottom-32 md:right-10 z-[110] w-full md:w-[450px] h-full md:h-[700px] bg-white md:rounded-3xl shadow-[0_50px_100px_rgba(0,0,0,0.2)] flex flex-col animate-in slide-in-from-bottom-12 fade-in duration-500 ease-out border border-black/5 overflow-hidden">
          
          {/* Header - Luxury Aesthetic */}
          <div className="p-10 border-b border-black/5 flex justify-between items-center bg-gradient-to-br from-zinc-50 to-white">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                CG
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.5em] text-zinc-400 mb-1 leading-none">CONCIERGE PRIVADO</p>
                <h4 className="text-xl font-black uppercase tracking-tighter leading-none">Gabriel Catunda AI</h4>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="w-10 h-10 flex items-center justify-center bg-zinc-100 rounded-full text-xs hover:bg-black hover:text-white transition-all"
            >
              ✕
            </button>
          </div>

          {/* Messages Area */}
          <div 
            ref={scrollRef}
            className="flex-grow overflow-y-auto p-10 space-y-10 custom-scrollbar scroll-smooth bg-[#fcfcfc]"
          >
            {messages.length === 0 && !streamingText && (
              <div className="h-full flex flex-col items-center justify-center text-center px-10 space-y-10 opacity-30">
                <div className="w-px h-16 bg-black"></div>
                <p className="text-[12px] font-bold uppercase tracking-[0.3em] leading-relaxed max-w-[250px]">
                  "A elegância é a única beleza que nunca desaparece."
                </p>
                <p className="text-[10px] uppercase tracking-widest font-black">Como posso curar sua experiência hoje?</p>
              </div>
            )}
            
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] text-[13px] leading-relaxed tracking-tight ${
                  m.role === 'user' 
                  ? 'bg-black text-white p-6 rounded-2xl rounded-tr-none shadow-lg font-medium' 
                  : 'font-light text-zinc-800'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}

            {streamingText && (
              <div className="flex justify-start">
                <div className="max-w-[85%] text-[13px] leading-relaxed tracking-tight font-light text-zinc-800 border-l border-black/10 pl-6">
                  {streamingText}
                  <span className="inline-block w-1.5 h-4 bg-black ml-1 animate-pulse"></span>
                </div>
              </div>
            )}

            {loading && !streamingText && (
              <div className="flex justify-start items-center gap-2 pl-2">
                <div className="w-1 h-1 bg-black rounded-full animate-bounce"></div>
                <div className="w-1 h-1 bg-black rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1 h-1 bg-black rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            )}
          </div>

          {/* Input Area - Ergonomic and Integrated */}
          <div className="p-8 bg-white border-t border-black/5">
            <div className="relative group bg-zinc-50 rounded-2xl px-6 py-2 border border-transparent focus-within:border-black/10 transition-all">
              <input 
                type="text" 
                placeholder="DESCRIÇÃO, NOTA OU MEMÓRIA..."
                className="w-full bg-transparent py-4 pr-12 text-[11px] font-bold uppercase tracking-[0.2em] outline-none placeholder:text-zinc-300"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              />
              <button 
                onClick={sendMessage}
                disabled={loading}
                className={`absolute right-6 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center transition-all ${
                  loading ? 'opacity-20' : 'hover:translate-x-1 opacity-100'
                }`}
              >
                <span className="text-xl">➔</span>
              </button>
            </div>
            <p className="mt-4 text-[8px] text-center font-bold uppercase tracking-widest text-zinc-300">
              Processado por CATUNDAGABRIEL Intelligence
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Chat;
