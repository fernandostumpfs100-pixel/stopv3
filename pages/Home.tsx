
import React from 'react';
import { useStore } from '../store/useStore';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { Category } from '../types';
import { Icons } from '../constants';

const LOCATION_URL = "https://www.google.com/maps/place/STOP-TOP-A%C3%87A%C3%8D/@-24.0632801,-54.3093343,17z/data=!3m1!4b1!4m6!3m5!1s0x94f4b1071564b3bd:0x509e14322cb920a9!8m2!3d-24.0632801!4d-54.3093343!16s%2Fg%2F11j6ssf9jz?entry=ttu&g_ep=EgoyMDI2MDIwNC4wIKXMDSoASAFQAw%3D%3D";
const WHATSAPP_ORDER_URL = "https://wa.me/595981136839?text=¡Hola!%20Vi%20la%20promoción%20de%20Açaí%20+%20Nutella%20y%20me%20gustaría%20pedir%20uno%20🤩";
const WHATSAPP_CONTACT_URL = "https://wa.me/595981136839";
const BANNER_IMAGE_URL = "https://i.ibb.co/Gf7RjDJB/banner-acai-nutella.png";
const LOGO_URL = "https://i.ibb.co/BVNJ2MrZ/logo-acai.png";

export const Home: React.FC = () => {
  const { products } = useStore();

  return (
    <div className="pb-8">
      {/* Featured Banner */}
      <div className="px-5 mt-6 mb-4">
        <a 
          href={WHATSAPP_ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block relative h-48 rounded-[32px] overflow-hidden shadow-2xl bg-purple active:scale-[0.98] transition-transform group"
          style={{ touchAction: 'pan-y' }}
        >
          <img 
            src={BANNER_IMAGE_URL} 
            className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700" 
            alt="Açaí + Nutella"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-center bg-gradient-to-r from-purple/40 via-purple/10 to-transparent pointer-events-none">
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2 drop-shadow-sm">Lo más pedido</span>
            <h2 className="text-white text-3xl font-outfit font-bold leading-tight drop-shadow-md">Açaí<br/>+ Nutella</h2>
            <div className="flex items-center gap-2 mt-2">
              <p className="text-white/95 text-sm uppercase tracking-tighter font-bold drop-shadow-sm">¡Pídelo ahora y disfruta!</p>
              <div className="bg-white/20 p-1 rounded-full backdrop-blur-sm">
                <Icons.Whatsapp className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </a>
      </div>

      {/* Carousels */}
      <CategoryCarousel 
        title="Açaí" 
        products={products.filter(p => p.category === Category.ACAI)} 
      />
      
      <CategoryCarousel 
        title="Hamburguesas" 
        products={products.filter(p => p.category === Category.HAMBURGUESAS)} 
      />

      <CategoryCarousel 
        title="Porciones" 
        products={products.filter(p => p.category === Category.PORCIONES)} 
      />

      {/* Modernized Store Info Section - Matching Header Identity */}
      <div className="mx-5 mt-8 bg-purple rounded-[32px] p-8 mb-2 shadow-2xl shadow-purple/30 relative overflow-hidden group" style={{ touchAction: 'pan-y' }}>
        {/* Subtle decorative glow */}
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/10 rounded-full blur-3xl transition-transform group-hover:scale-110 duration-1000 pointer-events-none" />
        
        <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-6 relative">Información de la tienda</h3>
        
        <div className="space-y-6 relative">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/5 shadow-inner">
              <Icons.Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-tight">Atención</p>
              <p className="text-sm text-white/70 font-medium">Martes a Domingo | 13h a 00h</p>
            </div>
          </div>
          
          <a 
            href={WHATSAPP_CONTACT_URL} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-4 p-2 -m-2 rounded-2xl active:bg-white/5 transition-all"
          >
            <div className="w-11 h-11 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/5 shadow-inner">
              <Icons.Whatsapp className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-white uppercase tracking-tight">WhatsApp</p>
              <p className="text-sm text-white/70 underline underline-offset-4 decoration-white/20 font-medium">Chatea con nosotros</p>
            </div>
            <Icons.ChevronRight className="w-4 h-4 text-white/30" />
          </a>

          <a 
            href={LOCATION_URL} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-4 p-2 -m-2 rounded-2xl active:bg-white/5 transition-all"
          >
            <div className="w-11 h-11 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white border border-white/5 shadow-inner">
              <Icons.MapPin className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-white uppercase tracking-tight">Ubicación</p>
              <p className="text-sm text-white/70 underline underline-offset-4 decoration-white/20 font-medium">Saltos del Guairá, Paraguay</p>
            </div>
            <Icons.ChevronRight className="w-4 h-4 text-white/30" />
          </a>
        </div>
      </div>

      {/* Centralized Brand Logo at Bottom */}
      <div className="flex justify-center pb-2 pt-4 opacity-100 select-none pointer-events-none">
        <img 
          src={LOGO_URL} 
          alt="Stop Top Brand Logo" 
          className="w-24 h-24 object-contain drop-shadow-sm"
        />
      </div>
    </div>
  );
};
