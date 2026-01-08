
import React from 'react';
import { useCart } from '../context/CartContext';

const CartDrawer: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-10 animate-in slide-in-from-right duration-500">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-xl font-black uppercase tracking-tighter">Carrinho</h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="text-[10px] font-bold uppercase tracking-widest opacity-30 hover:opacity-100 transition-opacity"
          >
            Fechar
          </button>
        </div>

        <div className="flex-grow overflow-y-auto space-y-8 pr-4 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em]">Seu carrinho está vazio</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-6 border-b border-black/5 pb-8">
                <div className="w-24 aspect-[3/4] bg-off-white overflow-hidden">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover grayscale" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-tight">{item.name}</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{item.brand}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-black/10 px-2 py-1 gap-4">
                      <button onClick={() => updateQuantity(item.id, -1)} className="text-xs font-bold">-</button>
                      <span className="text-[10px] font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="text-xs font-bold">+</button>
                    </div>
                    <p className="text-xs font-bold">R$ {(item.price * item.quantity).toLocaleString('pt-BR')}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-[8px] font-bold uppercase tracking-widest text-red-500 mt-2 text-left"
                  >
                    Remover
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="pt-10 border-t border-black/10">
            <div className="flex justify-between items-end mb-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40">Subtotal</span>
              <span className="text-2xl font-black">R$ {totalPrice.toLocaleString('pt-BR')}</span>
            </div>
            <button className="w-full py-5 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl">
              Finalizar Pedido
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
