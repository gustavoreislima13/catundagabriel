
import React, { useState, useMemo } from 'react';
import { MOCK_PERFUMES } from '../constants';
import { useCart } from '../context/CartContext';
import { Perfume } from '../types';

const Store: React.FC = () => {
  const { addToCart } = useCart();
  const [search, setSearch] = useState('');
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume | null>(null);

  const filteredPerfumes = useMemo(() => {
    const term = search.toLowerCase();
    return MOCK_PERFUMES.filter(p => 
      p.name.toLowerCase().includes(term) || 
      p.brand.toLowerCase().includes(term) ||
      p.notes.top.some(n => n.toLowerCase().includes(term)) ||
      p.notes.heart.some(n => n.toLowerCase().includes(term)) ||
      p.notes.base.some(n => n.toLowerCase().includes(term))
    );
  }, [search]);

  return (
    <section className="bg-white" id="loja">
      {/* Search Bar - Ergonomic & Floating style */}
      <div className="sticky top-[80px] z-40 px-6 md:px-20 py-8">
        <div className="max-w-7xl mx-auto bg-white/60 backdrop-blur-xl border border-black/5 rounded-2xl px-8 py-4 shadow-xl shadow-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6 w-full md:w-auto">
            <div className="w-8 h-8 bg-black flex items-center justify-center rounded-full text-white text-[10px]">Q</div>
            <input 
              type="text" 
              placeholder="ENCONTRE SUA NOTA PREFERIDA..."
              className="w-full md:w-96 bg-transparent py-2 text-[11px] font-black uppercase tracking-[0.2em] outline-none border-b border-transparent focus:border-black transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-30">
            {filteredPerfumes.length} Fragrâncias Curadas
          </div>
        </div>
      </div>

      <div className="max-w-full">
        {filteredPerfumes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-black/5">
            {filteredPerfumes.map((perfume, index) => (
              <div 
                key={perfume.id} 
                className="group relative aspect-[3/4] overflow-hidden border-r border-b border-black/5 cursor-pointer bg-zinc-50"
                onClick={() => setSelectedPerfume(perfume)}
              >
                <img 
                  src={perfume.imageUrl} 
                  alt={perfume.name} 
                  className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0"
                />
                
                {/* Visual Gradient Overlay for better contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                
                <div className="absolute inset-0 flex flex-col justify-end p-10 text-white">
                  <div className="translate-y-6 group-hover:translate-y-0 transition-transform duration-700">
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] opacity-50 mb-3 block">{perfume.brand}</span>
                    <h3 className="text-3xl font-black uppercase tracking-tighter mb-2 leading-none">{perfume.name}</h3>
                    <div className="h-px w-12 bg-white/30 mb-6 group-hover:w-full transition-all duration-700"></div>
                    
                    <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                      <span className="text-lg font-black tracking-tight">R$ {perfume.price.toLocaleString('pt-BR')}</span>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(perfume);
                        }}
                        className="px-6 py-2 bg-white text-black text-[9px] font-black uppercase tracking-widest rounded-full hover:bg-zinc-200 transition-colors"
                      >
                        RESERVAR
                      </button>
                    </div>
                  </div>
                </div>

                <div className="absolute top-10 left-10 text-[10px] font-black text-white/20 tracking-widest">
                  EP / 0{index + 1}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-64 text-center">
            <div className="w-20 h-20 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-10 text-4xl opacity-20">?</div>
            <h3 className="text-4xl font-light italic text-zinc-400 mb-12">"A fragrância ainda não foi revelada."</h3>
            <button 
              onClick={() => setSearch('')}
              className="px-12 py-5 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-full hover:scale-105 transition-all"
            >
              Resetar Filtros
            </button>
          </div>
        )}
      </div>

      {/* Modal - Expanded with Gradient */}
      {selectedPerfume && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-0 md:p-8">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-3xl" onClick={() => setSelectedPerfume(null)}></div>
          
          <div className="relative w-full max-w-7xl bg-white h-full md:h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-[0_100px_200px_rgba(0,0,0,0.5)] rounded-2xl animate-in fade-in zoom-in-95 duration-700">
            <button 
              onClick={() => setSelectedPerfume(null)}
              className="absolute top-10 right-10 z-50 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-xs hover:scale-110 transition-transform"
            >
              ✕
            </button>

            <div className="w-full md:w-[55%] h-1/2 md:h-full relative overflow-hidden">
              <img src={selectedPerfume.imageUrl} className="w-full h-full object-cover grayscale" alt={selectedPerfume.name} />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
              <div className="absolute bottom-20 left-16 text-white">
                 <h4 className="text-[8vw] md:text-[10rem] font-black tracking-tighter leading-[0.7] uppercase opacity-30 mix-blend-overlay">{selectedPerfume.name.split(' ')[0]}</h4>
              </div>
            </div>

            <div className="w-full md:w-[45%] p-10 md:p-20 overflow-y-auto bg-gradient-to-br from-white to-zinc-50 flex flex-col">
              <div className="mb-16">
                <span className="text-[10px] font-black uppercase tracking-[0.6em] text-zinc-400 block mb-6">{selectedPerfume.brand} ATELIER</span>
                <h3 className="text-6xl font-black tracking-tighter uppercase leading-none mb-10">{selectedPerfume.name}</h3>
                <div className="flex items-center gap-6 mb-12">
                  <p className="text-3xl font-black tracking-tight">R$ {selectedPerfume.price.toLocaleString('pt-BR')}</p>
                  <div className="h-6 w-px bg-black/10"></div>
                  <span className="text-[10px] font-bold opacity-40 uppercase tracking-[0.3em]">Signature Edition</span>
                </div>
                <p className="text-base font-light leading-relaxed text-zinc-600 border-l-4 border-black pl-8 italic">
                  "{selectedPerfume.description}"
                </p>
              </div>

              <div className="space-y-20 flex-grow">
                <div className="grid grid-cols-1 gap-12">
                  <div className="space-y-8">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 border-b border-black/5 pb-4">Arquitetura do Aroma</p>
                    <div className="space-y-8">
                      <div>
                        <p className="text-[8px] font-black uppercase tracking-[0.3em] mb-4 text-zinc-400">Head Notes</p>
                        <div className="flex flex-wrap gap-3">
                          {selectedPerfume.notes.top.map(n => <span key={n} className="text-[11px] font-bold uppercase tracking-tight px-4 py-2 bg-white border border-black/5 rounded-full">{n}</span>)}
                        </div>
                      </div>
                      <div>
                        <p className="text-[8px] font-black uppercase tracking-[0.3em] mb-4 text-zinc-400">Heart Notes</p>
                        <div className="flex flex-wrap gap-3">
                          {selectedPerfume.notes.heart.map(n => <span key={n} className="text-[11px] font-bold uppercase tracking-tight px-4 py-2 bg-white border border-black/5 rounded-full">{n}</span>)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 border-b border-black/5 pb-4">Performance Técnica</p>
                    <div className="grid grid-cols-2 gap-x-12 gap-y-8">
                      {[
                        { label: 'Projeção', val: selectedPerfume.characteristics.intensity },
                        { label: 'Fixação', val: selectedPerfume.characteristics.longevity },
                        { label: 'Rastro', val: selectedPerfume.characteristics.freshness },
                        { label: 'Corpo', val: selectedPerfume.characteristics.sweetness }
                      ].map(c => (
                        <div key={c.label}>
                          <div className="flex justify-between text-[9px] font-black uppercase tracking-widest mb-3">
                            <span>{c.label}</span>
                            <span className="opacity-40">{c.val}%</span>
                          </div>
                          <div className="h-[2px] w-full bg-zinc-100 rounded-full overflow-hidden">
                            <div className="h-full bg-black transition-all duration-1000" style={{ width: `${c.val}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-20 pt-10 border-t border-black/5">
                <button 
                  onClick={() => {
                    addToCart(selectedPerfume);
                    setSelectedPerfume(null);
                  }}
                  className="w-full py-6 bg-black text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-full hover:scale-105 transition-all shadow-2xl shadow-black/20"
                >
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Store;
