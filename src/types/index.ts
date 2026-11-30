export type PropertyType = 'magatzem' | 'parcela';

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  price: number;
  location: string;
  neighborhood: string; // Polígon o Zona: ZAL Port Tarragona, Polígon Riu Clar, Polígon Francolí, Constantí, Eix A-7 / AP-7
  address: string;
  surface: number; // m2 construïts o de sòl
  plotSurface?: number; // m2 de parcel·la si és nau
  loadingDocks?: number; // molls de càrrega per a tràilers
  clearHeight?: number; // alçada lliure en metres
  powerCapacity?: string; // potència elèctrica contractada / disponible
  fireProtection?: string; // sistema PCI (ruixadors ESFR, BIEs, detectors)
  maneuverYard?: number; // pati de maniobres m2
  energyRating: string;
  tag: string;
  description: string;
  image: string;
  features: string[];
  cadastralRef?: string;
  urbanisticStatus?: string;
  customsLogisticsAdvantage?: string;
  mapCoords?: {
    x: number; // percentage 0-100 on Tarragona hub map
    y: number; // percentage 0-100 on Tarragona hub map
    gps: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: string;
  author: string;
}

export interface TechnicalSpecRow {
  parameter: string;
  value: string;
  normative?: string;
}

export interface ServiceCard {
  id: string;
  internalRef: string;
  technicalCode: string;
  categoryTag: string;
  assetFilterType: PropertyType;
  title: string;
  definition: string;
  image: string;
  keySpecs: TechnicalSpecRow[];
  deliverables: string[];
  applicableNorms: string;
}

export interface CorporateFinancingCalculation {
  assetPrice: number;
  downPayment: number;
  loanAmount: number;
  years: number;
  annualInterestRate: number;
  financingType: 'hipoteca_societats' | 'leasing_immobiliari';
  monthlyPayment: number;
  totalPaid: number;
  totalInterest: number;
  itpOrAjd: number;
  notaryAndRegistryFees: number;
  totalInitialCashRequired: number;
  taxDeductibleYearly: number; // estalvi fiscal Impost de Societats (25%)
}
