
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import Features from './components/Features';
import Footer from './components/Footer';
import { Bouquet, CartItem } from './types';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = useCallback((bouquet: Bouquet, stems: number) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === bouquet.id && item.selectedStems === stems);
      if (existing) {
        return prev.map(item => 
          (item.id === bouquet.id && item.selectedStems === stems) 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...bouquet, quantity: 1, selectedStems: stems }];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((id: number, stems: number) => {
    setCartItems(prev => prev.filter(item => !(item.id === id && item.selectedStems === stems)));
  }, []);

  const updateQuantity = useCallback((id: number, stems: number, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id && item.selectedStems === stems) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  }, []);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col font-light selection:bg-pink-100 relative overflow-x-hidden">
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-[-1]"
        style={{ 
          backgroundImage: `url('images/hero-flower.jpg')`,
          backgroundSize: '400px',
          backgroundRepeat: 'repeat',
          filter: 'grayscale(100%)'
        }}
      />

      <Header 
        cartCount={totalItems} 
        isScrolled={isScrolled} 
        onCartClick={() => setIsCartOpen(true)}
        cartItems={cartItems}
        isCartOpen={isCartOpen}
        onCloseCart={() => setIsCartOpen(false)}
        onRemoveItem={(id, stems) => removeFromCart(id, stems!)}
        onUpdateQuantity={(id, delta, stems) => updateQuantity(id, stems!, delta)}
      />
      
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>

        <section id="catalog" className="py-16 md:py-32 bg-white/40">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center mb-10 md:mb-20 text-center">
              <span className="text-[#FF69B4] text-[10px] md:text-xs uppercase tracking-[0.3em] font-semibold mb-2 md:mb-4">Наш выбор</span>
              <h2 className="text-3xl md:text-6xl font-extralight text-black tracking-tighter">
                Популярные букеты
              </h2>
              <p className="text-black/40 mt-2 md:mt-4 max-w-sm text-xs md:text-base px-4">Выберите свой идеальный букет и количество цветов</p>
              <div className="w-16 md:w-24 h-[1px] bg-gradient-to-r from-transparent via-black/20 to-transparent mt-6 md:mt-8" />
            </div>
            <Catalog onAddToCart={addToCart} />
          </div>
        </section>

        <section id="delivery" className="py-16 md:py-32 bg-gray-50/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center mb-10 md:mb-20 text-center">
              <span className="text-[#8A2BE2] text-[10px] md:text-xs uppercase tracking-[0.3em] font-semibold mb-2 md:mb-4">Почему мы</span>
              <h2 className="text-3xl md:text-6xl font-extralight text-black tracking-tighter">
                Наши преимущества
              </h2>
            </div>
            <Features />
          </div>
        </section>
      </main>

      <Footer id="contacts" />
    </div>
  );
};

export default App;
