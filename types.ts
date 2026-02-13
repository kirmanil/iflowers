
export interface Review {
  id: number;
  author: string;
  date: string;
  rating: number;
  comment: string;
}

export interface Bouquet {
  id: number;
  name: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  reviewsList: Review[];
  description: string;
}

export interface CartItem extends Bouquet {
  quantity: number;
  selectedStems: number;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}
