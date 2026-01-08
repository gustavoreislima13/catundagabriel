
import React, { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Quiz from './components/Quiz';
import News from './components/News';
import Chat from './components/Chat';
import Visualizer from './components/Visualizer';
import Contact from './components/Contact';
import Store from './components/Store';
import Founder from './components/Founder';

const App: React.FC = () => {
  const [apiKeySelected, setApiKeySelected] = useState(false);

  const checkApiKey = async () => {
    // @ts-ignore
    const hasKey = await window.aistudio?.hasSelectedApiKey();
    setApiKeySelected(hasKey);
  };

  useEffect(() => {
    checkApiKey();
  }, []);

  const handleSelectKey = async () => {
    // @ts-ignore
    await window.aistudio?.openSelectKey();
    setApiKeySelected(true);
  };

  return (
    <CartProvider>
      <Layout>
        <Hero />
        
        {/* Founder Section - Humanization */}
        <Founder />

        {/* Store - Improved Grid and Gradients */}
        <Store />

        {/* AI Generative Section - Impactful Dark Break */}
        <section className="bg-black text-white py-48 px-6 flex flex-col items-center justify-center text-center overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-900 to-black pointer-events-none opacity-50"></div>
          
          <div className="relative z-10 w-full">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-40 mb-8 block">SYNTHETIC SCENTS</span>
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter mb-16 max-w-6xl mx-auto leading-[0.8] uppercase italic">
              Arte que <br/> se sente.
            </h2>
            
            {!apiKeySelected ? (
              <div className="bg-white/5 p-16 border border-white/10 max-w-2xl mx-auto backdrop-blur-md rounded-2xl">
                 <p className="text-sm font-light mb-10 opacity-60 leading-relaxed max-w-md mx-auto">
                   Nossa IA generativa traduz notas moleculares em representações visuais 4K de alta fidelidade.
                 </p>
                 <button 
                    onClick={handleSelectKey}
                    className="group relative px-12 py-5 bg-white text-black text-[10px] font-black uppercase tracking-widest overflow-hidden rounded-full hover:scale-105 transition-all"
                  >
                    CONFIGURAR CHAVE PRO
                  </button>
                  <p className="mt-8 text-[9px] opacity-30 font-bold uppercase tracking-widest">
                    <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline">Faturamento Gemini API requerido</a>
                  </p>
              </div>
            ) : (
              <Visualizer />
            )}
          </div>
        </section>

        <Quiz />
        <News />
        <Contact />
        <Chat />

        <section className="py-32 px-6 md:px-20 bg-zinc-50 border-t border-black/5">
          <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-20 text-[10px] font-bold uppercase tracking-[0.2em]">
            <div className="space-y-8">
              <p className="opacity-30 border-b border-black/10 pb-4">SOCIAL</p>
              <ul className="space-y-5">
                <li><a href="#" className="hover:translate-x-2 transition-transform inline-block">INSTAGRAM</a></li>
                <li><a href="#" className="hover:translate-x-2 transition-transform inline-block">VOGUE CASE</a></li>
                <li><a href="#" className="hover:translate-x-2 transition-transform inline-block">PINTEREST</a></li>
              </ul>
            </div>
            <div className="space-y-8">
              <p className="opacity-30 border-b border-black/10 pb-4">SERVIÇOS</p>
              <ul className="space-y-5">
                <li><a href="#" className="hover:translate-x-2 transition-transform inline-block">IA ANALYSIS</a></li>
                <li><a href="#" className="hover:translate-x-2 transition-transform inline-block">PRIVATE LABEL</a></li>
                <li><a href="#" className="hover:translate-x-2 transition-transform inline-block">B2B LUXURY</a></li>
              </ul>
            </div>
            <div className="md:col-span-2 space-y-8">
              <p className="opacity-30 border-b border-black/10 pb-4">NEWSLETTER</p>
              <p className="text-[12px] font-light leading-relaxed normal-case tracking-normal text-zinc-500 max-w-xs">
                Seja o primeiro a receber novidades sobre nossos perfumes de tiragem limitada e descobertas olfativas de Gabriel Catunda.
              </p>
              <div className="flex border-b border-black pb-4 group">
                <input type="email" placeholder="SEU ENDEREÇO DE EMAIL" className="bg-transparent flex-grow outline-none uppercase tracking-widest text-[11px] py-2" />
                <button className="ml-4 font-black group-hover:translate-x-3 transition-transform">INSCREVER-SE ➔</button>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-32 flex flex-col md:flex-row justify-between items-center gap-8 opacity-30 text-[9px] font-bold uppercase tracking-[0.3em]">
            <p>© 2024 CATUNDAGABRIEL ATELIER — TODOS OS DIREITOS RESERVADOS</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-black transition-colors">Privacidade</a>
              <a href="#" className="hover:text-black transition-colors">Termos</a>
              <a href="#" className="hover:text-black transition-colors">Logística</a>
            </div>
          </div>
        </section>
      </Layout>
    </CartProvider>
  );
};

export default App;
