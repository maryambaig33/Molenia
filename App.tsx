import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CartDrawer } from './components/CartDrawer';
import { AIStylist } from './components/AIStylist';
import { PRODUCTS, CATEGORIES } from './constants';
import { Button } from './components/Button';
import { CartItem, Product, ViewState } from './types';
import { Filter, Star, Check } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('HOME');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const renderProductGrid = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
      {filteredProducts.map(product => (
        <div key={product.id} className="group cursor-pointer" onClick={() => {
          setSelectedProduct(product);
          setView('PRODUCT_DETAIL');
        }}>
          <div className="relative aspect-[3/4] overflow-hidden bg-stone-100 mb-4">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {product.bestseller && (
              <span className="absolute top-4 left-4 bg-white/90 text-stone-900 text-[10px] uppercase font-bold px-3 py-1 tracking-widest">
                Bestseller
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center pb-8 bg-gradient-to-t from-stone-900/40 to-transparent">
               <Button 
                variant="primary" 
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
                className="w-full max-w-[80%]"
               >
                 Add to Bag
               </Button>
            </div>
          </div>
          <div className="text-center">
            <h3 className="font-serif text-lg text-stone-900 group-hover:text-gold-600 transition-colors">
              {product.name}
            </h3>
            <p className="text-stone-500 text-sm mt-1">${product.price}</p>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header 
        onCartClick={() => setIsCartOpen(true)} 
        cartItemCount={cartItems.reduce((a, b) => a + b.quantity, 0)}
        onNavigate={setView}
      />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />

      <AIStylist />

      <main className="flex-grow">
        {view === 'HOME' && (
          <>
            <Hero onShopNow={() => setView('SHOP')} />
            
            {/* Featured Categories */}
            <section className="py-24 bg-white">
              <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                  <h2 className="text-4xl font-serif text-stone-900 mb-4">Curated Collections</h2>
                  <p className="text-stone-500 font-light">Explore our most coveted pieces, designed for the modern muse.</p>
                </div>
                
                {renderProductGrid()}
                
                <div className="mt-16 text-center">
                  <Button variant="outline" onClick={() => setView('SHOP')}>View All Creations</Button>
                </div>
              </div>
            </section>

             {/* Brand Values */}
             <section className="py-20 bg-stone-100">
               <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                 {[
                   { title: 'Ethically Sourced', desc: 'Conflict-free diamonds and recycled gold.' },
                   { title: 'Handcrafted', desc: 'Made by master artisans in Italy.' },
                   { title: 'Lifetime Warranty', desc: 'We stand by the quality of every piece.' }
                 ].map((feature, i) => (
                   <div key={i} className="p-6">
                     <h3 className="font-serif text-xl mb-3 text-stone-900">{feature.title}</h3>
                     <p className="text-stone-500 text-sm">{feature.desc}</p>
                   </div>
                 ))}
               </div>
             </section>
          </>
        )}

        {view === 'SHOP' && (
          <div className="pt-32 pb-24 container mx-auto px-6">
             <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                  <h1 className="text-4xl font-serif text-stone-900 mb-4">All Jewelry</h1>
                  <p className="text-stone-500">Showing {filteredProducts.length} results</p>
                </div>
                <div className="flex space-x-2 mt-6 md:mt-0 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                        activeCategory === cat 
                          ? 'bg-stone-900 text-white' 
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
             </div>
             {renderProductGrid()}
          </div>
        )}

        {view === 'PRODUCT_DETAIL' && selectedProduct && (
          <div className="pt-32 pb-24 container mx-auto px-6">
            <button 
              onClick={() => setView('SHOP')}
              className="text-stone-500 hover:text-stone-900 mb-8 flex items-center text-sm font-medium uppercase tracking-wide"
            >
              ← Back to Shop
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
              <div className="bg-stone-50 aspect-square overflow-hidden">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-gold-600 font-medium tracking-widest text-sm uppercase mb-2">
                  {selectedProduct.category}
                </span>
                <h1 className="text-5xl font-serif text-stone-900 mb-6">{selectedProduct.name}</h1>
                <p className="text-2xl font-light text-stone-800 mb-8">${selectedProduct.price}</p>
                
                <p className="text-stone-600 leading-relaxed mb-8 border-t border-b border-stone-100 py-6">
                  {selectedProduct.description}
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-2 text-sm text-stone-600">
                    <Check size={16} className="text-green-600" />
                    <span>In stock and ready to ship</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-stone-600">
                    <Star size={16} className="text-gold-500" />
                    <span>2-Year Care Plan Included</span>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button 
                    onClick={() => addToCart(selectedProduct)} 
                    fullWidth 
                    className="h-14"
                  >
                    Add to Bag
                  </Button>
                  <Button variant="outline" className="h-14 px-6">
                    <Star size={20} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-stone-900 text-white py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-serif font-bold tracking-widest mb-6">MOLENIA</h3>
            <p className="text-stone-400 max-w-sm leading-relaxed">
              Crafting future heirlooms for the modern romantic. 
              We believe in sustainable luxury and the power of a perfect detail.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-6 text-gold-200">Shop</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li className="hover:text-white cursor-pointer">New Arrivals</li>
              <li className="hover:text-white cursor-pointer">Best Sellers</li>
              <li className="hover:text-white cursor-pointer">Engagement</li>
              <li className="hover:text-white cursor-pointer">Gifts</li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-6 text-gold-200">Customer Care</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li className="hover:text-white cursor-pointer">Contact Us</li>
              <li className="hover:text-white cursor-pointer">Shipping & Returns</li>
              <li className="hover:text-white cursor-pointer">Size Guide</li>
              <li className="hover:text-white cursor-pointer">FAQ</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-stone-800 text-center text-stone-600 text-xs">
          © 2024 Molenia Jewelry. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
