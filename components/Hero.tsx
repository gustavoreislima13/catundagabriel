
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const xRatio = (e.clientX / window.innerWidth - 0.5) * 40;
      const yRatio = (e.clientY / window.innerHeight - 0.5) * 40;
      setParallax({ x: xRatio, y: yRatio });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_#f0f0f0_0%,_transparent_70%)] opacity-50"></div>
      </div>

      <div 
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-10 opacity-[0.03]"
        style={{ transform: `translate(${parallax.x * -0.5}px, ${parallax.y * -0.5}px)` }}
      >
        <h1 className="text-[25vw] font-black leading-none tracking-tighter">CATUNDA</h1>
        <h1 className="text-[25vw] font-black leading-none tracking-tighter -mt-[10vw]">GABRIEL</h1>
      </div>

      <div className="relative z-20 text-center px-6 max-w-5xl">
        <div className="inline-block px-4 py-1.5 border border-black/10 rounded-full mb-8 backdrop-blur-sm bg-white/30">
          <p className="text-[10px] uppercase tracking-[0.4em] font-black text-black/40">
            A Nova Era da Perfumaria de Nicho
          </p>
        </div>
        
        <h2 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.85] uppercase mb-12">
          Sua Alma <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-black">Engarrafada.</span>
        </h2>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <button 
            onClick={() => document.getElementById('quiz')?.scrollIntoView({behavior:'smooth'})}
            className="group relative px-12 py-5 bg-black text-white text-[10px] font-black uppercase tracking-[0.3em] overflow-hidden rounded-full shadow-2xl shadow-black/20 hover:scale-105 transition-all"
          >
            <span className="relative z-10">Consultoria IA</span>
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-800 to-black opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
          
          <button 
            onClick={() => document.getElementById('loja')?.scrollIntoView({behavior:'smooth'})}
            className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-4 group"
          >
            Ver Coleções 
            <span className="w-12 h-px bg-black group-hover:w-16 transition-all"></span>
          </button>
        </div>
      </div>

      {/* Floating Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
        <div className="w-px h-12 bg-black"></div>
      </div>
    </section>
  );
};

export default Hero;
