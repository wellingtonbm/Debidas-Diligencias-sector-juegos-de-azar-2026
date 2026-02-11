
export enum RiskLevel {
  BAJO = 'BAJO',
  MEDIO = 'MEDIO',
  ALTO = 'ALTO',
  CONTINUO = 'CONTINUO',
  TRANSACCIONAL = 'TRANSACCIONAL',
  ESTRUCTURAL = 'ESTRUCTURAL'
}

export enum PersonType {
  FISICA = 'Persona Física',
  JURIDICA = 'Persona Jurídica'
}

export interface DDCase {
  label: string;
  explanation: string;
}

export interface DDTypeInfo {
  id: string;
  name: string;
  icon: string;
  color: string;
  risk: RiskLevel;
  minThreshold: string;
  cases: DDCase[];
  controls: string[];
  documents: string[];
  description: string;
}

export interface ClientData {
  name: string;
  type: PersonType;
  idNumber: string;
  linkDate: string;
  reason: string;
  sourceOfFunds?: string;
  sourceOfWealth?: string;
  amount?: string;
  currency?: string;
  ticketNumber?: string;
  ticketSerial?: string;
  pepPosition?: string;
  ownershipPercent?: string;
  dollarRateUsed?: string;
  idFront?: string; // base64
  idBack?: string;  // base64
}

export interface GeneratedReport {
  id: string;
  clientData: ClientData;
  ddTypeInfo: DDTypeInfo;
  date: string;
}
