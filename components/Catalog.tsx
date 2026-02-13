
import React, { useState } from 'react';
import { BOUQUETS } from '../constants';
import { Bouquet } from '../types';
import { StarIcon } from './Icons';
import ProductModal from './ProductModal';

interface CatalogProps {
  onAddToCart: (bouquet: Bouquet, stems: number) => void;
}

const Catalog: React.FC<CatalogProps> = ({ onAddToCart }) => {
  const [selectedBouquet, setSelectedBouquet] = useState<Bouquet | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-12">
        {BOUQUETS.map((bouquet) => (
          <div 
            key={bouquet.id} 
            className="group relative bg-white/80 glass border border-black/5 md:border-2 md:border-transparent hover:border-[#FF69B4]/20 rounded-[16px] md:rounded-[20px] p-2 md:p-5 transition-all duration-500 hover:shadow-2xl hover:shadow-pink-100/50 overflow-hidden"
          >
            {/* Clickable Image to open Modal */}
            <div 
              className="aspect-[4/5] overflow-hidden rounded-[12px] md:rounded-[16px] mb-3 md:mb-6 relative shadow-inner bg-gray-50 cursor-pointer"
              onClick={() => setSelectedBouquet(bouquet)}
            >
              <img 
                src={bouquet.image} 
                alt={bouquet.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1522673607200-1648832cee98?q=80&w=800&auto=format&fit=crop`;
                }}
              />
              <div className="absolute inset-0 border border-black/5 rounded-[12px] md:rounded-[16px] pointer-events-none" />
              
              {/* Quick Rating Badge on Image - Smaller on mobile */}
              <div className="absolute top-2 left-2 md:top-4 md:left-4 glass px-2 py-1 md:px-3 md:py-1.5 rounded-full flex items-center space-x-1 border border-white/40 shadow-sm">
                <StarIcon className="w-2.5 h-2.5 md:w-3 md:h-3 text-yellow-400" />
                <span className="text-[9px] md:text-[10px] font-bold tracking-tight">{bouquet.rating}</span>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-2 md:space-y-4 px-1 pb-1">
              <div className="cursor-pointer" onClick={() => setSelectedBouquet(bouquet)}>
                <h3 className="text-sm md:text-2xl font-light md:font-extralight tracking-tight text-black group-hover:text-[#FF69B4] truncate transition-colors">
                  {bouquet.name}
                </h3>
                <div className="flex items-center space-x-1 md:space-x-2 mt-0.5 md:mt-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon 
                        key={i} 
                        className={`w-2 md:w-3 h-2 md:h-3 ${i < Math.floor(bouquet.rating) ? 'text-purple-400' : 'text-gray-200'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-[8px] md:text-[10px] text-gray-400 uppercase tracking-widest font-medium">({bouquet.reviews})</span>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between pt-1 md:pt-4 space-y-2 md:space-y-0">
                <div className="flex flex-col">
                  <span className="text-[8px] md:text-[10px] text-gray-400 uppercase tracking-widest font-bold">от</span>
                  <span className="text-base md:text-2xl font-light text-black leading-tight">{bouquet.price} ₽</span>
                </div>
                <button 
                  onClick={() => onAddToCart(bouquet, 15)}
                  className="w-full md:w-auto px-3 md:px-6 py-2 md:py-3 border border-[#FF69B4]/20 md:border-2 text-[#FF69B4] text-[9px] md:text-xs uppercase tracking-widest font-semibold rounded-full hover:bg-[#FF69B4] hover:text-white transition-all duration-300 transform active:scale-95"
                >
                  В корзину
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedBouquet && (
        <ProductModal 
          bouquet={selectedBouquet} 
          onClose={() => setSelectedBouquet(null)} 
          onAddToCart={onAddToCart}
        />
      )}
    </>
  );
};

export default Catalog;
