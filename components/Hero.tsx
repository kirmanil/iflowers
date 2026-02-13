
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[85vh] md:h-screen w-full flex items-center overflow-hidden">
      {/* Background Image from folder */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{ 
          backgroundImage: `url('images/hero-flower.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full pt-10 md:pt-20">
        <div className="max-w-2xl animate-in fade-in slide-in-from-left-8 duration-1000 delay-200">
          <div className="inline-block px-3 py-1 bg-pink-50 text-[#FF69B4] text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-semibold rounded-full mb-4 md:mb-6 border border-pink-100">
            Premium Floral Boutique
          </div>
          <h1 className="text-4xl md:text-8xl font-extralight tracking-tight mb-4 md:mb-8 leading-tight md:leading-[1.1]">
            Цветы для <br className="hidden md:block" />
            <span className="italic font-normal text-black">особенных</span> моментов
          </h1>
          <p className="text-base md:text-2xl text-black/70 font-light mb-8 md:mb-12 max-w-lg leading-relaxed">
            Свежие букеты с доставкой по городу. Мы создаем атмосферу праздника в каждом лепестке.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <a 
              href="#catalog"
              className="text-center inline-block px-8 md:px-12 py-4 md:py-5 bg-[#FF69B4] text-white text-[10px] md:text-sm uppercase tracking-widest rounded-full hover:bg-[#ff4da6] transition-all duration-300 shadow-lg shadow-pink-200"
            >
              Заказать букет
            </a>
            <a 
              href="#catalog"
              className="text-center inline-block px-8 md:px-12 py-4 md:py-5 border border-black/10 text-black text-[10px] md:text-sm uppercase tracking-widest rounded-full hover:bg-black hover:text-white transition-all duration-300"
            >
              Каталог
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce opacity-40 hidden md:block">
        <div className="w-px h-16 bg-gradient-to-b from-black to-transparent" />
      </div>
    </div>
  );
};

export default Hero;
