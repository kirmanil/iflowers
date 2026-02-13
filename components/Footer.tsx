
import React from 'react';

const Footer: React.FC<{ id?: string }> = ({ id }) => {
  return (
    <footer id={id} className="bg-white border-t border-black/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-semibold tracking-tighter mb-6">
              i<span className="text-[#FF69B4]">Flowers</span>
            </div>
            <p className="text-sm text-black/40 font-light max-w-xs">
              Ваш персональный флорист. Мы делаем мир красивее один букет за другим.
            </p>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest font-normal mb-6">Меню</h4>
            <ul className="space-y-4 text-sm text-black/50 font-light">
              <li><a href="#home" className="hover:text-black transition-colors">Главная</a></li>
              <li><a href="#catalog" className="hover:text-black transition-colors">Каталог</a></li>
              <li><a href="#delivery" className="hover:text-black transition-colors">Доставка</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest font-normal mb-6">Контакты</h4>
            <ul className="space-y-4 text-sm text-black/50 font-light">
              <li>+7 (999) 123-45-67</li>
              <li>info@iflowers.ru</li>
              <li>ул. Цветочная, 10, Москва</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest font-normal mb-6">Соцсети</h4>
            <div className="flex space-x-6 text-black/50">
              <a href="#" className="hover:text-[#FF69B4] transition-colors">Instagram</a>
              <a href="#" className="hover:text-[#8A2BE2] transition-colors">Telegram</a>
              <a href="#" className="hover:text-black transition-colors">WhatsApp</a>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-black/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-black/30">
            &copy; 2025 iFlowers. Все права защищены.
          </p>
          <div className="flex space-x-8 text-xs text-black/30">
            <a href="#" className="hover:text-black transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-black transition-colors">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
