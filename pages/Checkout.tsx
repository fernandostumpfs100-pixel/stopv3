
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { OrderType } from '../types';
import { EXTRAS } from '../constants';

export const Checkout: React.FC = () => {
  const { cart, products, placeOrder } = useStore();
  const navigate = useNavigate();

  const [orderType, setOrderType] = useState<OrderType>(OrderType.DELIVERY);
  const [customerName, setCustomerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Efectivo');
  const [globalNote, setGlobalNote] = useState('');

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const subtotal = cart.reduce((acc, item) => {
    const p = products.find(prod => prod.id === item.productId);
    const variantPrice = p?.variants[item.variantIndex].price || 0;
    const extrasPrice = item.extrasIds.reduce((sum, eid) => {
      const ex = EXTRAS.find(e => e.id === eid);
      return sum + (ex?.price || 0);
    }, 0);
    return acc + (variantPrice + extrasPrice) * item.quantity;
  }, 0);

  const deliveryFee = orderType === OrderType.DELIVERY ? 5000 : 0;
  const total = subtotal + deliveryFee;

  const handleFinish = () => {
    if (!customerName.trim() || !whatsapp.trim() || (orderType === OrderType.DELIVERY && !address.trim())) {
      alert('Por favor completa los campos obligatorios.');
      return;
    }

    try {
      const order = placeOrder({
        customerName: customerName.trim(),
        whatsapp: whatsapp.trim(),
        items: cart,
        storeId: products.find(p => p.id === cart[0].productId)?.storeId || '',
        type: orderType,
        total,
        subtotal,
        deliveryFee,
        address: address.trim(),
        paymentMethod,
        note: globalNote.trim()
      });

      // Construir mensaje para WhatsApp
      const orderItemsSummary = cart.map(item => {
        const p = products.find(prod => prod.id === item.productId);
        const variant = p?.variants[item.variantIndex];
        const extrasNames = item.extrasIds.map(eid => EXTRAS.find(e => e.id === eid)?.name).join(', ');
        
        let itemLine = `• ${item.quantity}x ${p?.name} (${variant?.name})`;
        if (item.note?.trim()) {
          itemLine += `\n   📝 *Nota:* ${item.note.trim()}`;
        }
        if (extrasNames) {
          itemLine += `\n   ➕ *Extras:* ${extrasNames}`;
        }
        return itemLine;
      }).join('\n\n');

      const message = `¡Hola Stop Top! 👋 Acabo de realizar un pedido desde la App.\n\n📌 *Código:* ${order.id}\n👤 *Cliente:* ${customerName}\n📞 *WhatsApp:* ${whatsapp}\n\n🛒 *Detalle del Pedido:*\n${orderItemsSummary}\n\n${globalNote.trim() ? `🗒️ *Nota del Pedido:* ${globalNote.trim()}\n\n` : ''}📍 *Modo:* ${orderType}\n${orderType === OrderType.DELIVERY ? `🏠 *Dirección:* ${address}` : ''}\n💳 *Pago:* ${paymentMethod}\n\n💰 *TOTAL:* Gs. ${total.toLocaleString()}\n\n---\n_Enviado desde Stop Top Açaí & Hamburguería App_`;

      const waUrl = `https://api.whatsapp.com/send/?phone=595981136839&text=${encodeURIComponent(message)}`;
      
      // Navegar primero para asegurar que el estado se limpie visualmente
      navigate(`/order-success/${order.id}`);
      
      // Pequeño delay para asegurar que la navegación inició
      setTimeout(() => {
        window.open(waUrl, '_blank');
      }, 100);
    } catch (error) {
      console.error("Error placing order", error);
      alert("Hubo un error al procesar tu pedido. Por favor intenta nuevamente.");
    }
  };

  return (
    <div className="px-6 pt-6 pb-40">
      <h1 className="text-3xl font-outfit font-bold text-dark mb-8">Confirmar Pedido</h1>

      <section className="mb-8 space-y-4">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-widest">Tus Datos</h3>
        <input 
          placeholder="Nombre Completo" 
          className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-purple/20 outline-none"
          value={customerName}
          onChange={e => setCustomerName(e.target.value)}
        />
        <input 
          type="tel"
          placeholder="WhatsApp (ej: 0981...)" 
          className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-purple/20 outline-none"
          value={whatsapp}
          onChange={e => setWhatsapp(e.target.value)}
        />
      </section>

      <section className="mb-8 space-y-4">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-widest">Entrega</h3>
        <div className="flex bg-gray-100 p-1 rounded-2xl">
          {[OrderType.DELIVERY, OrderType.PICKUP].map(type => (
            <button
              key={type}
              onClick={() => setOrderType(type)}
              className={`flex-1 py-3 text-[10px] font-black uppercase rounded-xl transition-all ${orderType === type ? 'bg-purple text-white shadow-lg' : 'text-gray-400'}`}
            >
              {type === OrderType.DELIVERY ? 'Delivery' : 'Retiro'}
            </button>
          ))}
        </div>
        {orderType === OrderType.DELIVERY && (
          <input 
            placeholder="Dirección de entrega" 
            className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-purple/20 outline-none"
            value={address}
            onChange={e => setAddress(e.target.value)}
          />
        )}
      </section>

      <section className="mb-8 space-y-4">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-widest">Nota adicional</h3>
        <textarea 
          placeholder="Instrucciones para el local..." 
          className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-purple/20 outline-none"
          rows={3}
          value={globalNote}
          onChange={e => setGlobalNote(e.target.value)}
        />
      </section>

      <section className="bg-dark rounded-[32px] p-8 text-white">
        <div className="space-y-3 mb-6 opacity-80 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>Gs. {subtotal.toLocaleString()}</span></div>
          {orderType === OrderType.DELIVERY && <div className="flex justify-between"><span>Delivery</span><span>Gs. {deliveryFee.toLocaleString()}</span></div>}
        </div>
        <div className="text-4xl font-outfit font-bold text-primary">Gs. {total.toLocaleString()}</div>
      </section>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white p-6 border-t border-gray-100 z-50">
        <button onClick={handleFinish} className="w-full bg-primary text-dark font-black h-16 rounded-[24px] uppercase tracking-widest shadow-xl active:scale-95 transition-transform">
          Enviar Pedido
        </button>
      </div>
    </div>
  );
};
