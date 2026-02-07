
import React from 'react';
import { useStore } from '../store/useStore';
import { OrderStatus } from '../types';

export const Admin: React.FC = () => {
  const { orders, updateOrderStatus, products } = useStore();

  return (
    <div className="px-5 pt-6 pb-20">
        <h1 className="text-2xl font-outfit font-bold text-dark mb-6">Panel Admin</h1>

        <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="bg-purple text-white p-5 rounded-3xl">
                <span className="text-[10px] font-bold uppercase opacity-60">Ventas Hoy</span>
                <p className="text-2xl font-bold">Gs. 845k</p>
            </div>
            <div className="bg-primary text-dark p-5 rounded-3xl">
                <span className="text-[10px] font-bold uppercase opacity-60">Pedidos</span>
                <p className="text-2xl font-bold">{orders.length}</p>
            </div>
        </div>

        <section className="mb-10">
            <h2 className="font-bold text-lg mb-4">Pedidos Recientes</h2>
            <div className="space-y-4">
                {orders.length === 0 ? <p className="text-gray-400 text-sm">Sin pedidos.</p> : orders.map(order => (
                    <div key={order.id} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                        <div className="flex justify-between mb-2">
                            <span className="font-bold text-sm">#{order.id}</span>
                            <span className="text-[10px] font-bold text-purple uppercase">{order.type}</span>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">{order.customerName} • {order.items.length} productos</p>
                        
                        <div className="mb-4 bg-gray-50 rounded-xl p-3 space-y-2">
                            {order.items.map((item, idx) => {
                                const p = products.find(prod => prod.id === item.productId);
                                return (
                                    <div key={idx} className="text-[11px] border-b border-gray-100 last:border-0 pb-1">
                                        <p className="font-bold">{item.quantity}x {p?.name}</p>
                                        {item.note?.trim() && <p className="text-red-500 font-medium italic">Nota: {item.note}</p>}
                                    </div>
                                );
                            })}
                            {order.note && (
                                <div className="mt-2 pt-2 border-t border-gray-200">
                                    <p className="text-[10px] font-black uppercase text-gray-400">Nota Global:</p>
                                    <p className="text-[11px] font-bold text-dark">{order.note}</p>
                                </div>
                            )}
                        </div>

                        <div className="flex justify-between items-center mb-4">
                            <span className="font-bold text-sm">Gs. {order.total.toLocaleString()}</span>
                        </div>

                        <select 
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl p-2 text-xs font-bold focus:outline-none"
                        >
                            {Object.values(OrderStatus).map(status => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>
                    </div>
                ))}
            </div>
        </section>

        <section>
            <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-lg">Menú</h2>
                <button className="bg-dark text-white text-[10px] font-bold px-3 py-1.5 rounded-lg">+ Nuevo</button>
            </div>
            <div className="space-y-2">
                {products.map(p => (
                    <div key={p.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <img src={p.image} className="w-10 h-10 rounded-lg object-cover" />
                            <div>
                                <p className="text-xs font-bold text-dark">{p.name}</p>
                                <p className="text-[9px] text-gray-400 uppercase">{p.category}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className={`w-3 h-3 rounded-full ${p.available ? 'bg-green-500' : 'bg-red-500'}`}></span>
                            <button className="text-gray-300">⚙️</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    </div>
  );
};
