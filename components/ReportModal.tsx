
import React, { useState, useRef } from 'react';
import { X, FileDown, Landmark, User, ShieldAlert, Truck, Handshake, Calendar, Upload, Image as ImageIcon, Trash2, Ticket, DollarSign } from 'lucide-react';
import { DDTypeInfo, ClientData, PersonType } from '../types';

interface ReportModalProps {
  ddType: DDTypeInfo | null;
  onClose: () => void;
  onSubmit: (client: ClientData) => void;
}

const ReportModal: React.FC<ReportModalProps> = ({ ddType, onClose, onSubmit }) => {
  const [formData, setFormData] = useState<ClientData>({
    name: '',
    type: PersonType.FISICA,
    idNumber: '',
    linkDate: new Date().toISOString().split('T')[0],
    reason: '',
    sourceOfFunds: '',
    sourceOfWealth: '',
    amount: '',
    currency: 'RD$',
    ticketNumber: '',
    ticketSerial: '',
    pepPosition: '',
    ownershipPercent: '',
    idFront: '',
    idBack: ''
  });

  const frontInputRef = useRef<HTMLInputElement>(null);
  const backInputRef = useRef<HTMLInputElement>(null);

  if (!ddType) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, side: 'idFront' | 'idBack') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, [side]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (side: 'idFront' | 'idBack') => {
    setFormData(prev => ({ ...prev, [side]: '' }));
    if (side === 'idFront' && frontInputRef.current) frontInputRef.current.value = '';
    if (side === 'idBack' && backInputRef.current) backInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.idNumber) {
        alert('Nombre e Identificación son obligatorios.');
        return;
    }
    onSubmit(formData);
  };

  const isDDA = ddType.id === 'dda' || ddType.id === 'pep' || ddType.id === 'partners';
  const isThreshold = ddType.id === 'threshold' || ddType.id === 'dda';
  const isSupplier = ddType.id === 'suppliers';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-md">
      <div className="bg-white rounded-[2.5rem] w-full max-w-3xl shadow-2xl overflow-hidden border border-slate-200">
        <div className="flex items-center justify-between p-8 bg-slate-50 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl shadow-lg bg-white" style={{ color: ddType.color }}>
              {ddType.id === 'partners' ? <Handshake className="w-7 h-7" /> :
               ddType.id === 'suppliers' ? <Truck className="w-7 h-7" /> :
               <Landmark className="w-7 h-7" />}
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-950 tracking-tight">{ddType.name}</h2>
              <p className="text-[10px] font-bold text-red-600 uppercase tracking-[0.2em] mt-0.5">ADMINISTRACIÓN: UD GROUP / LA PRIMERA</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-2xl transition-all">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-8 max-h-[75vh] overflow-y-auto custom-scrollbar">
          {/* Datos del Cliente */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase text-slate-600 tracking-widest ml-1">Sujeto Evaluado *</label>
              <div className="relative">
                <User className="absolute left-4 top-4 w-4 h-4 text-slate-400" />
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-red-600 outline-none transition-all text-sm font-bold text-slate-950" placeholder="Nombre completo o razón social" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase text-slate-600 tracking-widest ml-1">Cédula / RNC *</label>
              <input required type="text" value={formData.idNumber} onChange={e => setFormData({...formData, idNumber: e.target.value})} className="w-full px-5 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-red-600 outline-none transition-all text-sm font-bold text-slate-950" placeholder="000-00000-0" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase text-slate-600 tracking-widest ml-1">Naturaleza del Cliente</label>
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as PersonType})} className="w-full px-5 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-red-600 outline-none text-sm font-bold text-slate-950 appearance-none cursor-pointer">
                <option value={PersonType.FISICA}>Persona Física</option>
                <option value={PersonType.JURIDICA}>Persona Jurídica</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase text-slate-600 tracking-widest ml-1">Fecha de Reporte</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-4 w-4 h-4 text-slate-400" />
                <input type="date" value={formData.linkDate} onChange={e => setFormData({...formData, linkDate: e.target.value})} className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-red-600 outline-none text-sm font-bold text-slate-950" />
              </div>
            </div>
          </div>

          {/* Información Transaccional (Si aplica) */}
          {isThreshold && (
            <div className="p-8 bg-slate-50 rounded-[2rem] border-2 border-slate-200 space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <DollarSign className="w-5 h-5 text-green-600" />
                <p className="text-xs font-black text-slate-700 uppercase tracking-widest">Detalle de Operación / Pago</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Monto de la Transacción</label>
                  <div className="flex gap-2">
                    <select value={formData.currency} onChange={e => setFormData({...formData, currency: e.target.value})} className="w-24 px-3 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-950 outline-none focus:ring-2 focus:ring-slate-200">
                      <option value="RD$">RD$</option>
                      <option value="USD">USD</option>
                    </select>
                    <input type="number" value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="flex-1 px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-950 outline-none focus:ring-2 focus:ring-slate-200" placeholder="0.00" />
                  </div>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Referencia de Ticket / Serial</label>
                   <div className="flex flex-col gap-2">
                    <div className="relative">
                      <Ticket className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                      <input type="text" value={formData.ticketNumber} onChange={e => setFormData({...formData, ticketNumber: e.target.value})} className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-950 outline-none focus:ring-2 focus:ring-slate-200" placeholder="Número de Ticket" />
                    </div>
                    <input type="text" value={formData.ticketSerial} onChange={e => setFormData({...formData, ticketSerial: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-[11px] font-bold text-slate-950 outline-none focus:ring-2 focus:ring-slate-200" placeholder="Serial Alfa-Numérico del Ticket" />
                   </div>
                </div>
              </div>
            </div>
          )}

          {/* Carga de Imágenes de Cédula */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase text-slate-600 tracking-widest ml-1">Cédula Anverso</label>
              <div 
                onClick={() => frontInputRef.current?.click()}
                className={`relative h-40 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all ${formData.idFront ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300'}`}
              >
                {formData.idFront ? (
                  <div className="relative w-full h-full p-2">
                    <img src={formData.idFront} alt="Anverso" className="w-full h-full object-contain rounded-2xl" />
                    <button 
                      onClick={(e) => { e.stopPropagation(); removeImage('idFront'); }}
                      className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <ImageIcon className="w-8 h-8 text-slate-300 mb-2" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Subir Imagen</span>
                  </>
                )}
                <input type="file" ref={frontInputRef} accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'idFront')} />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[11px] font-black uppercase text-slate-600 tracking-widest ml-1">Cédula Reverso</label>
              <div 
                onClick={() => backInputRef.current?.click()}
                className={`relative h-40 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all ${formData.idBack ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300'}`}
              >
                {formData.idBack ? (
                  <div className="relative w-full h-full p-2">
                    <img src={formData.idBack} alt="Reverso" className="w-full h-full object-contain rounded-2xl" />
                    <button 
                      onClick={(e) => { e.stopPropagation(); removeImage('idBack'); }}
                      className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <ImageIcon className="w-8 h-8 text-slate-300 mb-2" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Subir Imagen</span>
                  </>
                )}
                <input type="file" ref={backInputRef} accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'idBack')} />
              </div>
            </div>
          </div>

          {isDDA && (
            <div className="p-8 bg-red-50/50 rounded-[2rem] border-2 border-red-100 space-y-6">
              <div className="flex items-center gap-3 border-b border-red-100 pb-4">
                <ShieldAlert className="w-5 h-5 text-red-600" />
                <p className="text-xs font-black text-red-700 uppercase tracking-widest">Diligencia Reforzada - Res. 217-2025</p>
              </div>
              <div className="space-y-4">
                <input type="text" value={formData.sourceOfFunds} onChange={e => setFormData({...formData, sourceOfFunds: e.target.value})} className="w-full px-5 py-4 bg-white border border-red-200 rounded-xl text-sm font-bold text-slate-950" placeholder="Origen de los Recursos" />
                <textarea rows={2} value={formData.sourceOfWealth} onChange={e => setFormData({...formData, sourceOfWealth: e.target.value})} className="w-full px-5 py-4 bg-white border border-red-200 rounded-xl text-sm font-bold text-slate-950 resize-none" placeholder="Descripción de Patrimonio / Riqueza" />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase text-slate-600 tracking-widest ml-1">Justificación Técnica del Reporte</label>
            <textarea rows={4} value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-red-600 outline-none transition-all text-sm font-bold text-slate-950 resize-none" placeholder="Criterios de cumplimiento según normativas vigentes..." />
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-end gap-4">
            <button type="button" onClick={onClose} className="w-full sm:w-auto px-8 py-4 text-[11px] font-black uppercase tracking-widest text-slate-500 hover:text-red-600 transition-colors font-bold">Cancelar</button>
            <button type="submit" className="w-full sm:w-auto flex items-center justify-center gap-3 px-12 py-4 bg-red-600 text-white text-[11px] font-black uppercase tracking-[0.25em] rounded-2xl shadow-xl shadow-red-200 hover:bg-red-700 transition-all transform active:scale-95">
              <FileDown className="w-5 h-5" /> Generar Reporte con Evidencia
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportModal;
