
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icons } from '../constants';

const GOOGLE_MAPS_URL = "https://www.google.com/maps/place/STOP-TOP-A%C3%87A%C3%8D/@-24.0632801,-54.3093343,17z/data=!3m1!4b1!4m6!3m5!1s0x94f4b1071564b3bd:0x509e14322cb920a9!8m2!3d-24.0632801!4d-54.3093343!16s%2Fg%2F11j6ssf9jz?entry=ttu&g_ep=EgoyMDI2MDIwNC4wIKXMDSoASAFQAw%3D%3D";

export const Profile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="px-5 pt-10 pb-20">
        <div className="flex flex-col items-center mb-10">
            <div className="w-24 h-24 rounded-full bg-purple flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">
                U
            </div>
            <h2 className="text-xl font-bold text-dark">Usuario Invitado</h2>
            <p className="text-sm text-gray-400">saltosdelguaira@gmail.com</p>
        </div>

        {/* Store Info Card */}
        <div className="bg-white border border-gray-100 rounded-[24px] p-6 mb-8 shadow-sm">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Información de la tienda</h3>
            <div className="space-y-4">
                <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-purple/10 flex items-center justify-center text-purple">
                        <Icons.Clock />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-dark uppercase tracking-tight">Horario de Atención</p>
                        <p className="text-sm text-gray-500">Lun a Dom | 13h a 00h</p>
                    </div>
                </div>
                <a 
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-2 -m-2 rounded-2xl active:bg-gray-50 transition-colors"
                >
                    <div className="w-8 h-8 rounded-full bg-purple/10 flex items-center justify-center text-purple flex-shrink-0">
                        <span className="text-lg">📍</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-xs font-bold text-dark uppercase tracking-tight flex items-center gap-2">
                            Ubicación
                            <span className="text-[8px] bg-purple/10 text-purple px-1.5 py-0.5 rounded">Ver Mapa</span>
                        </p>
                        <p className="text-sm text-gray-500">Saltos del Guairá, Paraguay</p>
                    </div>
                </a>
            </div>
        </div>

        <div className="space-y-2">
            <ProfileLink onClick={() => navigate('/favorites')} label="Mis Favoritos" icon="❤️" />
            <ProfileLink label="Mis Direcciones" icon="📍" />
            <ProfileLink label="Métodos de Pago" icon="💳" />
            <ProfileLink label="Cupones y Descuentos" icon="🎟️" />
            <ProfileLink label="Ayuda y Soporte" icon="💬" />
            <div className="h-px bg-gray-100 my-4"></div>
            <Link to="/admin" className="flex items-center justify-between p-4 rounded-2xl bg-dark text-white active:scale-[0.98] transition-transform">
                <div className="flex items-center gap-4">
                  <span className="text-xl">⚙️</span>
                  <span className="font-bold">Panel de Administración</span>
                </div>
                <span className="opacity-40">›</span>
            </Link>
            <ProfileLink label="Cerrar Sesión" icon="🚪" color="text-red-500" />
        </div>

        <div className="mt-12 text-center opacity-30">
            <p className="text-[10px] font-bold uppercase tracking-widest">Stop Top v1.0.0</p>
            <p className="text-[10px]">Hecho con ❤️ en Paraguay</p>
        </div>
    </div>
  );
};

const ProfileLink = ({ label, icon, color = "text-dark", onClick }: { label: string, icon: string, color?: string, onClick?: () => void }) => (
    <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-4 rounded-2xl bg-white border border-gray-50 active:bg-gray-50 active:scale-[0.98] transition-all"
    >
        <div className="flex items-center gap-4">
            <span className="text-xl">{icon}</span>
            <span className={`text-sm font-semibold ${color}`}>{label}</span>
        </div>
        <span className="text-gray-300">›</span>
    </button>
);
