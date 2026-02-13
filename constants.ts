
import { Bouquet, Feature, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Главная', href: '#home' },
  { label: 'Каталог', href: '#catalog' },
  { label: 'Доставка', href: '#delivery' },
  { label: 'Контакты', href: '#contacts' },
];

const MOCK_REVIEWS = [
  { id: 1, author: 'Анна С.', date: '12.05.2024', rating: 5, comment: 'Букет просто чудесный! Аромат на всю комнату.' },
  { id: 2, author: 'Михаил', date: '01.06.2024', rating: 4, comment: 'Доставили быстро, но упаковка немного помялась.' },
  { id: 3, author: 'Елена В.', date: '15.06.2024', rating: 5, comment: 'Самые свежие цветы, которые я видела в этом городе.' },
];

export const BOUQUETS: Bouquet[] = [
  { 
    id: 1, name: 'Нежность', price: 2500, image: 'images/bouquet1.jpg', rating: 5.0, reviews: 12,
    description: 'Изысканное сочетание пионовидных роз и эвкалипта для самых нежных чувств.',
    reviewsList: MOCK_REVIEWS 
  },
  { 
    id: 2, name: 'Вдохновение', price: 3200, image: 'images/bouquet2.jpg', rating: 4.8, reviews: 8,
    description: 'Яркий микс сезонных цветов, созданный для творческих натур.',
    reviewsList: MOCK_REVIEWS 
  },
  { 
    id: 3, name: 'Лавандовый сон', price: 2800, image: 'images/bouquet3.jpg', rating: 4.9, reviews: 15,
    description: 'Успокаивающая композиция с французской лавандой и белыми розами.',
    reviewsList: MOCK_REVIEWS 
  },
  { 
    id: 4, name: 'Розовое утро', price: 3000, image: 'images/bouquet4.jpg', rating: 4.7, reviews: 21,
    description: 'Классика в современном исполнении. Идеальный подарок на свидание.',
    reviewsList: MOCK_REVIEWS 
  },
  { 
    id: 5, name: 'Фиалковый рай', price: 3500, image: 'images/bouquet5.jpg', rating: 5.0, reviews: 5,
    description: 'Экзотические цветы фиолетовых оттенков в стильной дизайнерской упаковке.',
    reviewsList: MOCK_REVIEWS 
  },
  { 
    id: 6, name: 'Белая симфония', price: 2700, image: 'images/bouquet6.jpg', rating: 4.6, reviews: 10,
    description: 'Чистота и гармония белых лилий и хризантем.',
    reviewsList: MOCK_REVIEWS 
  },
];

export const FEATURES: Feature[] = [
  { id: 1, title: 'Свежие цветы', description: 'Ежедневные поставки из лучших плантаций', icon: 'Fresh' },
  { id: 2, title: 'Быстрая доставка', description: 'Привезем букет за 60 минут в любую точку города', icon: 'Delivery' },
  { id: 3, title: 'Подарочная упаковка', description: 'Стильное оформление для каждого заказа', icon: 'Gift' },
  { id: 4, title: 'Открытки в подарок', description: 'Добавьте нежные слова к вашему букету', icon: 'Card' },
];
