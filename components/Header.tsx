
import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          {/* Logo UD Group */}
          <div className="h-12 flex items-center">
            <img 
              src="https://imgur.com/pRPjQ6A.png" 
              alt="UD Group Logo" 
              className="h-full object-contain filter brightness-110"
              onError={(e) => (e.currentTarget.src = 'https://placehold.co/120x60/dc2626/ffffff?text=UD+GROUP')}
            />
          </div>
          <div className="h-8 w-px bg-slate-200 hidden md:block"></div>
          {/* Logo La Primera */}
          <div className="h-10 flex items-center">
            <img 
              src="https://imgur.com/CfjUGCY.png" 
              alt="La Primera Logo" 
              className="h-full object-contain"
              onError={(e) => (e.currentTarget.src = 'https://placehold.co/120x60/dc2626/ffffff?text=LA+PRIMERA')}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">Sistema de Cumplimiento</p>
            <p className="text-[9px] text-slate-500 font-bold uppercase">Ley 155-17 | Res. 217-2025 | Guía 2026</p>
          </div>
          <a 
            href="https://laprimera.do" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-xl transition-all shadow-lg shadow-red-100 group"
          >
            <ExternalLink className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
