import { Product } from '../../models/product.model';

export const products: Product[] = [
  {
    id: 1,
    name: 'Classic White T-Shirt',
    price: 19.99,
    description: 'A comfortable and versatile white t-shirt made from 100% cotton.',
    category: 'Clothing',
    subcategory: 'T-Shirts',
    images: [
     ' https://classicfella.com/cdn/shop/files/TShirt_White_Trans_0.5x_8537c1fa-10c5-4246-b7fb-55ff5b3a9eb1.png?v=1690384635&width=2048'
],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 50,
    featured: true
  },
  {
    id: 2,
    name: 'Blue Denim Jeans',
    price: 49.99,
    description: 'Stylish blue denim jeans with a modern slim fit.',
    category: 'Clothing',
    subcategory: 'Jeans',
    images: [
      'assets/images/products/blue-jeans-1.jpg',
      'assets/images/products/blue-jeans-2.jpg'
    ],
    sizes: ['28', '30', '32', '34', '36'],
    stock: 35
  },
  {
    id: 3,
    name: 'Running Shoes',
    price: 89.99,
    description: 'Lightweight running shoes designed for maximum comfort and performance.',
    category: 'Footwear',
    subcategory: 'Sneakers',
    images: [
      'assets/images/products/running-shoes-1.jpg',
      'assets/images/products/running-shoes-2.jpg'
    ],
    sizes: ['7', '8', '9', '10', '11'],
    stock: 20,
    featured: true
  },
  {
    id: 4,
    name: 'Leather Wallet',
    price: 29.99,
    description: 'Premium leather wallet with multiple card slots and compartments.',
    category: 'Accessories',
    subcategory: 'Wallets',
    images: [
      'assets/images/products/leather-wallet-1.jpg',
      'assets/images/products/leather-wallet-2.jpg'
    ],
    sizes: [],
    stock: 100
  },
  {
    id: 5,
    name: 'Smartwatch Series 5',
    price: 199.99,
    description: 'Feature-packed smartwatch with heart rate monitor and GPS tracking.',
    category: 'Electronics',
    subcategory: 'Wearables',
    images: [
      'assets/images/products/smartwatch-1.jpg',
      'assets/images/products/smartwatch-2.jpg'
    ],
    sizes: [],
    stock: 15,
    featured: true
  }
];
