
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { ProductCard } from '../components/ProductCard';

export const Search: React.FC = () => {
  const { products } = useStore();
  const [query, setQuery] = useState('');

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || 
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="px-5 pt-6">
        <div className="relative mb-8">
            <input 
                autoFocus
                type="text" 
                placeholder="Busca por hamburguesa, açaí..."
                className="w-full bg-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple/20"
                value={query}
                onChange={e => setQuery(e.target.value)}
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
        </div>

        {query.length > 0 ? (
            <div>
                <h2 className="font-bold text-dark mb-4">Resultados ({filtered.length})</h2>
                {filtered.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4">
                        {filtered.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                ) : (
                    <div className="py-20 text-center opacity-40">
                        <p>No encontramos lo que buscas.</p>
                    </div>
                )}
            </div>
        ) : (
            <div>
                <h2 className="font-bold text-dark mb-4">Categorías populares</h2>
                <div className="flex flex-wrap gap-2">
                    {['Açaí', 'Bacon', 'Fritas', 'Bebidas', 'Nutella', 'Rocklets'].map(tag => (
                        <button 
                            key={tag}
                            onClick={() => setQuery(tag)}
                            className="bg-white border border-gray-100 px-4 py-2 rounded-full text-xs font-bold text-gray-500 shadow-sm"
                        >
                            #{tag}
                        </button>
                    ))}
                </div>
            </div>
        )}
    </div>
  );
};
