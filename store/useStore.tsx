
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, Order, Store, OrderStatus } from '../types';
import { PRODUCTS, STORES } from '../constants';

interface AppContextType {
  stores: Store[];
  products: Product[];
  cart: CartItem[];
  orders: Order[]; // Unificado con localOrders
  activeQuickAdd: Product | null;
  setActiveQuickAdd: (product: Product | null) => void;
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  placeOrder: (order: Omit<Order, 'id' | 'timestamp' | 'status'>) => Order;
  lookupOrder: (orderId: string) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  reorderPurchase: (orderId: string) => { success: boolean; missing: string[] };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [stores] = useState<Store[]>(STORES);
  const [products] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeQuickAdd, setActiveQuickAdd] = useState<Product | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  // Persistencia local
  useEffect(() => {
    try {
      const saved = localStorage.getItem('stoptop_orders_v1');
      if (saved) setOrders(JSON.parse(saved));
    } catch (e) {
      console.error("Error loading orders from localStorage", e);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('stoptop_orders_v1', JSON.stringify(orders));
  }, [orders]);

  const addToCart = (item: Omit<CartItem, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 11);
    setCart(prev => [...prev, { ...item, id }]);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const placeOrder = (orderData: Omit<Order, 'id' | 'timestamp' | 'status'>): Order => {
    const newOrder: Order = {
      ...orderData,
      id: `ST-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      timestamp: Date.now(),
      status: OrderStatus.RECEIVED
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const lookupOrder = (orderId: string): Order | null => {
    if (!orderId) return null;
    return orders.find(o => o.id.toUpperCase() === orderId.toUpperCase()) || null;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const reorderPurchase = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return { success: false, missing: [] };

    const missingItems: string[] = [];
    order.items.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      if (product && product.available) {
        addToCart({
          productId: item.productId,
          variantIndex: item.variantIndex,
          extrasIds: item.extrasIds,
          note: item.note,
          quantity: item.quantity
        });
      } else {
        missingItems.push(product?.name || "Producto desconocido");
      }
    });

    return { success: true, missing: missingItems };
  };

  return (
    <AppContext.Provider value={{
      stores, products, cart, orders, activeQuickAdd, setActiveQuickAdd, 
      addToCart, removeFromCart, updateQuantity, clearCart, 
      placeOrder, lookupOrder, updateOrderStatus, reorderPurchase
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useStore must be used within an AppProvider');
  return context;
};
