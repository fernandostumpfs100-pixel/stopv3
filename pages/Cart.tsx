
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Icons, EXTRAS } from '../constants';

export const Cart: React.FC = () => {
  const { cart, products, updateQuantity, removeFromCart } = useStore();
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => {
    const product = products.find(p => p.id === item.productId);
    const variantPrice = product?.variants[item.variantIndex].price || 0;
    const extrasPrice = item.extrasIds.reduce((sum, eid) => {
      const ex = EXTRAS.find(e => e.id === eid);
      return sum + (ex?.price || 0);
    }, 0);
    return acc + (variantPrice + extrasPrice) * item.quantity;
  }, 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center pt-20 px-10 text-center">
        <div className="w-24 h-24 bg-beige/30 rounded-full flex items-center justify-center text-4xl mb-6">🛒</div>
        <h2 className="text-xl font-bold text-dark mb-2">Tu carrito está vacío</h2>
        <p className="text-gray-400 text-sm mb-8">¡Explora nuestro menú y agrega algo delicioso!</p>
        <Link to="/" className="bg-purple text-white font-bold px-10 py-3 rounded-2xl shadow-lg">Ver menú</Link>
      </div>
    );
  }

  return (
    <div className="px-5 pt-6 pb-40">
        <h1 className="text-2xl font-outfit font-bold text-dark mb-6">Tu Carrito</h1>
        
        <div className="space-y-4 mb-10">
            {cart.map(item => {
                const product = products.find(p => p.id === item.productId);
                if (!product) return null;
                const variant = product.variants[item.variantIndex];
                const extrasPrice = item.extrasIds.reduce((sum, eid) => sum + (EXTRAS.find(e => e.id === eid)?.price || 0), 0);
                const itemTotal = (variant.price + extrasPrice) * item.quantity;

                return (
                    <div key={item.id} className="bg-white border border-gray-100 rounded-2xl p-4 flex gap-4 shadow-sm">
                        <img src={product.image} className="w-20 h-20 rounded-xl object-cover" alt={product.name} />
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                                <h3 className="font-bold text-dark text-sm truncate">{product.name}</h3>
                                <button 
                                  onClick={() => removeFromCart(item.id)} 
                                  className="text-gray-300 active:text-red-500 transition-colors"
                                  aria-label="Eliminar producto"
                                >
                                    <Icons.Trash />
                                </button>
                            </div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">{variant.name}</p>
                            {item.note?.trim() && (
                                <p className="text-[10px] text-gray-500 italic mt-1 line-clamp-1 border-l-2 border-gray-100 pl-2">
                                    "{item.note.trim()}"
                                </p>
                            )}
                            {item.extrasIds.length > 0 && (
                                <p className="text-[10px] text-purple font-medium mt-1 line-clamp-1">
                                    + {item.extrasIds.map(eid => EXTRAS.find(e => e.id === eid)?.name).join(', ')}
                                </p>
                            )}
                            <div className="flex items-center justify-between mt-3">
                                <span className="font-bold text-dark text-sm">Gs. {itemTotal.toLocaleString()}</span>
                                <div className="flex items-center bg-gray-50 rounded-lg p-1">
                                    <button 
                                      onClick={() => updateQuantity(item.id, -1)} 
                                      className="w-8 h-8 flex items-center justify-center"
                                      aria-label="Disminuir cantidad"
                                    >
                                        <Icons.Minus />
                                    </button>
                                    <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                                    <button 
                                      onClick={() => updateQuantity(item.id, 1)} 
                                      className="w-8 h-8 flex items-center justify-center"
                                      aria-label="Aumentar cantidad"
                                    >
                                        <Icons.Plus />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>

        {/* Summary */}
        <div className="bg-gray-50 rounded-2xl p-5 space-y-3">
            <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span>
                <span>Gs. {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
                <span>Envío</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">Calculado en checkout</span>
            </div>
            <div className="pt-3 border-t border-gray-200 flex justify-between font-bold text-dark text-lg">
                <span>Total</span>
                <span className="text-purple">Gs. {subtotal.toLocaleString()}</span>
            </div>
        </div>

        <div className="fixed bottom-20 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-sm p-4 z-50 border-t border-gray-100">
            <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-primary text-dark font-black h-14 rounded-2xl flex items-center justify-center shadow-xl active:scale-95 transition-transform uppercase tracking-widest"
            >
                Continuar al Checkout
            </button>
        </div>
    </div>
  );
};
