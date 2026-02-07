
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useStore } from '../store/useStore';
import { Icons } from '../constants';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { setActiveQuickAdd } = useStore();
  const minPrice = Math.min(...product.variants.map(v => v.price));

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.available) {
      setActiveQuickAdd(product);
    }
  };

  return (
    <Link 
      to={`/product/${product.id}`}
      className="flex-shrink-0 w-48 snap-start active:scale-[0.98] transition-transform touch-action-pan-y"
      style={{ touchAction: 'pan-y' }}
    >
      <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden mb-2 shadow-sm border border-gray-100 bg-white">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-4 pointer-events-none">
          <div className="flex gap-1 mb-1.5">
            {product.tags?.slice(0, 1).map(tag => (
              <span key={tag} className="text-[8px] font-black bg-primary text-dark px-2 py-0.5 rounded-md uppercase tracking-widest">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-white font-bold text-sm leading-snug mb-1 line-clamp-2">{product.name}</h3>
          
          <div className="flex items-center justify-between mt-1 pointer-events-auto">
            <div className="bg-purple/85 backdrop-blur-md px-3 h-8 rounded-full border border-white/10 shadow-lg flex items-center justify-center min-w-[85px]">
                <p className="text-primary font-bold text-xs leading-none m-0 p-0">
                  Gs. {minPrice.toLocaleString()}
                </p>
            </div>
            {product.available && (
                <button 
                    onClick={handleQuickAdd}
                    className="w-8 h-8 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center text-white border border-white/10"
                    aria-label="Añadir rápido"
                >
                    <Icons.Plus />
                </button>
            )}
          </div>
        </div>

        {!product.available && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center pointer-events-none">
            <span className="bg-white text-dark text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em]">Agotado</span>
          </div>
        )}
      </div>
    </Link>
  );
};
