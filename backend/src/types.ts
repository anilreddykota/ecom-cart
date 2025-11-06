export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url?: string;
  stock: number;
  created_at?: Date;
  updated_at?: Date;
}

export interface CartItem {
  id: number;
  product_id: number;
  quantity: number;
  created_at?: Date;
  updated_at?: Date;
  product?: Product;
}

export interface Order {
  id: number;
  name: string;
  email: string;
  total_amount: number;
  status: 'completed' | 'cancelled';
  created_at?: Date;
  items?: OrderItem[];
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price_at_time: number;
  created_at?: Date;
  product?: Product;
}