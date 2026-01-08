
import React, { useState } from 'react';
import { GeminiService } from '../services/geminiService';

const Visualizer: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const url = await GeminiService.generateVisualScent(prompt, "1K");
      if (url) {
        setImageUrl(url);
      } else {
        setError("Não foi possível gerar a imagem no momento.");
      }
    } catch (err) {
      console.error(err);
      setError("Erro na geração. Verifique sua chave de API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-12 items-center bg-white/5 p-8 md:p-16 border border-white/10 backdrop-blur-sm">
        <div className="text-left order-2 md:order-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40 mb-4 text-white">GENERATE SCENT ART</p>
          <h3 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">Dê um rosto ao seu perfume invisível.</h3>
          <p className="text-sm font-light text-gray-400 mb-8 leading-relaxed">
            Nossa IA generativa traduz notas olfativas em arte visual. Descreva o aroma, a sensação ou os ingredientes e veja a mágica acontecer.
          </p>
          
          <div className="space-y-6">
            <div className="relative">
              <input 
                type="text" 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="EX: FRIO DO EVEREST COM SÂNDALO SAGRADO..." 
                className="w-full bg-transparent border-b border-white/20 py-4 text-xs font-bold text-white tracking-widest outline-none focus:border-white transition-colors uppercase"
              />
            </div>
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className={`w-full py-4 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-gray-200 transition-all ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? 'TRANSFORMANDO EM ARTE...' : 'GERAR VISUAL OLFATIVO'}
            </button>
            {error && <p className="text-[9px] text-red-400 font-bold uppercase tracking-widest">{error}</p>}
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="aspect-square bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden group">
            {imageUrl ? (
              <img src={imageUrl} alt="Scent Visual" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            ) : (
              <div className="text-center p-8">
                <div className={`w-12 h-12 border-2 border-white/10 border-t-white rounded-full mx-auto mb-4 ${loading ? 'animate-spin' : ''}`}></div>
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-30 text-white">
                  {loading ? 'REFINANDO DETALHES...' : 'AGUARDANDO DESCRIÇÃO'}
                </p>
              </div>
            )}
            {imageUrl && !loading && (
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button onClick={() => setImageUrl(null)} className="text-[10px] text-white font-bold uppercase tracking-widest border border-white px-6 py-2">NOVO VISUAL</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visualizer;
