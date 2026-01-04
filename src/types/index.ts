export type Season = 'spring' | 'summer' | 'fall' | 'winter';

export type ProductCategory = 
  | 'tshirts' 
  | 'shirts' 
  | 'pants' 
  | 'jeans' 
  | 'shorts' 
  | 'dresses' 
  | 'jackets' 
  | 'sweaters'
  | 'hoodies'
  | 'activewear'
  | 'swimwear'
  | 'accessories';

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type Color = {
  name: string;
  hex: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  seasons: Season[];
  category: ProductCategory;
  sizes: Size[];
  colors: Color[];
  images: string[];
  featured?: boolean;
  new?: boolean;
  rating?: number;
  reviewCount?: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
};

export type OrderStatus = 
  | 'pending' 
  | 'processing' 
  | 'shipped' 
  | 'delivered' 
  | 'cancelled';

export type Order = {
  id: string;
  userId: string;
  items: {
    productId: string;
    quantity: number;
    price: number;
  }[];
  status: OrderStatus;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentMethod: string;
  total: number;
  createdAt: string;
  updatedAt: string;
};