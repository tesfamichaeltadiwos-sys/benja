export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'Books' | 'Electronics' | 'Stationery' | 'Accessories';
  image: string;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Advanced Calculus Textbook',
    description: 'Comprehensive guide to calculus with solved examples and practice problems.',
    price: 45.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    name: 'Wireless Noise Cancelling Headphones',
    description: 'Perfect for focused study sessions in noisy dorms or libraries.',
    price: 129.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    reviews: 89,
  },
  {
    id: 3,
    name: 'Ergonomic Laptop Stand',
    description: 'Improve your posture and productivity with this adjustable aluminum stand.',
    price: 34.50,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1527443297553-f7766717bb7d?auto=format&fit=crop&q=80&w=800',
    rating: 4.2,
    reviews: 56,
  },
  {
    id: 4,
    name: 'Professional Art Set',
    description: 'Complete set of pencils, paints, and brushes for architecture and design students.',
    price: 59.99,
    category: 'Stationery',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    reviews: 210,
  },
  {
    id: 5,
    name: 'Mechanical Keyboard (RGB)',
    description: 'Fast, tactile response for coding and gaming during breaks.',
    price: 89.00,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c3766a4?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    reviews: 145,
  },
  {
    id: 6,
    name: 'Smart Notebook',
    description: 'Digitalize your handwritten notes instantly with our cloud-synced notebook.',
    price: 24.99,
    category: 'Stationery',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be2367773d?auto=format&fit=crop&q=80&w=800',
    rating: 4.4,
    reviews: 78,
  },
  {
    id: 7,
    name: 'Python Programming Masterclass',
    description: 'Learn Python from scratch with this best-selling guide for computer science students.',
    price: 39.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviews: 312,
  },
  {
    id: 8,
    name: 'USB-C Multi-port Hub',
    description: 'Expand your laptop connectivity with HDMI, USB 3.0, and SD card slots.',
    price: 42.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1616353161831-36975378706e?auto=format&fit=crop&q=80&w=800',
    rating: 4.1,
    reviews: 94,
  },
];
