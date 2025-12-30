
export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  image?: string;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export interface Review {
  name: string;
  text: string;
  rating: number;
}
