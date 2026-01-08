
import React, { useState } from 'react';
import { GeminiService } from '../services/geminiService';
import { QuizStep, QuizState } from '../types';

const Quiz: React.FC = () => {
  const [step, setStep] = useState<QuizStep>(QuizStep.START);
  const [loading, setLoading] = useState(false);
  const [state, setState] = useState<QuizState>({
    mood: '',
    intensity: 50,
    notesPreference: []
  });
  const [result, setResult] = useState<any>(null);

  const startQuiz = () => setStep(QuizStep.MOOD);

  const selectMood = (mood: string) => {
    setState(prev => ({ ...prev, mood }));
    setStep(QuizStep.INTENSITY);
  };

  const selectIntensity = (val: number) => {
    setState(prev => ({ ...prev, intensity: val }));
    setStep(QuizStep.NOTES);
  };

  const toggleNote = (note: string) => {
    setState(prev => ({
      ...prev,
      notesPreference: prev.notesPreference.includes(note)
        ? prev.notesPreference.filter(n => n !== note)
        : [...prev.notesPreference, note]
    }));
  };

  const finishQuiz = async () => {
    setLoading(true);
    try {
      const res = await GeminiService.getRecommendation(state);
      setResult(res);
      setStep(QuizStep.RESULT);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case QuizStep.START:
        return (
          <div className="text-center animate-in fade-in duration-1000">
            <h3 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter uppercase">CONSULTORIA VIRTUAL</h3>
            <p className="text-sm max-w-md mx-auto mb-12 font-light leading-relaxed text-chumbo">
              Nossa inteligência artificial analisa seu perfil comportamental para encontrar a fragrância que define seu legado.
            </p>
            <button onClick={startQuiz} className="px-12 py-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all">
              INICIAR JORNADA
            </button>
          </div>
        );

      case QuizStep.MOOD:
        return (
          <div className="w-full max-w-4xl animate-in slide-in-from-bottom-8 duration-700">
            <h3 className="text-2xl font-bold mb-12 text-center tracking-widest uppercase">QUAL MEMÓRIA VOCÊ QUER EVOCAR?</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Oceano', img: 'https://images.unsplash.com/photo-1505118380757-91f5f5832de0?auto=format&fit=crop&q=80&w=400&h=400' },
                { label: 'Floresta', img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=400&h=400' },
                { label: 'Noite Urbana', img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=400&h=400' },
                { label: 'Jardim Real', img: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=400&h=400' }
              ].map(mood => (
                <button 
                  key={mood.label} 
                  onClick={() => selectMood(mood.label)}
                  className="group relative overflow-hidden aspect-square border border-black/5"
                >
                  <img src={mood.img} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" alt={mood.label} />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white text-[10px] font-black uppercase tracking-widest">{mood.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case QuizStep.INTENSITY:
        return (
          <div className="w-full max-w-xl text-center animate-in slide-in-from-right-8 duration-700">
            <h3 className="text-2xl font-bold mb-12 tracking-widest uppercase">QUAL SUA INTENSIDADE?</h3>
            <div className="px-8 mb-12">
              <input 
                type="range" 
                min="0" 
                max="100" 
                className="w-full h-[1px] bg-black appearance-none cursor-pointer"
                value={state.intensity}
                onChange={(e) => setState(prev => ({ ...prev, intensity: parseInt(e.target.value) }))}
              />
              <div className="flex justify-between mt-4 text-[10px] font-bold uppercase tracking-widest">
                <span>Discreta</span>
                <span>Projetada</span>
              </div>
            </div>
            <button onClick={() => selectIntensity(state.intensity)} className="px-12 py-4 border border-black text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
              PROSSEGUIR
            </button>
          </div>
        );

      case QuizStep.NOTES:
        return (
          <div className="w-full max-w-2xl text-center animate-in zoom-in-95 duration-700">
            <h3 className="text-2xl font-bold mb-8 tracking-widest uppercase">ACORDES DE INTERESSE</h3>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {['Amadeirado', 'Floral', 'Cítrico', 'Oriental', 'Aquático', 'Gourmand', 'Fougère', 'Especiado'].map(note => (
                <button 
                  key={note}
                  onClick={() => toggleNote(note)}
                  className={`px-6 py-2 border text-[10px] font-bold uppercase tracking-widest transition-all ${state.notesPreference.includes(note) ? 'bg-black text-white' : 'border-black hover:bg-black hover:text-white'}`}
                >
                  {note}
                </button>
              ))}
            </div>
            <button 
              onClick={finishQuiz}
              disabled={loading}
              className="px-12 py-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center mx-auto"
            >
              {loading ? 'CALCULANDO DNA OLFATIVO...' : 'VER RESULTADO'}
            </button>
          </div>
        );

      case QuizStep.RESULT:
        return (
          <div className="w-full max-w-5xl grid md:grid-cols-2 gap-16 items-center animate-in fade-in duration-1000">
            <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden shadow-2xl">
               <img src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800&h=1200" className="w-full h-full object-cover grayscale" alt="Result" />
               <div className="absolute top-8 left-8 text-black bg-white/80 backdrop-blur-md p-6">
                  <span className="text-6xl font-black tracking-tighter leading-none">{result?.matchPercentage}%</span>
                  <p className="text-[10px] font-bold uppercase tracking-widest">Compatibilidade</p>
               </div>
            </div>
            <div className="text-left">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400 mb-2 block">CONSULTORIA FINALIZADA</span>
              <h3 className="text-6xl font-black tracking-tighter mb-6 uppercase leading-none">{result?.profileTitle}</h3>
              <p className="text-lg font-light leading-relaxed mb-8 text-chumbo italic">"{result?.description}"</p>
              
              <div className="mb-12">
                <p className="text-[10px] font-bold uppercase tracking-widest mb-6 border-b border-black/10 pb-2">Estrutura Recomendada</p>
                <div className="flex flex-wrap gap-2">
                  {result?.recommendedNotes.map((n: string) => (
                    <span key={n} className="text-[9px] font-bold uppercase tracking-widest px-4 py-2 bg-off-white border border-black/5">{n}</span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <button className="w-full py-5 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl">
                  ADQUIRIR ASSINATURA EXCLUSIVA
                </button>
                <button onClick={() => setStep(QuizStep.START)} className="w-full py-5 border border-black text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                  NOVA CONSULTORIA
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section className="min-h-screen bg-white py-32 px-6 flex items-center justify-center border-t border-black/5" id="quiz">
      {renderStep()}
    </section>
  );
};

export default Quiz;
