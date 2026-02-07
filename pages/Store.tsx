
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Icons } from '../constants';
import { ProductCard } from '../components/ProductCard';

export const StoreDetail: React.FC = () => {
  const { id } = useParams();
  const { stores, products } = useStore();
  
  const store = stores.find(s => s.id === id);
  if (!store) return <div className="p-10 text-center">Tienda no encontrada</div>;

  const storeProducts = products.filter(p => p.storeId === id);

  return (
    <div className="pb-20">
      <div className="relative h-56" style={{ touchAction: 'pan-y' }}>
        <img src={store.image} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/30 pointer-events-none"></div>
        <Link to="/" className="absolute top-4 left-4 w-10 h-10 glass rounded-full flex items-center justify-center shadow-lg z-10">
          <div className="rotate-180"><Icons.ChevronRight /></div>
        </Link>
      </div>

      <div className="px-6 -mt-12 relative z-10" style={{ touchAction: 'pan-y' }}>
        <div className="bg-white rounded-[32px] p-6 shadow-xl border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-2xl font-outfit font-bold text-dark">{store.name}</h1>
            <div className="flex items-center gap-1 bg-primary px-2 py-1 rounded-lg text-xs font-black">★ {store.rating}</div>
          </div>
          <div className="flex gap-4 text-[10px] font-black uppercase text-gray-400">
            <span className="flex items-center gap-1"><Icons.Clock /> {store.eta}</span>
            <span>Envío Gs. {store.deliveryFee.toLocaleString()}</span>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-50 flex gap-2">
            <a href={`https://wa.me/${store.phone}`} className="flex-1 bg-green-500 text-white py-3 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold active:scale-95 transition-transform">
              <Icons.Whatsapp /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 px-6">
        <h2 className="text-xl font-outfit font-bold text-dark mb-6">Menú</h2>
        <div className="grid grid-cols-2 gap-4">
          {storeProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};
