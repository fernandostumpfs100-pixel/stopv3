
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Icons, EXTRAS } from '../constants';

export const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useStore();
  
  const product = products.find(p => p.id === id);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  if (!product) return <div className="p-10 text-center">Producto no encontrado</div>;

  const currentVariant = product.variants[selectedVariant];
  const extrasTotal = selectedExtras.reduce((acc, eid) => {
    const ex = EXTRAS.find(e => e.id === eid);
    return acc + (ex?.price || 0);
  }, 0);
  const unitPrice = currentVariant.price + extrasTotal;
  const totalPrice = unitPrice * quantity;

  const handleToggleExtra = (eid: string) => {
    setSelectedExtras(prev => 
      prev.includes(eid) ? prev.filter(id => id !== eid) : [...prev, eid]
    );
  };

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      variantIndex: selectedVariant,
      extrasIds: product.supportsExtras ? selectedExtras : [],
      note,
      quantity
    });
    navigate(-1);
  };

  const handleDirectCheckout = () => {
    addToCart({
      productId: product.id,
      variantIndex: selectedVariant,
      extrasIds: product.supportsExtras ? selectedExtras : [],
      note,
      quantity
    });
    navigate('/checkout');
  };

  return (
    <div className="animate-in slide-in-from-bottom-10 duration-500">
      <div className="relative h-64 bg-gray-200">
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 z-10 w-10 h-10 bg-white/50 backdrop-blur rounded-full flex items-center justify-center text-dark"
          aria-label="Volver atrás"
        >
          <div className="rotate-180">
            <Icons.ChevronRight />
          </div>
        </button>
        <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
      </div>

      <div className="px-5 pt-6 pb-44">
        <div className="flex justify-between items-start mb-2">
            <h1 className="text-2xl font-outfit font-bold text-dark">{product.name}</h1>
            <span className="bg-primary/20 text-olive text-xs font-bold px-2 py-1 rounded">
                {product.category}
            </span>
        </div>
        <p className="text-gray-500 text-sm mb-6 leading-relaxed">{product.description}</p>

        {/* Variants Selection */}
        <div className="mb-8">
            <h3 className="font-bold text-dark mb-3 flex items-center justify-between">
                <span>{product.category === 'Hamburguesas' ? 'Selecciona opción' : 'Selecciona el tamaño'}</span>
                <span className="text-[10px] uppercase text-gray-400 font-black tracking-widest">Requerido</span>
            </h3>
            <div className="grid grid-cols-2 gap-3">
                {product.variants.map((v, idx) => (
                    <button
                        key={idx}
                        onClick={() => setSelectedVariant(idx)}
                        className={`p-3 rounded-2xl border-2 transition-all flex flex-col text-left ${selectedVariant === idx ? 'border-purple bg-purple/5' : 'border-gray-100'}`}
                    >
                        <span className={`text-[10px] font-bold uppercase ${selectedVariant === idx ? 'text-purple' : 'text-gray-400'}`}>{v.name} {v.ml && `(${v.ml})`}</span>
                        <span className="text-sm font-bold text-dark mt-0.5">Gs. {v.price.toLocaleString()}</span>
                    </button>
                ))}
            </div>
        </div>

        {/* Extras Selection - ONLY FOR SUPPORTED PRODUCTS (ACAI) */}
        {product.supportsExtras && (
          <div className="mb-8">
              <h3 className="font-bold text-dark mb-3 flex items-center justify-between">
                  <span>Agregados (Extras)</span>
                  <span className="text-[10px] uppercase text-gray-400 font-black tracking-widest">Opcional</span>
              </h3>
              <div className="space-y-2">
                  {EXTRAS.map(extra => (
                      <label 
                          key={extra.id} 
                          className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${selectedExtras.includes(extra.id) ? 'border-purple bg-purple/5' : 'border-gray-100'}`}
                      >
                          <div className="flex items-center gap-3">
                              <input 
                                  type="checkbox" 
                                  className="w-5 h-5 accent-purple rounded-lg"
                                  checked={selectedExtras.includes(extra.id)}
                                  onChange={() => handleToggleExtra(extra.id)}
                              />
                              <span className="text-sm font-medium text-dark">{extra.name}</span>
                          </div>
                          <span className="text-xs font-bold text-purple">+ Gs. {extra.price.toLocaleString()}</span>
                      </label>
                  ))}
              </div>
          </div>
        )}

        {/* Notes */}
        <div className="mb-8">
            <h3 className="font-bold text-dark mb-3">Observaciones</h3>
            <textarea 
                placeholder="Ej: Sin cebolla, extra ketchup, poca leche condensada..."
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple/20 transition-all"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
            />
        </div>
      </div>

      {/* Sticky Bottom Actions */}
      <div 
        className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 p-4 flex flex-col gap-3 z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]"
        style={{ paddingBottom: 'calc(1.5rem + var(--safe-area-inset-bottom, 0px))' }}
      >
        <div className="flex items-center gap-4">
            <div className="flex items-center bg-gray-100 rounded-2xl p-1">
                <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-dark"
                    aria-label="Disminuir cantidad"
                >
                    <Icons.Minus />
                </button>
                <span className="w-8 text-center font-bold">{quantity}</span>
                <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-10 h-10 flex items-center justify-center text-dark"
                    aria-label="Aumentar cantidad"
                >
                    <Icons.Plus />
                </button>
            </div>
            <button 
                onClick={handleAddToCart}
                className="flex-1 bg-gray-100 text-dark font-bold h-12 rounded-2xl flex items-center justify-center active:scale-95 transition-transform"
            >
                Agregar al carrito
            </button>
        </div>
        <button 
            onClick={handleDirectCheckout}
            className="w-full bg-purple text-white font-bold h-14 rounded-2xl flex items-center justify-between px-6 shadow-lg active:scale-95 transition-transform"
        >
            <span className="uppercase text-[10px] tracking-widest font-black">Pedir Ahora</span>
            <span className="font-outfit text-lg">Gs. {totalPrice.toLocaleString()}</span>
        </button>
      </div>
    </div>
  );
};
