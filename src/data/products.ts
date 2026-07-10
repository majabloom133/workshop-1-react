// src/data/products.ts

// Skapa ett interface för produktens struktur enligt PowerPoint-standard
export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  image: string;
  availability: string;
  badge?: string;
  badgeType?: 'discount' | 'limited' | 'sold-out' | 'popular' | 'hot-deal' | 'new';
}

// Array med produkterna från index.html
export const productsData: Product[] = [
  {
    id: 1,
    title: "Technical Shell Jacket",
    category: "Outerwear",
    price: 890,
    oldPrice: 1450,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800",
    availability: "In Stock • Ships in 2 days",
    badge: "Discount",
    badgeType: "discount"
  },
  {
    id: 2,
    title: "Speedster Running Shoes",
    category: "Footwear",
    price: 1200,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    availability: "Only 4 items left",
    badge: "Limited",
    badgeType: "limited"
  },
  {
    id: 3,
    title: "Minimalist Quartz Watch",
    category: "Accessories",
    price: 1850,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    availability: "Back in stock next week",
    badge: "Sold Out",
    badgeType: "sold-out"
  },
  {
    id: 4,
    title: "Classic Canvas Sneakers",
    category: "Footwear",
    price: 550,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800",
    availability: "In Stock • ships in 1 day",
    badge: "Popular",
    badgeType: "popular"
  },
  {
    id: 5,
    title: "Premium Wireless Headphones",
    category: "Accessories",
    price: 1690,
    oldPrice: 2200,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
    availability: "In Stock • Ships in 2 days",
    badge: "Hot Deal",
    badgeType: "hot-deal"
  },
  {
    id: 6,
    title: "Tech Daypack",
    category: "Accessories",
    price: 1100,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800",
    availability: "In Stock • Ships in 1 day",
    badge: "New Arrival",
    badgeType: "new"
  }
];