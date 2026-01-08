
import React from 'react';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { totalItems, setIsCartOpen } = useCart();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#ffffff] via-[#fcfcfc] to-[#f0f0f0] selection:bg-black selection:text-white">
      <CartDrawer />
      
      {/* Mesh Gradient Background Decor */}
      <div className="fixed inset-0 pointer-events-none opacity-40 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-50/30 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-zinc-200/50 rounded-full blur-[100px]"></div>
      </div>

      <header className="fixed top-0 left-0 w-full z-50 p-6 md:px-12 md:py-8 flex justify-between items-center transition-all duration-500 hover:bg-white/80 backdrop-blur-md border-b border-transparent hover:border-black/5">
        <div 
          className="text-2xl font-black tracking-tighter cursor-pointer group flex flex-col" 
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
        >
          <span className="leading-none">CATUNDAGABRIEL</span>
          <span className="text-[10px] tracking-[0.6em] font-light opacity-40 group-hover:opacity-100 transition-opacity">ATELIER</span>
        </div>
        
        <nav className="hidden lg:flex space-x-10 text-[10px] font-bold uppercase tracking-[0.2em] text-black/60">
          <button onClick={() => scrollTo('loja')} className="hover:text-black transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-black hover:after:w-full after:transition-all">COLEÇÕES</button>
          <button onClick={() => scrollTo('founder')} className="hover:text-black transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-black hover:after:w-full after:transition-all">O FUNDADOR</button>
          <button onClick={() => scrollTo('quiz')} className="hover:text-black transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-black hover:after:w-full after:transition-all">CONSULTORIA IA</button>
          <button onClick={() => scrollTo('news')} className="hover:text-black transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-black hover:after:w-full after:transition-all">NEWS</button>
        </nav>

        <div className="flex items-center gap-8">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest bg-black text-white px-5 py-2.5 rounded-full hover:scale-105 transition-transform shadow-lg shadow-black/10"
          >
            CART <span className="opacity-40">|</span> {totalItems}
          </button>
        </div>
      </header>

      <main className="flex-grow relative z-10">
        {children}
      </main>

      <footer className="bg-black text-white py-6 overflow-hidden border-t border-white/5 relative z-20">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-12 text-[10px] font-bold uppercase tracking-[0.4em] opacity-60">
              CATUNDAGABRIEL • LUXURY FRAGRANCES • PRIVATE CONSULTING • WORLDWIDE SHIPPING • ATELIER SÃO PAULO • 
            </span>
          ))}
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Layout;
