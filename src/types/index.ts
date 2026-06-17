export type Shape = 'round' | 'heart' | 'oval' | 'floral' | 'geometric' | 'custom';
export type Size = 'small' | 'medium' | 'large';
export type Color = 'gold' | 'silver' | 'rose-gold' | 'black' | 'custom';
export type Material = 'gold' | 'silver' | 'platinum' | 'stainless-steel' | 'pearl' | 'diamond';

export interface Earring {
  id: string;
  name: string;
  price: number;
  images: string[];
  description: string;
  material: Material;
  color: Color;
  shape: Shape;
  size: Size;
  rating: number;
  reviews: Review[];
  stock: number;
  featured: boolean;
  category: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Customization {
  shape: Shape;
  size: Size;
  color: Color;
  material: Material;
  customColor?: string;
  priceAdjustment: number;
}

export interface CartItem {
  id: string;
  earring: Earring;
  quantity: number;
  customization?: Customization;
}

export interface WishlistItem {
  id: string;
  earring: Earring;
  addedAt: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface PaymentMethod {
  type: 'upi' | 'card' | 'cod';
  details?: {
    upiId?: string;
    cardNumber?: string;
    cardName?: string;
    cardExpiry?: string;
    cardCvv?: string;
  };
}

export interface Order {
  id: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: string;
}

export interface FilterOptions {
  priceRange: [number, number];
  colors: Color[];
  materials: Material[];
  sizes: Size[];
  shapes: Shape[];
  search: string;
}

export type SortOption = 'price-low' | 'price-high' | 'newest' | 'rating';
