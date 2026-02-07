
import React from 'react';
import { useStore } from '../store/useStore';
import { OrderStatus } from '../types';
import { useNavigate } from 'react-router-dom';

export const Orders: React.FC = () => {
  const { orders, reorderPurchase } = useStore();
  const navigate = useNavigate();

  if (orders.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center pt-20 px-10 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-3xl mb-4">📋</div>
          <h2 className="text-lg font-bold text-dark mb-1">No tienes pedidos aún</h2>
          <p className="text-gray-400 text-xs">Cuando realices una compra, aparecerá aquí.</p>
        </div>
      );
  }

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
        case OrderStatus.RECEIVED: return 'bg-blue-100 text-blue-600';
        case OrderStatus.PREPARING: return 'bg-yellow-100 text-yellow-700';
        case OrderStatus.READY: return 'bg-purple/10 text-purple';
        case OrderStatus.ON_THE_WAY: return 'bg-primary/20 text-olive';
        case OrderStatus.DELIVERED: return 'bg-green-100 text-green-700';
        default: return 'bg-gray-100 text-gray-600';
    }
  };

  const handleReorder = (orderId: string) => {
    const result = reorderPurchase(orderId);
    if (result.success) {
        if (result.missing.length > 0) {
            alert(`Se agregaron los productos al carrito, excepto: ${result.missing.join(', ')} (no disponibles actualmente).`);
        } else {
            alert('¡Productos agregados al carrito!');
        }
        navigate('/cart');
    }
  };

  return (
    <div className="px-5 pt-6">
        <h1 className="text-2xl font-outfit font-bold text-dark mb-6">Mis Pedidos</h1>
        <div className="space-y-6 pb-10">
            {orders.map(order => (
                <div key={order.id} className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{new Date(order.timestamp).toLocaleDateString()}</span>
                            <h3 className="font-bold text-dark">Pedido #{order.id}</h3>
                        </div>
                        <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase ${getStatusColor(order.status)}`}>
                            {order.status}
                        </span>
                    </div>

                    <div className="mb-4">
                        <div className="h-1 bg-gray-100 rounded-full flex gap-1">
                            <div className={`h-full rounded-full transition-all duration-1000 ${order.status === OrderStatus.DELIVERED ? 'w-full bg-green-500' : 'w-1/3 bg-purple'}`}></div>
                        </div>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-400">{order.items.length} productos • {order.type}</span>
                        <span className="font-bold text-dark">Gs. {order.total.toLocaleString()}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-4">
                        <button className="border border-gray-100 py-3 rounded-xl text-[10px] font-bold text-dark active:bg-gray-50 uppercase tracking-wider">
                            Ver Detalles
                        </button>
                        <button 
                            onClick={() => handleReorder(order.id)}
                            className="bg-purple text-white py-3 rounded-xl text-[10px] font-bold active:scale-95 transition-transform uppercase tracking-wider"
                        >
                            Repetir Pedido
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};
