
import React from 'react';
import { useStore } from '../store/useStore';
import { ProductCard } from '../components/ProductCard';
import { Link, useNavigate } from 'react-router-dom';
import { Icons } from '../constants';

export const Favorites: React.FC = () => {
  const { favorites, products } = useStore();
  const navigate = useNavigate();

  const favoriteProducts = products.filter(p => favorites.includes(p.id));

  return (
    <div className="px-5 pt-6 pb-20 animate-in fade-in duration-500">
        <div className="flex items-center gap-4 mb-6">
            <button onClick={() => navigate(-1)} className="text-dark">
                <Icons.ChevronRight className="rotate-180" />
            </button>
            <h1 className="text-2xl font-outfit font-bold text-dark">Mis Favoritos</h1>
        </div>

        {favoriteProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center pt-20 text-center px-10">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-3xl mb-4">❤️</div>
                <h2 className="text-lg font-bold text-dark mb-1">Aún no tienes favoritos</h2>
                <p className="text-gray-400 text-xs mb-6">Agrega tus productos preferidos para encontrarlos más rápido.</p>
                <Link to="/" className="bg-purple text-white font-bold px-8 py-3 rounded-2xl shadow-lg text-sm">Explorar Menú</Link>
            </div>
        ) : (
            <div className="grid grid-cols-2 gap-4">
                {favoriteProducts.map(product => (
                    <div key={product.id} className="relative">
                        <ProductCard product={product} />
                        {!product.available && (
                            <div className="absolute top-0 left-0 right-0 bottom-0 bg-white/20 pointer-events-none rounded-2xl"></div>
                        )}
                    </div>
                ))}
            </div>
        )}
    </div>
  );
};
