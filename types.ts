export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Necklace' | 'Ring' | 'Earrings' | 'Bracelet';
  material: 'Gold' | 'Silver' | 'Rose Gold';
  image: string;
  description: string;
  bestseller?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type ViewState = 'HOME' | 'SHOP' | 'PRODUCT_DETAIL';
