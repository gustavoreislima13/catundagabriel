
import React from 'react';

const Founder: React.FC = () => {
  return (
    <section className="py-40 px-6 md:px-20 bg-gradient-to-br from-white via-[#fafafa] to-white relative overflow-hidden" id="founder">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-zinc-100 rounded-full blur-[150px] -translate-y-1/2 -z-10"></div>
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <div className="relative group">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_50px_100px_rgba(0,0,0,0.1)] relative group-hover:shadow-[0_80px_150px_rgba(0,0,0,0.15)] transition-all duration-1000">
            {/* Foto de Gabriel Catunda no seu Atelier */}
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop" 
              alt="Gabriel Catunda - O Fundador" 
              className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
              style={{ objectPosition: 'center 20%' }}
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-12">
              <p className="text-white text-[10px] font-black uppercase tracking-[0.5em]">PRIVATE ATELIER</p>
            </div>
          </div>

          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-white p-10 shadow-2xl rounded-xl hidden xl:flex flex-col justify-center border border-black/5 animate-float">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-20 mb-4">ASSINATURA</p>
            <p className="text-[12px] font-bold italic leading-relaxed text-black/80">
              "Um aroma não é apenas uma mistura química, é uma cápsula do tempo emocional."
            </p>
          </div>
        </div>

        <div className="space-y-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-4">
              <span className="w-8 h-px bg-black/20"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.6em] text-zinc-400">O FUNDADOR</span>
            </div>
            <h2 className="text-7xl md:text-8xl font-black tracking-tighter uppercase leading-[0.8] mb-8">
              Gabriel <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-zinc-400">Catunda.</span>
            </h2>
            <p className="text-xl font-light text-zinc-600 leading-relaxed max-w-xl">
              Especialista em fragrâncias de nicho e alta perfumaria, Gabriel Catunda dedica-se a decifrar a alma humana através dos acordes mais raros do mundo, unindo tradição artesanal e inteligência artificial de ponta.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
            <div className="p-8 bg-zinc-50 rounded-2xl border border-black/5 hover:border-black/20 transition-colors">
              <p className="text-[9px] font-black uppercase tracking-[0.4em] opacity-30 mb-4">FILOSOFIA</p>
              <h4 className="text-sm font-bold leading-snug">Curadoria baseada na exclusividade absoluta e na narrativa olfativa individual.</h4>
            </div>
            <div className="p-8 bg-zinc-50 rounded-2xl border border-black/5 hover:border-black/20 transition-colors">
              <p className="text-[9px] font-black uppercase tracking-[0.4em] opacity-30 mb-4">TECNOLOGIA</p>
              <h4 className="text-sm font-bold leading-snug">Uso de modelos generativos avançados para traduzir sensações em arte visual e olfativa.</h4>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <button className="px-12 py-5 bg-black text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-full hover:scale-105 transition-all shadow-xl shadow-black/10">
              Agendar Consultoria
            </button>
            <button className="px-12 py-5 border border-black/10 text-[10px] font-black uppercase tracking-[0.4em] rounded-full hover:bg-black hover:text-white transition-all">
              Conhecer Método
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Founder;
