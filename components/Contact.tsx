
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-20 bg-white" id="contato">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-24 items-start">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400 block mb-6">CONCIERGE PRIVADO</span>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9] mb-12">
              Toque<br/>Humano.
            </h2>
            <p className="text-lg font-light text-chumbo leading-relaxed mb-12 max-w-md">
              Para experiências de consultoria presencial em nosso atelier ou eventos corporativos exclusivos, nossa equipe está à disposição.
            </p>
            
            <div className="space-y-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-30 mb-2">TELEFONE</p>
                <p className="text-xl font-bold">+55 11 9999-0000</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-30 mb-2">EMAIL</p>
                <p className="text-xl font-bold">concierge@essenciadigital.com</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-30 mb-2">LOCAL</p>
                <p className="text-xl font-bold">Jardins, São Paulo — BR</p>
              </div>
            </div>
          </div>

          <div className="bg-off-white p-10 md:p-16 border border-black/5">
            <h3 className="text-2xl font-black tracking-tighter uppercase mb-10">Envie uma mensagem</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <label className="text-[9px] font-bold uppercase tracking-widest opacity-40 block mb-2">Nome Completo</label>
                <input type="text" className="w-full bg-transparent border-b border-black/10 py-2 outline-none focus:border-black transition-colors" />
              </div>
              <div className="relative">
                <label className="text-[9px] font-bold uppercase tracking-widest opacity-40 block mb-2">Email Corporativo</label>
                <input type="email" className="w-full bg-transparent border-b border-black/10 py-2 outline-none focus:border-black transition-colors" />
              </div>
              <div className="relative">
                <label className="text-[9px] font-bold uppercase tracking-widest opacity-40 block mb-2">Mensagem</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-black/10 py-2 outline-none focus:border-black transition-colors resize-none"></textarea>
              </div>
              <button className="w-full py-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all">
                ENVIAR SOLICITAÇÃO
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
