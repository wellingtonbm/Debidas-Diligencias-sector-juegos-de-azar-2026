
import React, { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import { DDTypeInfo } from '../types';
import { fetchBanreservasRate } from '../services/exchangeRateService';

interface DDCardProps {
  info: DDTypeInfo;
  onGenerate: (info: DDTypeInfo) => void;
}

const DDCard: React.FC<DDCardProps> = ({ info, onGenerate }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeCase, setActiveCase] = useState<number | null>(null);
  const [dollarRate, setDollarRate] = useState<string | null>(null);
  const [isLoadingRate, setIsLoadingRate] = useState(false);
  
  const Icon = (LucideIcons as any)[info.icon];

  const updateRate = async () => {
    setIsLoadingRate(true);
    const rate = await fetchBanreservasRate();
    setDollarRate(rate);
    setIsLoadingRate(false);
  };

  const handleCardClick = () => {
    const newFlipState = !isFlipped;
    setIsFlipped(newFlipState);
    setActiveCase(null);
    if (newFlipState && !dollarRate) {
      updateRate();
    }
  };

  const handleCaseClick = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setActiveCase(activeCase === index ? null : index);
  };

  const handleRefreshClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    updateRate();
  };

  return (
    <div className="w-full h-[450px] perspective-1000 group cursor-pointer" onClick={handleCardClick}>
      <div className={`relative w-full h-full flip-card-inner shadow-2xl rounded-[2.5rem] ${isFlipped ? 'is-flipped' : ''}`}>
        
        {/* Front */}
        <div className="absolute w-full h-full backface-hidden flex flex-col items-center justify-center p-8 bg-white rounded-[2.5rem] border-b-[12px] transition-all hover:shadow-red-200/50" style={{ borderColor: info.color }}>
          <div className="p-6 rounded-3xl mb-6 shadow-lg bg-white border border-slate-100">
            <Icon className="w-16 h-16" style={{ color: info.color }} />
          </div>
          <h3 className="text-xl font-black text-center text-slate-900 mb-4 leading-tight px-4">{info.name}</h3>
          
          <div className="flex flex-col gap-3 w-full">
            <div className="flex items-center justify-between bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Umbral Mínimo</span>
              <span className="text-xs font-black text-slate-800">{info.minThreshold}</span>
            </div>
            <div className="flex items-center justify-between bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Riesgo</span>
              <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full text-white" style={{ backgroundColor: info.color }}>
                {info.risk}
              </span>
            </div>
          </div>

          <p className="mt-8 text-[10px] font-black text-red-600 uppercase tracking-[0.3em] flex items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
            Ver Casos Técnicos <LucideIcons.ChevronRight className="w-3 h-3" />
          </p>
        </div>

        {/* Back */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-slate-950 text-white rounded-[2.5rem] p-8 flex flex-col justify-between border-2 border-slate-800">
          <div className="relative">
            <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
               <h4 className="font-black text-xs uppercase tracking-widest text-red-500 flex items-center gap-2">
                <LucideIcons.FileSearch className="w-4 h-4" /> Fundamentos
              </h4>
              
              {/* Banreservas Rate Display */}
              <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                <span className="text-[8px] font-black text-slate-500 uppercase">USD Banreservas</span>
                <span className="text-[11px] font-black text-green-500">
                  {isLoadingRate ? '...' : `RD$ ${dollarRate || '---'}`}
                </span>
                <button 
                  onClick={handleRefreshClick}
                  className={`p-1 rounded-md hover:bg-slate-800 transition-colors ${isLoadingRate ? 'animate-spin' : ''}`}
                >
                  <LucideIcons.RefreshCw className="w-3 h-3 text-slate-400" />
                </button>
              </div>
            </div>

            <ul className="space-y-3">
              {info.cases.map((c, i) => (
                <li 
                  key={i} 
                  onClick={(e) => handleCaseClick(e, i)}
                  className={`relative flex items-start gap-3 text-sm leading-snug p-3 rounded-2xl transition-all border ${activeCase === i ? 'bg-red-600 border-red-500' : 'hover:bg-slate-900 border-transparent'}`}
                >
                  <span className={`font-black mt-0.5 ${activeCase === i ? 'text-white' : 'text-red-600'}`}>•</span>
                  <span className={`font-bold text-[13px] ${activeCase === i ? 'text-white' : 'text-slate-300'}`}>{c.label}</span>
                  
                  {/* Tooltip Overlay */}
                  <div className={`${activeCase === i ? 'visible opacity-100 translate-y-0 scale-100' : 'invisible opacity-0 translate-y-4 scale-95'} absolute bottom-full left-0 mb-4 w-full p-5 bg-white text-slate-900 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] z-[100] border-2 border-red-600 transition-all duration-300 origin-bottom`}>
                    <div className="flex justify-between items-center mb-3 border-b border-slate-100 pb-2">
                      <div className="text-[10px] font-black uppercase tracking-widest text-red-600">Base Normativa</div>
                      <LucideIcons.Scale className="w-4 h-4 text-red-600" />
                    </div>
                    <p className="text-xs font-bold leading-relaxed">{c.explanation}</p>
                    <div className="absolute top-full left-8 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-red-600"></div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onGenerate({ ...info, description: dollarRate ? `Tasa Banreservas aplicada: RD$ ${dollarRate}` : info.description });
            }}
            className="w-full py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] text-white shadow-2xl transition-all transform active:scale-95 flex items-center justify-center gap-3 hover:brightness-110"
            style={{ backgroundColor: info.color }}
          >
            <LucideIcons.PlusCircle className="w-5 h-5" />
            Configurar Reporte Oficial
          </button>
        </div>

      </div>
    </div>
  );
};

export default DDCard;
