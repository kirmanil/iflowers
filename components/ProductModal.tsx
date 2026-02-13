
import React, { useState } from 'react';
import { Bouquet, Review } from '../types';
import { XIcon, StarIcon } from './Icons';

interface ProductModalProps {
  bouquet: Bouquet;
  onClose: () => void;
  onAddToCart: (bouquet: Bouquet, stems: number) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ bouquet, onClose, onAddToCart }) => {
  const [selectedStems, setSelectedStems] = useState(15);
  const stemOptions = [9, 15, 25, 51];
  
  const calculatePrice = (stems: number) => {
    const multiplier = stems / 15;
    return Math.round(bouquet.price * multiplier);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end md:items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-4xl h-[90vh] md:h-auto md:max-h-[90vh] overflow-y-auto rounded-t-[32px] md:rounded-[32px] shadow-2xl flex flex-col md:flex-row animate-in slide-in-from-bottom md:zoom-in-95 duration-300">
        <button onClick={onClose} className="absolute top-4 right-4 md:top-6 md:right-6 z-10 p-2 glass rounded-full hover:bg-black/5 transition-colors">
          <XIcon className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Left: Image */}
        <div className="w-full md:w-1/2 h-[35vh] md:h-auto overflow-hidden flex-shrink-0">
          <img 
            src={bouquet.image} 
            alt={bouquet.name} 
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1522673607200-1648832cee98?q=80&w=800&auto=format&fit=crop`;
            }}
          />
        </div>

        {/* Right: Details */}
        <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col overflow-y-visible md:overflow-y-auto">
          <div className="mb-6 md:mb-8">
            <h2 className="text-2xl md:text-4xl font-extralight tracking-tight mb-2">{bouquet.name}</h2>
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className={`w-3.5 h-3.5 md:w-4 md:h-4 ${i < Math.floor(bouquet.rating) ? 'text-yellow-400' : 'text-gray-200'}`} />
                ))}
              </div>
              <span className="text-xs md:text-sm text-gray-400">({bouquet.reviews} отзывов)</span>
            </div>
          </div>

          <p className="text-black/60 font-light mb-6 md:mb-8 leading-relaxed text-sm md:text-base">
            {bouquet.description}
          </p>

          <div className="mb-8 md:mb-10">
            <label className="block text-[10px] md:text-xs uppercase tracking-widest font-bold text-gray-400 mb-3 md:mb-4">Количество цветов</label>
            <div className="grid grid-cols-4 gap-2 md:gap-3">
              {stemOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setSelectedStems(opt)}
                  className={`py-2 md:py-3 rounded-xl border-2 transition-all text-xs md:text-sm ${
                    selectedStems === opt 
                      ? 'border-[#FF69B4] bg-pink-50 text-[#FF69B4] font-semibold' 
                      : 'border-black/5 text-black/60'
                  }`}
                >
                  {opt} шт
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-6 md:pt-8 border-t border-black/5">
            <div className="flex items-center justify-between mb-6 md:mb-8">
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Итого</span>
                <span className="text-2xl md:text-3xl font-light text-black">{calculatePrice(selectedStems)} ₽</span>
              </div>
              <button 
                onClick={() => {
                  const updatedBouquet = { ...bouquet, price: calculatePrice(selectedStems) };
                  onAddToCart(updatedBouquet, selectedStems);
                  onClose();
                }}
                className="px-6 md:px-10 py-3 md:py-4 bg-[#FF69B4] text-white text-[10px] md:text-sm uppercase tracking-widest rounded-full hover:bg-[#ff4da6] transition-all transform active:scale-95 shadow-lg shadow-pink-200"
              >
                В корзину
              </button>
            </div>

            {/* Reviews Section */}
            <div className="mt-2">
              <h4 className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold text-gray-400 mb-4 md:mb-6 border-b border-black/5 pb-2">Отзывы</h4>
              <div className="space-y-4 md:space-y-6 pb-6">
                {bouquet.reviewsList.map((review: Review) => (
                  <div key={review.id} className="text-sm">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-semibold text-xs md:text-sm">{review.author}</span>
                      <span className="text-[9px] text-gray-300">{review.date}</span>
                    </div>
                    <div className="flex mb-1.5 md:mb-2">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon key={i} className={`w-2.5 h-2.5 md:w-3 md:h-3 ${i < review.rating ? 'text-[#8A2BE2]' : 'text-gray-100'}`} />
                      ))}
                    </div>
                    <p className="text-gray-500 italic font-light text-xs md:text-sm">"{review.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
