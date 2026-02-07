
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { Icons } from '../constants';

export const OrderSuccess: React.FC = () => {
  const { id } = useParams();
  const { lookupOrder } = useStore();
  const order = lookupOrder(id || '');

  const handleResendWhatsApp = () => {
    if (!order) return;
    
    // Nota: Para reconstruir el mensaje exacto necesitamos los productos del store también
    // Por simplicidad, este botón de éxito actúa como refuerzo.
    // En una implementación real, el mensaje se persistiría o se generaría de nuevo.
    // Aquí usamos un mensaje simplificado o el guardado en el portapapeles.
    
    const message = `¡Hola! 👋 Reenvío mi pedido con código: *${order.id}*. Ya lo registré en la app.`;
    const waUrl = `https://api.whatsapp.com/send/?phone=595981136839&text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-10 text-center">
      <motion.div 
        initial={{ scale: 0 }} 
        animate={{ scale: 1 }} 
        className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-5xl mb-8"
      >
        ✅
      </motion.div>
      <h1 className="text-3xl font-outfit font-bold text-dark mb-4">¡Pedido Recibido!</h1>
      <p className="text-gray-500 text-sm mb-10 leading-relaxed">
        Tu pedido ha sido registrado. Si no se abrió WhatsApp automáticamente, haz clic en el botón de abajo.
      </p>

      <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-3xl p-8 mb-8 w-full">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Tu Código</p>
        <p className="text-4xl font-outfit font-bold text-purple">{id}</p>
      </div>

      <div className="w-full space-y-3">
        <button 
          onClick={handleResendWhatsApp}
          className="w-full bg-green-500 text-white font-bold h-14 rounded-2xl flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-transform"
        >
          <Icons.Whatsapp /> Finalizar por WhatsApp
        </button>
        
        <Link 
          to="/" 
          className="w-full bg-dark text-white font-bold h-14 rounded-2xl flex items-center justify-center active:scale-95 transition-transform"
        >
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
};
