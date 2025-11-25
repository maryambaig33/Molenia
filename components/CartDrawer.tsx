import React from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { Button } from './Button';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove 
}) => {
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div 
        className={`fixed inset-y-0 right-0 w-full md:w-[450px] bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="px-6 py-6 border-b border-stone-100 flex items-center justify-between">
            <h2 className="text-xl font-serif font-semibold text-stone-900">Your Selection</h2>
            <button onClick={onClose} className="text-stone-400 hover:text-stone-900 transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <ShoppingBag size={48} className="text-stone-200" />
                <p className="text-stone-500 font-sans">Your shopping bag is empty.</p>
                <Button variant="outline" onClick={onClose}>Continue Shopping</Button>
              </div>
            ) : (
              items.map(item => (
                <div key={item.id} className="flex space-x-4 animate-fade-in">
                  <div className="w-24 h-24 bg-stone-100 rounded-sm overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-lg text-stone-900 leading-tight">{item.name}</h3>
                      <p className="text-sm text-stone-500 mt-1">{item.material} • {item.category}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-stone-200 rounded-sm">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1 hover:bg-stone-50 text-stone-500"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-2 text-sm font-sans">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1 hover:bg-stone-50 text-stone-500"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="font-serif font-medium">${item.price * item.quantity}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-stone-100 p-6 space-y-4 bg-stone-50">
              <div className="flex justify-between items-center text-stone-600">
                <span className="font-sans text-sm uppercase">Subtotal</span>
                <span className="font-serif text-xl font-medium text-stone-900">${subtotal}</span>
              </div>
              <p className="text-xs text-stone-400 text-center">Shipping & taxes calculated at checkout</p>
              <Button fullWidth>Proceed to Checkout</Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
