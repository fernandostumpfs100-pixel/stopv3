
import React, { useRef } from 'react';
import { ProductCard } from './ProductCard';
import { Product, Category } from '../types';
import { Icons } from '../constants';

interface CategoryCarouselProps {
  title: Category | string;
  products: Product[];
}

export const CategoryCarousel: React.FC<CategoryCarouselProps> = ({ title, products }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (products.length === 0) return null;

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 200; // Roughly the width of one card
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-4">
      <div className="px-5 flex items-center justify-between mb-4">
        <h2 className="text-2xl font-outfit font-bold text-dark tracking-tight">{title}</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => scroll('left')}
            className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center bg-white/50 backdrop-blur-md text-dark active:scale-90 transition-all shadow-sm"
            aria-label="Anterior"
          >
            <div className="rotate-180">
              <Icons.ChevronRight />
            </div>
          </button>
          <button 
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center bg-white/50 backdrop-blur-md text-dark active:scale-90 transition-all shadow-sm"
            aria-label="Siguiente"
          >
            <Icons.ChevronRight />
          </button>
        </div>
      </div>
      <div 
        ref={scrollRef}
        /* 
           CRITICAL: touch-pan-x allows the browser to handle vertical pan-y gestures naturally 
           without this component intercepting and blocking them.
        */
        className="flex gap-4 overflow-x-auto snap-x scrollbar-hide px-5 pb-6 touch-pan-x" 
      >
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
        {/* Extra spacing at the end for scroll feel */}
        <div className="flex-shrink-0 w-8"></div>
      </div>
    </section>
  );
};