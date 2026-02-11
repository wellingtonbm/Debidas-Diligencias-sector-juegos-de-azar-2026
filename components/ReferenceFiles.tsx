
import React from 'react';
import { FileText, Download, Bot, BookOpen } from 'lucide-react';
import { jsPDF } from 'jspdf';

const ReferenceFiles: React.FC = () => {
  const references = [
    { 
      id: 'ley',
      title: "Ley No. 155-17", 
      subtitle: "Prevención LA/FT", 
      summary: "Marco legal maestro de la República Dominicana para la prevención del lavado de activos, el financiamiento del terrorismo y la proliferación de armas de destrucción masiva." 
    },
    { 
      id: 'res',
      title: "Res. 217-2025 DCJA", 
      subtitle: "Normativa de Bancas", 
      summary: "Resolución sectorial emitida por la Dirección de Casinos y Juegos de Azar que establece controles específicos para bancas de lotería y consorcios administradores." 
    },
    { 
      id: 'guia',
      title: "Guía UAF 2026", 
      subtitle: "Manual de Debida Diligencia", 
      summary: "Protocolo técnico oficial UAF/CONCLAFIT para la implementación del Enfoque Basado en Riesgo y la identificación del Beneficiario Final." 
    }
  ];

  const handleDownloadReference = (ref: typeof references[0]) => {
    const doc = new jsPDF();
    const brandRed = [237, 28, 36];
    
    // Header
    doc.setFillColor(brandRed[0], brandRed[1], brandRed[2]);
    doc.rect(0, 0, 210, 45, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text("UD GROUP DOMINICANA", 15, 20);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text("MANUAL DE REFERENCIA TÉCNICA - CUMPLIMIENTO LA PRIMERA", 15, 30);
    doc.text("LEY 155-17 | RESOLUCIÓN 217-2025 | GUÍA UAF 2026", 15, 36);
    
    // Content
    doc.setTextColor(30, 41, 59); // Slate-800
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text(ref.title.toUpperCase(), 15, 65);
    
    doc.setFontSize(14);
    doc.setTextColor(brandRed[0], brandRed[1], brandRed[2]);
    doc.text(ref.subtitle, 15, 75);
    
    doc.line(15, 82, 195, 82);
    
    doc.setFontSize(11);
    doc.setTextColor(51, 65, 85);
    doc.setFont('helvetica', 'normal');
    const splitSummary = doc.splitTextToSize(ref.summary + "\n\nEste documento ha sido generado por el Sistema de Reportes de UD Group para servir como base de conocimiento portátil para el Oficial de Cumplimiento. Es obligatorio conocer estos términos para la correcta emisión de reportes de debida diligencia.", 180);
    doc.text(splitSummary, 15, 95);

    doc.setFillColor(248, 250, 252);
    doc.rect(15, 130, 180, 40, 'F');
    doc.setFont('helvetica', 'bold');
    doc.text("NOTAS PARA LA IA Y AUDITORÍA:", 20, 140);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text("- Documento indexado para procesamiento de lenguaje natural.", 20, 148);
    doc.text("- Verificado conforme a la última actualización de la DCJA.", 20, 154);
    doc.text("- Válido para el periodo fiscal 2025-2026.", 20, 160);
    
    doc.save(`UD_DOC_${ref.id.toUpperCase()}_REF.pdf`);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 mb-12 shadow-sm">
      <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-6">
        <div className="flex items-center gap-4">
          <div className="bg-red-50 p-3 rounded-2xl text-red-600">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Base Normativa de Referencia</h3>
            <p className="text-xs text-slate-500 font-medium">Documentación técnica para descarga y entrenamiento de IA</p>
          </div>
        </div>
        <div className="hidden md:flex gap-2">
           <span className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-full border border-slate-200 uppercase tracking-widest">Verificado 2025</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {references.map((ref) => (
          <div 
            key={ref.id} 
            onClick={() => handleDownloadReference(ref)}
            className="group relative overflow-hidden p-6 bg-slate-50 rounded-2xl border border-slate-200 hover:border-red-600 hover:bg-white transition-all cursor-pointer shadow-sm hover:shadow-xl hover:shadow-red-100/20"
          >
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <div className="bg-white p-3 rounded-xl text-slate-400 group-hover:text-red-600 transition-colors shadow-sm">
                  <FileText className="w-6 h-6" />
                </div>
                <Download className="w-5 h-5 text-slate-300 group-hover:text-red-600 group-hover:animate-bounce transition-all" />
              </div>
              <div>
                <p className="text-sm font-black text-slate-900 mb-1">{ref.title}</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-tight">{ref.subtitle}</p>
              </div>
            </div>
            {/* Hover Decor */}
            <div className="absolute bottom-0 right-0 w-16 h-16 bg-red-600/5 rounded-tl-full translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReferenceFiles;
