
import React, { useState } from 'react';
import { NAV_LINKS } from '../constants';
import { BasketIcon, ProfileIcon, XIcon } from './Icons';
import { CartItem } from '../types';

interface HeaderProps {
  cartCount: number;
  isScrolled: boolean;
  onCartClick: () => void;
  cartItems: CartItem[];
  isCartOpen: boolean;
  onCloseCart: () => void;
  onRemoveItem: (id: number, stems?: number) => void;
  onUpdateQuantity: (id: number, delta: number, stems?: number) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  cartCount, 
  isScrolled, 
  onCartClick,
  cartItems,
  isCartOpen,
  onCloseCart,
  onRemoveItem,
  onUpdateQuantity
}) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="text-2xl font-semibold tracking-tighter cursor-pointer">
            i<span className="text-[#FF69B4]">Flowers</span>
          </div>

          <nav className="hidden md:flex items-center space-x-10">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.href} 
                href={link.href}
                className="text-sm uppercase tracking-widest text-black/70 hover:text-black transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-6 relative">
            <button 
              onClick={onCartClick}
              className="relative group focus:outline-none"
            >
              <BasketIcon className="w-6 h-6 text-black group-hover:text-[#FF69B4] transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#FF69B4] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            <div className="relative">
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="focus:outline-none"
              >
                <ProfileIcon className="w-6 h-6 text-black hover:text-[#8A2BE2] transition-colors" />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-4 w-48 glass rounded-xl shadow-xl p-2 border border-black/5 animate-in fade-in slide-in-from-top-2 duration-200">
                  <button className="w-full text-left px-4 py-2 text-sm hover:bg-black/5 rounded-lg transition-colors">Войти</button>
                  <button className="w-full text-left px-4 py-2 text-sm hover:bg-black/5 rounded-lg transition-colors">Регистрация</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      <div 
        className={`fixed inset-0 z-[60] transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onCloseCart} />
        <div 
          className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-500 transform ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-6 border-b border-black/5">
              <h2 className="text-xl font-light uppercase tracking-widest">Ваша корзина ({cartCount})</h2>
              <button onClick={onCloseCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <XIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <BasketIcon className="w-12 h-12 text-gray-200" />
                  <p className="text-gray-400 font-light">Корзина пуста. <br/>Самое время выбрать красивый букет!</p>
                  <button 
                    onClick={onCloseCart}
                    className="text-xs uppercase tracking-widest text-[#FF69B4] hover:underline"
                  >
                    Вернуться в каталог
                  </button>
                </div>
              ) : (
                cartItems.map((item, idx) => (
                  <div key={`${item.id}-${item.selectedStems}-${idx}`} className="flex space-x-4 border-b border-black/5 pb-6">
                    <img src={item.image} className="w-20 h-24 object-cover rounded-lg" alt={item.name} />
                    <div className="flex-grow">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-sm">{item.name}</h4>
                          <span className="text-[10px] text-pink-500 font-bold uppercase tracking-wider">{item.selectedStems} шт.</span>
                        </div>
                        <button onClick={() => onRemoveItem(item.id, item.selectedStems)} className="text-gray-300 hover:text-red-400">
                          <XIcon className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{item.price} ₽</p>
                      <div className="flex items-center space-x-4 mt-4">
                        <div className="flex items-center border border-black/5 rounded-full px-2 py-1">
                          <button onClick={() => onUpdateQuantity(item.id, -1, item.selectedStems)} className="px-2 hover:text-[#FF69B4] transition-colors">-</button>
                          <span className="text-xs w-6 text-center">{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.id, 1, item.selectedStems)} className="px-2 hover:text-[#FF69B4] transition-colors">+</button>
                        </div>
                        <span className="text-sm font-light ml-auto">{item.price * item.quantity} ₽</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-6 border-t border-black/5 bg-gray-50/50">
                <div className="flex justify-between items-end mb-6">
                  <span className="text-xs uppercase tracking-widest text-gray-400 font-medium">Итого</span>
                  <span className="text-2xl font-light">{totalPrice} ₽</span>
                </div>
                <button className="w-full py-4 bg-black text-white text-xs uppercase tracking-widest rounded-full hover:bg-gray-800 transition-all transform active:scale-95 shadow-xl shadow-black/10">
                  Оформить заказ
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
