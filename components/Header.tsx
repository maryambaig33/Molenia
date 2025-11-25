import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  onCartClick: () => void;
  cartItemCount: number;
  onNavigate: (view: any) => void;
}

export const Header: React.FC<HeaderProps> = ({ onCartClick, cartItemCount, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-stone-800"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <div 
          className="text-2xl font-serif font-bold tracking-widest text-stone-900 cursor-pointer"
          onClick={() => onNavigate('HOME')}
        >
          MOLENIA
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-12">
          {['Collections', 'Rings', 'Necklaces', 'About'].map((item) => (
            <button 
              key={item}
              onClick={() => onNavigate('SHOP')}
              className="text-stone-600 hover:text-gold-600 font-sans text-xs uppercase tracking-widest transition-colors"
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-6">
          <button className="text-stone-600 hover:text-stone-900 hidden sm:block">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button 
            className="text-stone-800 hover:text-gold-600 relative transition-colors"
            onClick={onCartClick}
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-stone-100 shadow-lg py-8 px-6 flex flex-col space-y-6 animate-fade-in">
          {['Collections', 'Rings', 'Necklaces', 'About'].map((item) => (
            <button 
              key={item}
              onClick={() => {
                onNavigate('SHOP');
                setIsMobileMenuOpen(false);
              }}
              className="text-stone-800 font-sans text-sm uppercase tracking-widest text-left"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
