// Tipos compartidos entre frontend y backend
export interface Author {
  name: string;
  lastname: string;
}

export interface Price {
  currency: string;
  amount: number;
  decimals: number;
}

export interface ProductItem {
  id: string;
  title: string;
  price: Price;
  picture: string;
  condition: 'new' | 'used';
  free_shipping: boolean;
}

export interface ProductDetail extends ProductItem {
  sold_quantity: number;
  description: string;
  pictures: string[]; // Array de imágenes para la galería
}

export interface SearchResponse {
  author: Author;
  categories: string[];
  items: ProductItem[];
}

export interface DetailResponse {
  author: Author;
  categories: string[];
  item: ProductDetail;
}

// Estructura de datos mock
export interface MockProduct {
  id: string;
  title: string;
  price: Price;
  picture: string;
  condition: 'new' | 'used';
  free_shipping: boolean;
  sold_quantity: number;
  description: string;
  categories: string[];
  pictures: string[]; // Array de imágenes para la galería
}