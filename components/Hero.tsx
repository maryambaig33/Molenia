import React from 'react';
import { Button } from './Button';

interface HeroProps {
  onShopNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <div className="relative h-[90vh] w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://picsum.photos/seed/jewelryhero2/1920/1080" 
          alt="Elegant Jewelry Model" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-xl space-y-8 animate-slide-up">
            <span className="text-gold-300 tracking-[0.2em] text-sm uppercase font-sans font-medium">
              New Collection 2024
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight">
              Timeless Elegance, <br/>
              <span className="italic font-light text-gold-100">Modern Soul.</span>
            </h1>
            <p className="text-stone-200 text-lg md:text-xl font-light leading-relaxed max-w-md">
              Discover hand-crafted pieces designed to capture light and celebrate your unique journey.
            </p>
            <div className="flex space-x-4 pt-4">
              <Button onClick={onShopNow} variant="secondary">Shop Collection</Button>
              <Button onClick={onShopNow} variant="outline" className="text-white border-white hover:bg-white hover:text-stone-900">
                View Lookbook
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
