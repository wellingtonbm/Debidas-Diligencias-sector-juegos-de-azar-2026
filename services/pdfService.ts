
import { jsPDF } from 'jspdf';
import { DDTypeInfo, ClientData, RiskLevel } from '../types';

/**
 * Convierte una URL de imagen a Base64 para asegurar que jsPDF la incluya correctamente.
 * Se utilizan los enlaces directos de i.imgur.com para asegurar compatibilidad.
 */
const getBase64ImageFromURL = (url: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.setAttribute('crossOrigin', 'anonymous');
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0);
      const dataURL = canvas.toDataURL('image/png');
      resolve(dataURL);
    };
    img.onerror = error => reject(error);
    img.src = url;
  });
};

export const generateDDPdf = async (ddInfo: DDTypeInfo, client: ClientData) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  
  // Color Rojo Institucional exacto de la marca (aprox #ED1C24)
  const brandRed = [237, 28, 36]; 
  
  // Header Background (Franja Superior Corporativa)
  doc.setFillColor(brandRed[0], brandRed[1], brandRed[2]);
  doc.rect(0, 0, pageWidth, 48, 'F');
  
  // Carga de Logos (Empresa y Marca)
  try {
    // Usamos enlaces directos de i.imgur.com
    const logoUD = await getBase64ImageFromURL('https://i.imgur.com/pRPjQ6A.png');
    const logoPrimera = await getBase64ImageFromURL('https://i.imgur.com/CfjUGCY.png');
    
    // Posicionamiento de Logos
    doc.addImage(logoUD, 'PNG', 15, 10, 38, 18);
    doc.addImage(logoPrimera, 'PNG', pageWidth - 55, 10, 40, 20);
  } catch (e) {
    console.warn("No se pudieron cargar los logos en el PDF debido a restricciones de red. Continuando sin ellos.");
  }

  // Título Principal en Encabezado
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('UD GROUP DOMINICANA S.R.L.', pageWidth / 2, 28, { align: 'center' });
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('SISTEMA DE CUMPLIMIENTO PREVENCIÓN LAFT - USO OFICIAL', pageWidth / 2, 35, { align: 'center' });
  doc.setFontSize(7);
  doc.text('MARCO LEGAL: LEY 155-17 | RESOLUCIÓN 217-2025 DCJA | GUÍA UAF 2026', pageWidth / 2, 41, { align: 'center' });

  // Cuerpo del Documento
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(`CERTIFICACIÓN DE ${ddInfo.name.toUpperCase()}`, 15, 62);
  doc.line(15, 65, pageWidth - 15, 65);

  // Información de Riesgo y Umbral
  doc.setFontSize(9);
  doc.text(`NIVEL DE RIESGO: ${ddInfo.risk}`, 15, 72);
  doc.text(`UMBRAL NORMATIVO: ${ddInfo.minThreshold}`, pageWidth - 15, 72, { align: 'right' });

  // Sección 1: Datos del Sujeto
  doc.setFillColor(245, 245, 245);
  doc.rect(15, 80, pageWidth - 30, 8, 'F');
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('1. IDENTIFICACIÓN DEL SUJETO EVALUADO', 18, 86);

  doc.setFont('helvetica', 'normal');
  doc.text(`Sujeto / Razón Social: ${client.name}`, 15, 98);
  doc.text(`Documento (Cédula/RNC): ${client.idNumber}`, 15, 105);
  doc.text(`Personería: ${client.type}`, 15, 112);
  doc.text(`Fecha de Reporte: ${client.linkDate}`, pageWidth - 15, 98, { align: 'right' });

  // Sección 2: Transacciones y Tasa
  doc.setFillColor(245, 245, 245);
  doc.rect(15, 122, pageWidth - 30, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.text('2. INFORMACIÓN FINANCIERA Y TRANSACCIONAL', 18, 128);

  doc.setFont('helvetica', 'normal');
  let y = 140;
  
  if (client.amount) {
    const rateStr = ddInfo.description.includes('Tasa Banreservas') ? ddInfo.description.split('RD$ ')[1] : (client.dollarRateUsed || '60.40');
    const rate = parseFloat(rateStr);
    
    let amountFormatted = '';
    if (client.currency === 'USD') {
        const amountRD = (parseFloat(client.amount) * rate).toLocaleString('en-US', { minimumFractionDigits: 2 });
        amountFormatted = `USD $${parseFloat(client.amount).toLocaleString()} (Equivalente: RD$ ${amountRD})`;
    } else {
        const amountUSD = (parseFloat(client.amount) / rate).toLocaleString('en-US', { minimumFractionDigits: 2 });
        amountFormatted = `RD$ ${parseFloat(client.amount).toLocaleString()} (Equivalente: USD $${amountUSD})`;
    }
    
    doc.setFont('helvetica', 'bold');
    doc.text(`Monto de la Operación: ${amountFormatted}`, 15, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(`Referencia Tasa Banreservas aplicada: RD$ ${rateStr}`, pageWidth - 15, y, { align: 'right' });
    y += 10;
  }

  // Datos de Ticket y Serial
  if (client.ticketNumber || client.ticketSerial) {
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('Evidencia de Jugada / Premio:', 15, y);
    doc.setFont('helvetica', 'normal');
    doc.text(`No. Ticket: ${client.ticketNumber || 'NO DISPONIBLE'}`, 75, y);
    doc.text(`Serial: ${client.ticketSerial || 'NO DISPONIBLE'}`, 130, y);
    y += 10;
  }

  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Justificación y Fundamento Técnico:', 15, y);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  const justificationText = client.reason || `Este reporte ha sido generado bajo los lineamientos de la Ley 155-17 y la Resolución 217-2025 de la Dirección de Casinos y Juegos de Azar, cumpliendo con los estándares de debida diligencia de UD GROUP DOMINICANA S.R.L.`;
  doc.text(doc.splitTextToSize(justificationText, pageWidth - 30), 15, y + 6);
  y += 28;

  // Sección 3: Controles Ejecutados
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('3. LISTA DE CONTROLES VERIFICADOS:', 15, y);
  y += 6;
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  ddInfo.controls.forEach(control => {
    doc.text(`[VERIFICADO] ${control}`, 20, y);
    y += 5;
  });
  y += 8;

  // Sección 4: Diligencia Reforzada (DDA/PEP)
  if (client.sourceOfFunds || client.pepPosition) {
    doc.setFillColor(brandRed[0], brandRed[1], brandRed[2]);
    doc.rect(15, y, pageWidth - 30, 8, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.text('4. DILIGENCIA AMPLIADA Y REFORZADA', 18, y + 6);
    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'normal');
    y += 15;

    if (client.sourceOfFunds) {
      doc.text(`Origen de Fondos: ${client.sourceOfFunds}`, 15, y);
      y += 7;
    }
    if (client.pepPosition) {
      doc.text(`Cargo / Relación PEP: ${client.pepPosition}`, 15, y);
      y += 7;
    }
    y += 5;
  }

  // Pie de página y firmas
  const footerY = pageHeight - 40;
  doc.setFontSize(7);
  doc.setTextColor(150, 150, 150);
  doc.text('Certificación generada electrónicamente por el sistema de gestión de cumplimiento de UD GROUP DOMINICANA S.R.L. Administrador de La Primera.', pageWidth / 2, footerY + 28, { align: 'center' });

  doc.setTextColor(30, 41, 59);
  doc.setFontSize(9);
  doc.line(20, footerY - 5, 85, footerY - 5);
  doc.text('Oficial de Cumplimiento / Analista', 20, footerY);
  
  doc.line(pageWidth - 85, footerY - 5, pageWidth - 20, footerY - 5);
  doc.text('Visto Bueno - Gerencia Operativa', pageWidth - 85, footerY);

  // ANEXO: DOCUMENTACIÓN DE IDENTIDAD
  if (client.idFront || client.idBack) {
    doc.addPage();
    doc.setFillColor(brandRed[0], brandRed[1], brandRed[2]);
    doc.rect(0, 0, pageWidth, 22, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('ANEXO: EVIDENCIA DOCUMENTAL (ID)', 15, 14);

    let imgY = 35;
    if (client.idFront) {
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(10);
      doc.text('ANVERSO DEL DOCUMENTO CARGADO:', 15, imgY - 5);
      doc.addImage(client.idFront, 'JPEG', 15, imgY, pageWidth - 30, 100, undefined, 'FAST');
      imgY += 115;
    }
    if (client.idBack) {
      if (imgY > pageHeight - 110) { doc.addPage(); imgY = 25; }
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(10);
      doc.text('REVERSO DEL DOCUMENTO CARGADO:', 15, imgY - 5);
      doc.addImage(client.idBack, 'JPEG', 15, imgY, pageWidth - 30, 100, undefined, 'FAST');
    }
  }

  const cleanName = client.name.replace(/[^a-z0-9]/gi, '_').toUpperCase();
  const filename = `UD_CERT_DD_${ddInfo.id.toUpperCase()}_${cleanName}.pdf`;
  doc.save(filename);
  return filename;
};
