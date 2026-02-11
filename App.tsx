
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import DDCard from './components/DDCard';
import ReportModal from './components/ReportModal';
import ReferenceFiles from './components/ReferenceFiles';
import { DUE_DILIGENCE_TYPES } from './constants';
import { DDTypeInfo, ClientData, GeneratedReport } from './types';
import { generateDDPdf } from './services/pdfService';
import { Clock, History, FileDown, Shield, BookOpen, Trash2, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [selectedDD, setSelectedDD] = useState<DDTypeInfo | null>(null);
  const [history, setHistory] = useState<GeneratedReport[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ud_group_dd_history_v3');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Error al cargar historial local:", e);
    }
  }, []);

  const handleGenerate = (dd: DDTypeInfo) => {
    setSelectedDD(dd);
  };

  const handleSubmitReport = async (client: ClientData) => {
    if (!selectedDD) return;
    
    // Generar PDF con los logos actualizados
    await generateDDPdf(selectedDD, client);
    
    const newReport: GeneratedReport = {
      id: crypto.randomUUID(),
      clientData: client,
      ddTypeInfo: selectedDD,
      date: new Date().toLocaleString('es-DO')
    };

    const updatedHistory = [newReport, ...history].slice(0, 10);
    setHistory(updatedHistory);
    
    try {
      localStorage.setItem('ud_group_dd_history_v3', JSON.stringify(updatedHistory));
      setError(null);
    } catch (e) {
      setError("El historial local está lleno (limite de imágenes). Se ha guardado el reporte pero el historial podría no actualizarse.");
      console.warn("Storage quota exceeded", e);
    }
    
    setSelectedDD(null);
  };

  const reDownloadReport = async (report: GeneratedReport) => {
    await generateDDPdf(report.ddTypeInfo, report.clientData);
  };

  const clearHistory = () => {
    if (confirm('¿Desea limpiar el historial de los últimos 10 reportes? Esta acción no se puede deshacer.')) {
      setHistory([]);
      localStorage.removeItem('ud_group_dd_history_v3');
      setError(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-24 selection:bg-red-100 selection:text-red-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 pt-10">
        {/* Resource Section */}
        <ReferenceFiles />

        {/* Intro Section */}
        <div className="mb-12 text-center max-w-5xl mx-auto bg-white p-12 rounded-[4rem] shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="inline-flex items-center justify-center p-5 bg-gradient-to-br from-red-50 to-white rounded-[2rem] mb-8 shadow-inner">
            <Shield className="w-12 h-12 text-red-600" />
          </div>
          <h2 className="text-5xl font-black text-slate-900 mb-6 tracking-tight leading-none">GENERADOR TÉCNICO DE REPORTES</h2>
          <p className="text-slate-500 text-lg leading-relaxed font-medium max-w-3xl mx-auto">
            Herramienta automatizada de <span className="text-slate-900 font-bold">UD Group Dominicana</span> para la certificación de procesos de debida diligencia según la normativa de <span className="text-red-600 font-black">LA PRIMERA</span>.
          </p>
        </div>

        {/* Notificación de Error de Almacenamiento */}
        {error && (
          <div className="max-w-7xl mx-auto mb-8 animate-in fade-in slide-in-from-top-4">
            <div className="bg-red-50 border-2 border-red-200 p-4 rounded-3xl flex items-center gap-4 text-red-700 font-bold text-sm">
              <AlertCircle className="w-6 h-6 flex-shrink-0" />
              <span>{error}</span>
              <button onClick={() => setError(null)} className="ml-auto underline">Cerrar</button>
            </div>
          </div>
        )}

        {/* Grid de Tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
          {DUE_DILIGENCE_TYPES.map((type) => (
            <DDCard 
              key={type.id} 
              info={type} 
              onGenerate={handleGenerate} 
            />
          ))}
        </div>

        {/* Historial y Panel Legal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Historial Local (Col 4) */}
          <div className="lg:col-span-4 bg-white p-10 rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-100 h-fit">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-red-50 p-2 rounded-xl">
                  <History className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="font-black text-slate-900 uppercase text-xs tracking-[0.2em]">Últimos 10 Reportes</h3>
              </div>
              {history.length > 0 && (
                <button onClick={clearHistory} className="text-slate-300 hover:text-red-600 transition-all p-2 hover:bg-red-50 rounded-xl" title="Limpiar Historial">
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
            </div>
            
            <div className="space-y-4">
              {history.length === 0 ? (
                <div className="text-center py-20 border-4 border-dashed border-slate-50 rounded-[2.5rem] flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                    <History className="w-8 h-8 text-slate-200" />
                  </div>
                  <p className="text-slate-300 text-sm font-black italic uppercase tracking-widest">Sin actividad local</p>
                </div>
              ) : (
                history.map((item) => (
                  <div key={item.id} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-red-600/30 hover:bg-white transition-all group cursor-default shadow-sm hover:shadow-xl hover:shadow-red-500/5">
                    <div className="flex justify-between items-start mb-3">
                      <p className="text-sm font-black text-slate-900 truncate uppercase leading-tight pr-4">{item.clientData.name}</p>
                      <button 
                        onClick={() => reDownloadReport(item)}
                        className="bg-white p-2.5 rounded-2xl shadow-sm text-slate-400 hover:text-red-600 hover:shadow-md transition-all group-hover:bg-red-50"
                        title="Re-descargar Reporte PDF"
                      >
                        <FileDown className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.ddTypeInfo.color }}></span>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{item.ddTypeInfo.id.toUpperCase()}</p>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {item.date}
                      </div>
                      <span className="text-slate-300">#{(history.indexOf(item) + 1).toString().padStart(2, '0')}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Información Normativa Expandida (Col 8) */}
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-slate-950 p-16 rounded-[4rem] text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-600/5 to-transparent pointer-events-none"></div>
              <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-red-600/10 rounded-full blur-[120px] group-hover:bg-red-600/20 transition-all duration-700"></div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-12">
                  <div className="p-6 bg-red-600 rounded-[2rem] shadow-2xl shadow-red-600/40 transform -rotate-3 group-hover:rotate-0 transition-transform">
                    <BookOpen className="w-12 h-12 text-white" />
                  </div>
                  <div>
                    <h3 className="text-4xl font-black tracking-tighter uppercase mb-2">Mandatos de Conservación</h3>
                    <div className="flex gap-3">
                      <span className="bg-white/10 px-4 py-1 rounded-full text-[10px] font-black tracking-widest text-red-500 border border-white/5">LEY 155-17</span>
                      <span className="bg-white/10 px-4 py-1 rounded-full text-[10px] font-black tracking-widest text-red-500 border border-white/5">RES. 217-2025</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-8 max-w-3xl">
                  <p className="text-slate-300 text-xl leading-relaxed font-medium italic border-l-4 border-red-600 pl-8">
                    "Es responsabilidad del consorcio UD GROUP DOMINICANA y sus puntos de venta afiliados mantener la integridad de los expedientes de debida diligencia por un mínimo de diez (10) años."
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10">
                    <div className="p-8 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                      <h4 className="text-xs font-black uppercase text-red-500 tracking-[0.2em] mb-4 italic">Sanciones Administrativas</h4>
                      <p className="text-slate-400 text-sm font-medium leading-relaxed">El incumplimiento en la generación o archivo de estos reportes puede acarrear multas severas de la UAF y la Dirección de Casinos.</p>
                    </div>
                    <div className="p-8 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                      <h4 className="text-xs font-black uppercase text-red-500 tracking-[0.2em] mb-4 italic">Auditoría Externa</h4>
                      <p className="text-slate-400 text-sm font-medium leading-relaxed">Los reportes almacenados en este historial local son copias de seguridad rápidas. Asegúrese de guardar el archivo PDF oficial en el servidor central.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Banner de Marca */}
            <div className="bg-gradient-to-r from-red-600 to-red-700 p-12 rounded-[3.5rem] flex items-center justify-between shadow-2xl shadow-red-200">
               <div className="text-white">
                  <h4 className="text-2xl font-black uppercase tracking-tight mb-1">UD GROUP DOMINICANA</h4>
                  <p className="text-white/80 font-bold text-xs uppercase tracking-widest">Comprometidos con la transparencia y el juego responsable.</p>
               </div>
               <img src="https://i.imgur.com/CfjUGCY.png" alt="La Primera" className="h-16 brightness-0 invert opacity-60" />
            </div>
          </div>
        </div>
      </main>

      <ReportModal 
        ddType={selectedDD} 
        onClose={() => setSelectedDD(null)} 
        onSubmit={handleSubmitReport}
      />

      <footer className="mt-32 bg-white border-t border-slate-200 py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10 text-center md:text-left">
          <div className="md:col-span-2">
            <img src="https://i.imgur.com/pRPjQ6A.png" alt="UD Group" className="h-12 mb-8 mx-auto md:mx-0" />
            <p className="text-slate-400 text-sm font-medium max-w-sm mx-auto md:mx-0">
              Líderes en la administración y gestión de consorcios de bancas de lotería en la República Dominicana, operando bajo los más estrictos estándares de cumplimiento internacional.
            </p>
          </div>
          <div>
            <h5 className="text-[10px] font-black uppercase text-slate-900 tracking-[0.3em] mb-8">Enlaces Rápidos</h5>
            <ul className="space-y-4 text-slate-500 text-xs font-bold uppercase tracking-widest">
              <li><a href="#" className="hover:text-red-600 transition-colors">Portal UAF RD</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Casinos y Juegos</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">La Primera Oficial</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-black uppercase text-slate-900 tracking-[0.3em] mb-8">Centro de Soporte</h5>
            <ul className="space-y-4 text-slate-500 text-xs font-bold uppercase tracking-widest">
              <li><a href="#" className="hover:text-red-600 transition-colors">Manual Compliance</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Oficial de Enlace</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Reporte Ético</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-10 border-t border-slate-100 text-center">
          <p className="text-[9px] text-slate-300 font-black uppercase tracking-[0.5em] mb-4">© 2025 UD GROUP DOMINICANA S.R.L. - TODOS LOS DERECHOS RESERVADOS</p>
          <div className="flex justify-center gap-6">
            <ShieldCheck className="w-8 h-8 text-slate-100" />
          </div>
        </div>
      </footer>
    </div>
  );
};

const ShieldCheck = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
);

export default App;
