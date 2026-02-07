
export enum Category {
  HAMBURGUESAS = 'Hamburguesas',
  PIZZAS = 'Pizzas',
  BEBIDAS = 'Bebidas',
  HELADOS = 'Helados',
  LOMITO = 'Lomito Árabe',
  GRIEGO = 'Sandwich Griego',
  SUSHI = 'Sushi',
  ACAI = 'Açaí',
  REMEDIOS = 'Remedios',
  PORCIONES = 'Porciones'
}

export enum OrderStatus {
  RECEIVED = 'Recibido',
  PREPARING = 'Preparando',
  READY = 'Listo / Retirado',
  ON_THE_WAY = 'En camino',
  DELIVERED = 'Entregado'
}

export enum OrderType {
  DELIVERY = 'Delivery',
  PICKUP = 'Retiro en el local',
  DINE_IN = 'Consumo en el local'
}

export interface Store {
  id: string;
  name: string;
  image: string;
  categories: Category[];
  rating: number;
  eta: string;
  deliveryFee: number;
  isOpen: boolean;
  address: string;
  phone: string;
}

export interface Variant {
  name: string;
  ml?: string;
  price: number;
}

export interface Extra {
  id: string;
  name: string;
  price: number;
}

export interface Product {
  id: string;
  storeId: string;
  name: string;
  description: string;
  category: Category;
  image: string;
  variants: Variant[];
  extras?: Extra[];
  supportsExtras: boolean;
  available: boolean;
  tags?: string[];
}

export interface CartItem {
  id: string;
  productId: string;
  variantIndex: number;
  extrasIds: string[];
  note: string;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  whatsapp: string;
  items: CartItem[];
  storeId: string;
  type: OrderType;
  status: OrderStatus;
  total: number;
  subtotal: number;
  deliveryFee: number;
  address?: string;
  reference?: string;
  paymentMethod: string;
  timestamp: number;
  note?: string;
}
