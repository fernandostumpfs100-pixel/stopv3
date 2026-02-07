
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';

export const OrderTracking: React.FC = () => {
  const [code, setCode] = useState('');
  const { lookupOrder } = useStore();
  const order = lookupOrder(code);

  return (
    <div className="px-6 pt-6 pb-20">
      <h1 className="text-2xl font-outfit font-bold text-dark mb-2">Rastrear Pedido</h1>
      <p className="text-xs text-gray-400 mb-8">Ingresa el código que recibiste al finalizar tu compra.</p>

      <div className="relative mb-10">
        <input 
          placeholder="Ej: ST-A2B3"
          className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-5 px-6 text-xl font-bold text-purple uppercase focus:outline-none focus:ring-2 focus:ring-purple/20"
          value={code}
          onChange={e => setCode(e.target.value.toUpperCase())}
        />
      </div>

      <AnimatePresence mode="wait">
        {order ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="bg-white border border-gray-100 rounded-[32px] p-6 shadow-xl"
          >
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-black text-gray-300 uppercase">Estado Actual</span>
              <span className="bg-purple/10 text-purple text-[10px] font-black px-4 py-1.5 rounded-full uppercase">
                {order.status}
              </span>
            </div>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-1.5 bg-gray-100 rounded-full relative">
                  <div className={`absolute top-0 w-full bg-purple rounded-full transition-all duration-1000 ${order.status === 'Entregado' ? 'h-full' : 'h-1/3'}`}></div>
                </div>
                <div className="space-y-8 flex-1 py-1">
                  <StatusStep active label="Recibido" time="Hoy" />
                  <StatusStep active={order.status !== 'Recibido'} label="Preparando" />
                  <StatusStep active={order.status === 'Entregado'} label="Entregado" />
                </div>
              </div>
            </div>
            
            <div className="mt-10 pt-6 border-t border-gray-50">
              <p className="text-[10px] font-black text-gray-300 uppercase mb-2">Resumen</p>
              <p className="text-sm font-bold text-dark">{order.items.length} productos • Gs. {order.total.toLocaleString()}</p>
            </div>
          </motion.div>
        ) : code.length >= 4 ? (
          <p className="text-center text-gray-400 text-sm py-10">No se encontró ningún pedido con ese código.</p>
        ) : (
          <div className="flex flex-col items-center justify-center opacity-20 py-10">
            <span className="text-6xl mb-4">🔍</span>
            <p className="text-xs font-bold uppercase tracking-widest">Esperando código...</p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const StatusStep = ({ active, label, time }: { active: boolean, label: string, time?: string }) => (
  <div className={`flex justify-between items-center ${active ? 'opacity-100' : 'opacity-30'}`}>
    <span className="text-sm font-bold">{label}</span>
    {time && <span className="text-[10px] text-gray-400">{time}</span>}
  </div>
);
