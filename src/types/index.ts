export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'shoes' | 'briefcase' | 'keychain' | 'belt' | 'watch' | 'wallet';
  description: string;
  benefits: string[];
  ingredients: string;
  soldCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  shipping: ShippingInfo;
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  paymentMethod: string;
}