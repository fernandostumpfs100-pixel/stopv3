
import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Icons } from '../constants';
import { useStore } from '../store/useStore';
import { QuickAddSheet } from './QuickAddSheet';

const FOCUSED_PATHS = ['/product', '/checkout', '/order-success', '/admin'];
const LOCATION_URL = "https://www.google.com/maps/place/STOP-TOP-A%C3%87A%C3%8D/@-24.0632801,-54.3093343,17z/data=!3m1!4b1!4m6!3m5!1s0x94f4b1071564b3bd:0x509e14322cb920a9!8m2!3d-24.0632801!4d-54.3093343!16s%2Fg%2F11j6ssf9jz?entry=ttu&g_ep=EgoyMDI2MDIwNC4wIKXMDSoASAFQAw%3D%3D";
const LOGO_URL = "https://i.ibb.co/BVNJ2MrZ/logo-acai.png";

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { cart, activeQuickAdd, setActiveQuickAdd } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  const isFocusedPage = FOCUSED_PATHS.some(path => location.pathname.startsWith(path));
  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-dvh max-w-md mx-auto bg-white shadow-xl relative">
      <header 
        className={`fixed top-0 z-[60] w-full max-w-md transition-all duration-500 ease-out px-4 flex items-center justify-between
          ${isScrolled 
            ? 'h-[72px] bg-purple/85 backdrop-blur-xl border-b border-purple/10 shadow-lg' 
            : 'h-[110px] bg-white'
          }`}
      >
        <div 
          className={`absolute inset-x-4 top-3 bottom-3 transition-all duration-500 rounded-[24px] z-[-1]
            ${isScrolled ? 'opacity-0 scale-95' : 'bg-purple opacity-100 scale-100 shadow-xl shadow-purple/20'}`}
        />

        <Link to="/" className="flex items-center gap-3 flex-1 min-w-0 ml-2">
            <motion.div
              animate={{ 
                scale: isScrolled ? 0.8 : 1,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative flex-shrink-0"
            >
              <div className="bg-white p-1 rounded-2xl shadow-sm">
                <img 
                  src={LOGO_URL} 
                  alt="Stop Top Logo" 
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-[3px] border-white shadow-sm"></span>
              </div>
            </motion.div>
            
            <div className="truncate flex flex-col">
                <h1 className={`font-outfit font-bold leading-tight truncate tracking-tight transition-all duration-300
                  ${isScrolled ? 'text-white text-base' : 'text-white text-lg'}`}
                >
                  Stop Top Açaí & Hamburguería
                </h1>
                <div className="flex items-center gap-1.5 mt-0.5">
                    <span className={`text-[9px] font-black uppercase tracking-[0.12em] px-1.5 py-0.5 rounded transition-colors
                      ${isScrolled ? 'bg-white/20 text-white' : 'bg-white/20 text-white'}`}>
                      Abierto
                    </span>
                    <span className="text-white/30 font-light">|</span>
                    <div className="flex items-center gap-1">
                        <Icons.Check className="w-3 h-3 text-primary" strokeWidth={3} />
                        <span className="text-[10px] font-bold text-white/90 uppercase tracking-tight">
                          Delivery rápido
                        </span>
                    </div>
                </div>
            </div>
        </Link>

        <div className="flex items-center gap-2 mr-2">
          <a 
            href={LOCATION_URL} 
            target="_blank" 
            rel="noopener noreferrer" 
            className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all active:scale-90
              ${isScrolled ? 'bg-white/10 text-white' : 'bg-white/10 text-white'}`}
            aria-label="Ubicación"
          >
              <Icons.MapPin className="w-5 h-5" />
          </a>
          <Link 
            to="/search" 
            className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all active:scale-90
              ${isScrolled ? 'bg-white/10 text-white' : 'bg-white/10 text-white'}`}
          >
              <Icons.Search className="w-5 h-5" />
          </Link>
        </div>
      </header>

      <div className={`flex-shrink-0 transition-all duration-500 ease-out ${isScrolled ? 'h-[72px]' : 'h-[110px]'}`} />

      <main className={`flex-1 w-full bg-white relative ${!isFocusedPage ? 'pb-safe' : 'pb-0'}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full h-auto min-h-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {!isFocusedPage && (
        <nav 
          className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-xl border-t border-gray-100 flex items-center justify-around px-2 z-50 h-[75px]" 
          style={{ paddingBottom: 'var(--safe-area-inset-bottom)' }}
        >
          <NavLink to="/" icon={<Icons.Home />} label="Inicio" active={isActive('/')} />
          <NavLink to="/search" icon={<Icons.Search />} label="Buscar" active={isActive('/search')} />
          <NavLink to="/cart" icon={<Icons.Cart />} label="Carrito" active={isActive('/cart')} badge={cartCount} />
          <NavLink to="/tracking" icon={<Icons.Orders />} label="Rastreo" active={isActive('/tracking')} />
        </nav>
      )}

      <AnimatePresence>
        {activeQuickAdd && (
          <QuickAddSheet 
            product={activeQuickAdd} 
            onClose={() => setActiveQuickAdd(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const NavLink = ({ to, icon, label, active, badge }: { to: string, icon: any, label: string, active: boolean, badge?: number }) => (
  <Link to={to} className={`flex flex-col items-center gap-1 flex-1 py-3 transition-all relative ${active ? 'text-purple' : 'text-gray-400'}`}>
    <div className={`transition-all duration-300 ${active ? 'scale-110' : 'scale-100 opacity-70'}`}>
      {React.cloneElement(icon as React.ReactElement, { strokeWidth: active ? 2.5 : 2, className: "w-6 h-6" })}
    </div>
    <span className={`text-[10px] font-bold tracking-tight transition-all duration-300 ${active ? 'opacity-100' : 'opacity-60'}`}>
      {label}
    </span>
    {badge ? (
        <motion.span 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-2 right-1/4 bg-purple text-white text-[9px] font-bold rounded-full min-w-4 h-4 px-1 flex items-center justify-center border-2 border-white shadow-sm"
        >
            {badge}
        </motion.span>
    ) : null}
  </Link>
);