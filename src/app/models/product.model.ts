export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  subcategory: string;
  images: string[];
  sizes: string[];
  stock: number;
  featured?: boolean;
}
