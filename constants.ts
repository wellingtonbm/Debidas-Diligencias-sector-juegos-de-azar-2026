
import { DDTypeInfo, RiskLevel } from './types';

export const DUE_DILIGENCE_TYPES: DDTypeInfo[] = [
  {
    id: 'dds',
    name: 'Debida Diligencia Simplificada (DDS)',
    icon: 'ShieldCheck',
    color: '#10B981',
    risk: RiskLevel.BAJO,
    minThreshold: 'N/A (Riesgo Bajo)',
    description: 'Procedimientos básicos según Ley 155-17, Res. 217-2025 y Guía UAF 2026.',
    cases: [
      { label: 'Puntos de venta transparentes', explanation: 'Relaciones con subagentes con flujo de efectivo coherente y procedencia clara del negocio.' },
      { label: 'Operaciones de bajo monto', explanation: 'Transacciones que no superan umbrales y son coherentes con el perfil socioeconómico.' }
    ],
    controls: ['Identificación básica', 'Cotejo en listas internas', 'Validación de identidad'],
    documents: ['Cédula/Pasaporte', 'RNC']
  },
  {
    id: 'dde',
    name: 'Debida Diligencia Estándar (DDE)',
    icon: 'Shield',
    color: '#3B82F6',
    risk: RiskLevel.MEDIO,
    minThreshold: '> USD $0 (Vinculación)',
    description: 'Mínimo obligatorio conforme a Ley 155-17, Res. 217-2025 y Guía UAF 2026.',
    cases: [
      { label: 'Clientes habituales', explanation: 'Usuarios recurrentes de los servicios de La Primera sin señales de alerta.' },
      { label: 'Estructuras societarias simples', explanation: 'Personas jurídicas con beneficiarios finales claramente identificables.' }
    ],
    controls: ['ID completa', 'Identificación BF ≥ 20%', 'Entrevista de vinculación'],
    documents: ['ID Oficial', 'Registro Mercantil', 'Certificación RNC']
  },
  {
    id: 'dda',
    name: 'Debida Diligencia Ampliada (DDA)',
    icon: 'ShieldAlert',
    color: '#EF4444',
    risk: RiskLevel.ALTO,
    minThreshold: '≥ USD $10,000',
    description: 'Medidas reforzadas bajo Ley 155-17, Res. 217-2025 y Guía UAF 2026.',
    cases: [
      { label: 'Transacciones inusuales', explanation: 'Operaciones que rompen el patrón histórico o carecen de lógica económica.' },
      { label: 'Jurisdicciones de alto riesgo', explanation: 'Relaciones con personas o capitales de países listados por el GAFI.' }
    ],
    controls: ['Origen de fondos y riqueza', 'Aprobación Alta Gerencia', 'Monitoreo intensivo'],
    documents: ['Estados Financieros', 'Soportes de origen de fondos']
  },
  {
    id: 'pep',
    name: 'Debida Diligencia PEP',
    icon: 'UserCheck',
    color: '#DC2626',
    risk: RiskLevel.ALTO,
    minThreshold: 'Mandatorio (Todo Monto)',
    description: 'Tratamiento especial para PEP según Ley 155-17, Res. 217-2025 y Guía UAF 2026.',
    cases: [
      { label: 'Funcionarios y Ex-funcionarios', explanation: 'Personas en cargos públicos o que hayan cesado hace menos de 3 años.' },
      { label: 'Familiares de PEP', explanation: 'Parentesco hasta el segundo grado de consanguinidad o afinidad.' }
    ],
    controls: ['Autorización Gerencia General', 'Búsqueda en fuentes oficiales', 'Monitoreo trimestral'],
    documents: ['Declaración Jurada PEP', 'Sustento patrimonial']
  },
  {
    id: 'threshold',
    name: 'Umbral Sectorial (Premios)',
    icon: 'DollarSign',
    color: '#F59E0B',
    risk: RiskLevel.TRANSACCIONAL,
    minThreshold: '≥ USD $1,000 (RGP)',
    description: 'Control de montos bajo Res. 217-2025 y Guía UAF 2026.',
    cases: [
      { label: 'Premios ≥ USD $1,000', explanation: 'Registro obligatorio en el Registro de Ganadores de Premios (RGP).' },
      { label: 'Operaciones ≥ USD $3,000', explanation: 'Exigencia de documentación sobre el origen de los recursos utilizados.' }
    ],
    controls: ['Registro RGP', 'Copia de Billete/Ticket', 'Firma de recibo oficial'],
    documents: ['ID del ganador', 'Billete Premiado']
  },
  {
    id: 'bf',
    name: 'Beneficiario Final (BF)',
    icon: 'Users',
    color: '#06B6D4',
    risk: RiskLevel.ESTRUCTURAL,
    minThreshold: 'Titularidad ≥ 20%',
    description: 'Control de titularidad real bajo Ley 155-17 y Guía UAF 2026.',
    cases: [
      { label: 'Cadenas de propiedad', explanation: 'Estructuras con múltiples niveles de empresas hasta llegar a la persona física.' },
      { label: 'Control por otros medios', explanation: 'Personas que ejercen el control efectivo sin tener la mayoría accionaria.' }
    ],
    controls: ['Validación BF ≥ 20%', 'Análisis de control efectivo', 'Cotejo Registro Mercantil'],
    documents: ['Nómina de accionistas', 'Estatutos sociales']
  },
  {
    id: 'monitoring',
    name: 'Debida Diligencia Continua',
    icon: 'Activity',
    color: '#8B5CF6',
    risk: RiskLevel.CONTINUO,
    minThreshold: 'Perfil Transaccional',
    description: 'Supervisión constante bajo Res. 217-2025 y Guía UAF 2026.',
    cases: [
      { label: 'Alertas de Monitoreo', explanation: 'Seguimiento ante cambios bruscos en el perfil transaccional del cliente.' },
      { label: 'Actualización anual', explanation: 'Revisión y actualización de expedientes según nivel de riesgo.' }
    ],
    controls: ['Revisión de alertas', 'Actualización de datos', 'Análisis de coherencia'],
    documents: ['Reportes de monitoreo', 'Entrevistas de actualización']
  },
  {
    id: 'partners',
    name: 'Debida Diligencia Socios',
    icon: 'Handshake',
    color: '#991B1B',
    risk: RiskLevel.ALTO,
    minThreshold: 'Ingreso / Aumento Capital',
    description: 'Evaluación de socios y accionistas bajo Ley 155-17, Res. 217-2025 y Guía UAF 2026.',
    cases: [
      { label: 'Ingreso de nuevos socios', explanation: 'Evaluación obligatoria previa a la transferencia de acciones o aportes de capital.' },
      { label: 'Aumento de capital', explanation: 'Verificación del origen lícito de los fondos aportados para el crecimiento del negocio.' }
    ],
    controls: ['Debida diligencia de integridad', 'Validación origen de riqueza', 'Cotejo en listas sancionatorias'],
    documents: ['Acta de asamblea', 'Soportes de patrimonio', 'Copia de ID']
  },
  {
    id: 'suppliers',
    name: 'DD Suplidores de Servicios',
    icon: 'Truck',
    color: '#4B5563',
    risk: RiskLevel.MEDIO,
    minThreshold: 'Servicio Crítico/Recurrente',
    description: 'Gestión de riesgos en la cadena de suministro conforme a Guía UAF 2026.',
    cases: [
      { label: 'Proveedores recurrentes', explanation: 'Empresas o personas físicas que prestan servicios logísticos o técnicos a las bancas.' },
      { label: 'Proveedores de tecnología', explanation: 'Suplidores de software y equipos para juegos de azar y procesamiento de datos.' }
    ],
    controls: ['Verificación de existencia real', 'Validación de RNC operativo', 'Análisis reputacional'],
    documents: ['Registro Mercantil', 'Certificación de cumplimiento fiscal', 'Contrato de servicios']
  }
];
