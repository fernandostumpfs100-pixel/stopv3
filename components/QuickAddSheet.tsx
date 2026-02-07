
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { useStore } from '../store/useStore';
import { Icons, EXTRAS } from '../constants';

interface QuickAddSheetProps {
  product: Product;
  onClose: () => void;
}

export const QuickAddSheet: React.FC<QuickAddSheetProps> = ({ product, onClose }) => {
  const { addToCart } = useStore();
  const navigate = useNavigate();
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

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

  const handleConfirm = () => {
    addToCart({
      productId: product.id,
      variantIndex: selectedVariant,
      extrasIds: product.supportsExtras ? selectedExtras : [],
      note: '',
      quantity
    });
    onClose();
  };

  const handleDirectCheckout = () => {
    addToCart({
      productId: product.id,
      variantIndex: selectedVariant,
      extrasIds: product.supportsExtras ? selectedExtras : [],
      note: '',
      quantity
    });
    onClose();
    navigate('/checkout');
  };

  return (
    <>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-[2px]"
      />
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white rounded-t-[32px] z-[70] overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
      >
        <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto my-3" />
        
        <div className="px-6 pb-6 overflow-y-auto scrollbar-hide">
            <div className="flex gap-4 mb-6">
                <img src={product.image} className="w-20 h-20 rounded-2xl object-cover" alt={product.name} />
                <div className="flex-1 pt-1">
                    <h3 className="text-xl font-outfit font-bold text-dark">{product.name}</h3>
                    <p className="text-xs text-gray-500 line-clamp-2 mt-1">{product.description}</p>
                </div>
            </div>

            <div className="space-y-6">
                <div>
                    <h4 className="text-sm font-bold text-dark mb-3 uppercase tracking-wider flex justify-between">
                        <span>{product.category === 'Hamburguesas' ? 'Opción' : 'Tamaño'}</span>
                        <span className="text-[10px] text-purple">Obligatorio</span>
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                        {product.variants.map((v, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedVariant(idx)}
                                className={`p-3 rounded-2xl border-2 transition-all flex flex-col text-left ${selectedVariant === idx ? 'border-purple bg-purple/5' : 'border-gray-100'}`}
                            >
                                <span className="text-[10px] font-bold text-gray-400 uppercase">{v.name} {v.ml && `(${v.ml})`}</span>
                                <span className="text-sm font-bold text-dark">Gs. {v.price.toLocaleString()}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {product.supportsExtras && (
                  <div>
                      <h4 className="text-sm font-bold text-dark mb-3 uppercase tracking-wider">Extras</h4>
                      <div className="space-y-2">
                          {EXTRAS.slice(0, 4).map(extra => (
                              <label 
                                  key={extra.id} 
                                  className={`flex items-center justify-between p-4 rounded-2xl border transition-all active:scale-[0.98] ${selectedExtras.includes(extra.id) ? 'border-purple bg-purple/5' : 'border-gray-50'}`}
                              >
                                  <div className="flex items-center gap-3">
                                      <input 
                                          type="checkbox" 
                                          className="w-5 h-5 accent-purple rounded-lg"
                                          checked={selectedExtras.includes(extra.id)}
                                          onChange={() => handleToggleExtra(extra.id)}
                                      />
                                      <span className="text-sm font-medium">{extra.name}</span>
                                  </div>
                                  <span className="text-xs font-bold text-purple">+Gs. {extra.price.toLocaleString()}</span>
                              </label>
                          ))}
                      </div>
                  </div>
                )}
            </div>
        </div>

        <div className="p-6 bg-white border-t border-gray-100 flex flex-col gap-3" style={{ paddingBottom: 'calc(1.5rem + var(--safe-area-inset-bottom, 0px))' }}>
            <div className="flex items-center gap-4">
                <div className="flex items-center bg-gray-100 rounded-2xl p-1">
                    <button 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))} 
                      className="w-10 h-10 flex items-center justify-center"
                      aria-label="Disminuir cantidad"
                    >
                      <Icons.Minus />
                    </button>
                    <span className="w-8 text-center font-bold">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(q => q + 1)} 
                      className="w-10 h-10 flex items-center justify-center"
                      aria-label="Aumentar cantidad"
                    >
                      <Icons.Plus />
                    </button>
                </div>
                <button 
                    onClick={handleConfirm}
                    className="flex-1 bg-gray-100 text-dark font-bold h-12 rounded-2xl flex items-center justify-center active:scale-95 transition-transform"
                >
                    Añadir al carrito
                </button>
            </div>
            <button 
                onClick={handleDirectCheckout}
                className="w-full bg-purple text-white font-bold h-14 rounded-2xl flex items-center justify-between px-6 shadow-lg active:scale-95 transition-transform"
            >
                <span className="uppercase text-[10px] tracking-widest font-black">Confirmar Pedido</span>
                <span className="font-outfit text-lg">Gs. {totalPrice.toLocaleString()}</span>
            </button>
        </div>
      </motion.div>
    </>
  );
};
