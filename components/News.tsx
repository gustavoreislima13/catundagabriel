
import React, { useEffect, useState } from 'react';
import { GeminiService } from '../services/geminiService';

const News: React.FC = () => {
  const [news, setNews] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await GeminiService.getPerfumeNews();
        setNews(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <section className="py-32 px-6 md:px-20 bg-off-white border-t border-black/5" id="news">
      <div className="mb-20">
        <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400 block mb-4">MUNDO OLFATIVO</span>
        <h2 className="text-7xl md:text-8xl font-black tracking-tighter uppercase leading-none">O Olfato News</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Main Article */}
        <div className="md:col-span-8 group cursor-pointer">
          <div className="aspect-[16/9] overflow-hidden bg-gray-200 mb-8 shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=1200&h=800" 
              className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale-0" 
              alt="News"
            />
          </div>
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-widest mb-3 block">Tendências 2025</span>
            <h3 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 uppercase group-hover:underline underline-offset-8">Por que o Oud é o novo ouro da perfumaria ocidental?</h3>
            <p className="text-sm font-light leading-loose text-chumbo">
              A profundidade das resinas orientais conquista os mercados globais através de releituras minimalistas e sustentáveis. Analisamos como as grandes casas estão adaptando este ingrediente milenar.
            </p>
          </div>
        </div>

        {/* Side News */}
        <div className="md:col-span-4 space-y-12">
          <div className="border-t border-black pt-8 group cursor-pointer">
            <span className="text-[10px] font-bold uppercase tracking-widest mb-3 block">Lançamentos</span>
            <h4 className="text-xl font-bold uppercase tracking-tight mb-4 group-hover:opacity-50 transition-opacity">A revolução sintética: Como a tecnologia está criando aromas impossíveis.</h4>
            <div className="h-40 w-full bg-gray-200 overflow-hidden shadow-md">
               <img src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=400&h=200" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Small" />
            </div>
          </div>
          <div className="border-t border-black pt-8 group cursor-pointer">
            <span className="text-[10px] font-bold uppercase tracking-widest mb-3 block">Mercado</span>
            <h4 className="text-xl font-bold uppercase tracking-tight mb-4 group-hover:opacity-50 transition-opacity">Sustentabilidade em frascos: O fim do desperdício no mercado de luxo europeu.</h4>
          </div>
        </div>
      </div>

      {/* AI Powered Search Links */}
      <div className="mt-24 pt-12 border-t border-black/5">
        <h5 className="text-[10px] font-black uppercase tracking-widest mb-6">Fontes & Curadoria via Gemini:</h5>
        {loading ? (
          <div className="flex space-x-4">
            <div className="h-10 w-32 bg-gray-200 animate-pulse"></div>
            <div className="h-10 w-32 bg-gray-200 animate-pulse delay-75"></div>
            <div className="h-10 w-32 bg-gray-200 animate-pulse delay-150"></div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-4">
            {news?.sources.map((src: any, i: number) => (
              <a 
                key={i} 
                href={src.uri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[9px] font-bold uppercase tracking-widest border border-black px-6 py-3 hover:bg-black hover:text-white transition-all flex items-center"
              >
                {src.title} <span className="ml-2">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default News;
