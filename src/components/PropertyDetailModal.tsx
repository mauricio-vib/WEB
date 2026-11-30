import React, { useState } from 'react';
import {
  X,
  MapPin,
  Ruler,
  Check,
  Calculator,
  Bookmark,
  Calendar,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Truck,
  ArrowUpRight,
  Zap,
  Flame,
  FileSpreadsheet,
} from 'lucide-react';
import { Property } from '../types';
import { SafeImage } from './SafeImage';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
  onCalculateMortgage: (property: Property) => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  onClose,
  onCalculateMortgage,
  isSaved,
  onToggleSave,
}) => {
  const [showVisitForm, setShowVisitForm] = useState(false);
  const [visitSubmitted, setVisitSubmitted] = useState(false);
  const [visitorName, setVisitorName] = useState('');
  const [visitorCompany, setVisitorCompany] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');

  if (!property) return null;

  const formatEuro = (amount: number) => {
    return new Intl.NumberFormat('ca-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(amount);
  };

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName || !visitorPhone || !visitorCompany) return;
    setVisitSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#18354d]/75 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in-95 my-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/95 hover:bg-white text-[#254E70] shadow-sm transition-colors"
          aria-label="Tancar finestra de detall"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Image Banner */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[#254E70] overflow-hidden">
          <SafeImage
            src={property.image}
            alt={property.title}
            fallbackTitle={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#18354d]/95 via-[#254E70]/40 to-transparent" />

          {/* Type tag on image */}
          <div className="absolute top-4 left-4 bg-[#C33C54] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
            {property.type === 'magatzem' && 'Plataforma Logística / Magatzem'}
            {property.type === 'parcela' && 'Parcel·la Industrial Finalista'}
          </div>

          <div className="absolute bottom-4 left-4 right-4 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-sky-200 font-semibold mb-1">
                <MapPin className="w-3.5 h-3.5 text-[#C33C54]" />
                <span>{property.neighborhood} · {property.address}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white line-clamp-2">
                {property.title}
              </h2>
            </div>
            <div className="text-left sm:text-right shrink-0">
              <span className="text-[11px] text-sky-200 uppercase block">Preu de Venda</span>
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white tabular-nums">
                {formatEuro(property.price)}
              </span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Action Bar (Top) */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-50 border border-[#37718E]/20 rounded-xl">
            <div className="flex items-center gap-4 text-xs text-slate-600">
              <span className="font-semibold text-[#254E70]">Ref. Cadastral Industrial:</span>
              <span className="font-mono text-[#37718E] font-semibold">{property.cadastralRef || '4390088ZAL0012'}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onToggleSave(property.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors flex items-center gap-1.5 ${
                  isSaved
                    ? 'bg-[#C33C54]/10 text-[#C33C54] border-[#C33C54]/30'
                    : 'bg-white text-[#254E70] border-[#37718E]/25 hover:bg-[#37718E]/5'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{isSaved ? 'Afegit al Dossier' : 'Guardar per a Dossier'}</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onCalculateMortgage(property);
                }}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#C33C54] hover:bg-[#a93247] rounded-lg transition-colors flex items-center gap-1.5"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Simular Leasing / Finançament Empresarial</span>
              </button>
            </div>
          </div>

          {/* Technical Specs Strip for Industry & Logistics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-[#37718E]/10 border border-[#37718E]/20 rounded-xl text-center">
            <div>
              <span className="text-[11px] text-[#37718E] font-semibold uppercase block">Superfície</span>
              <span className="text-base font-extrabold text-[#254E70] font-mono tabular-nums">
                {property.surface.toLocaleString('ca-ES')} m²
              </span>
            </div>
            {property.loadingDocks !== undefined ? (
              <div>
                <span className="text-[11px] text-[#37718E] font-semibold uppercase block">Molls de Càrrega</span>
                <span className="text-base font-extrabold text-[#254E70] font-mono tabular-nums">
                  {property.loadingDocks} molls TIR
                </span>
              </div>
            ) : property.plotSurface !== undefined ? (
              <div>
                <span className="text-[11px] text-[#37718E] font-semibold uppercase block">Parcel·la Total</span>
                <span className="text-base font-extrabold text-[#254E70] font-mono tabular-nums">
                  {property.plotSurface.toLocaleString('ca-ES')} m²
                </span>
              </div>
            ) : (
              <div>
                <span className="text-[11px] text-[#37718E] font-semibold uppercase block">Qualificació POUM</span>
                <span className="text-xs font-bold text-[#254E70]">Industrial Clau 14b</span>
              </div>
            )}
            {property.clearHeight !== undefined ? (
              <div>
                <span className="text-[11px] text-[#37718E] font-semibold uppercase block">Alçada Lliure</span>
                <span className="text-base font-extrabold text-[#254E70] font-mono tabular-nums">
                  {property.clearHeight} metres
                </span>
              </div>
            ) : (
              <div>
                <span className="text-[11px] text-[#37718E] font-semibold uppercase block">Edificabilitat</span>
                <span className="text-xs font-bold text-[#254E70]">0,70 m²st/m²s</span>
              </div>
            )}
            <div>
              <span className="text-[11px] text-[#37718E] font-semibold uppercase block">Eficiència / CEE</span>
              <span className="text-base font-extrabold text-[#C33C54] font-mono">
                {property.energyRating}
              </span>
            </div>
          </div>

          {/* Detailed Industrial Specs */}
          {(property.powerCapacity || property.fireProtection || property.maneuverYard) && (
            <div className="bg-slate-50 p-4 rounded-xl border border-[#37718E]/20 text-xs space-y-2">
              <div className="text-xs font-bold text-[#254E70] uppercase">Especificacions Tècniques Industrials</div>
              {property.powerCapacity && (
                <div className="flex items-center gap-2 text-slate-700">
                  <Zap className="w-4 h-4 text-[#37718E] shrink-0" />
                  <span><strong>Potència elèctrica:</strong> {property.powerCapacity}</span>
                </div>
              )}
              {property.fireProtection && (
                <div className="flex items-center gap-2 text-slate-700">
                  <Flame className="w-4 h-4 text-[#C33C54] shrink-0" />
                  <span><strong>Protecció Contra Incendis (PCI):</strong> {property.fireProtection}</span>
                </div>
              )}
              {property.maneuverYard && (
                <div className="flex items-center gap-2 text-slate-700">
                  <Truck className="w-4 h-4 text-[#254E70] shrink-0" />
                  <span><strong>Pati de maniobres perimetral:</strong> {property.maneuverYard.toLocaleString('ca-ES')} m² per a combois de 40t</span>
                </div>
              )}
            </div>
          )}

          {/* Description */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#254E70] mb-2">
              Memòria Descriptiva de l'Actiu
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              {property.description}
            </p>
          </div>

          {/* Features Checklist */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#254E70] mb-3">
              Avantatges Operatius & Dotacions
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {property.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200/70">
                  <Check className="w-4 h-4 text-[#C33C54] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Urbanistic & Foreign Trade Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 border border-[#37718E]/20 rounded-xl">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#254E70] uppercase mb-1">
                <ShieldCheck className="w-4 h-4 text-[#37718E]" />
                <span>Qualificació Urbanística (POUM Tarragona)</span>
              </div>
              <p className="text-xs text-slate-600">
                {property.urbanisticStatus || 'Sòl urbà industrial consolidat amb llicència ambiental immediata.'}
              </p>
            </div>

            <div className="p-4 bg-[#37718E]/10 border border-[#37718E]/25 rounded-xl">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#254E70] uppercase mb-1">
                <Building2 className="w-4 h-4 text-[#C33C54]" />
                <span>Logística Internacional & Port de Tarragona</span>
              </div>
              <p className="text-xs text-[#254E70]/90">
                {property.customsLogisticsAdvantage || 'Connexió multimodal ferroviària i despatx duaner àgil.'}
              </p>
            </div>
          </div>

          {/* Visit Booking Section */}
          <div className="pt-4 border-t border-slate-200">
            {!showVisitForm && !visitSubmitted && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-50 rounded-xl border border-[#37718E]/20">
                <div>
                  <h4 className="text-sm font-bold text-[#254E70]">Vols visitar aquesta nau o parcel·la a Tarragona?</h4>
                  <p className="text-xs text-slate-500">Un enginyer industrial i consultor logístic de Pisoteca t’acompanyarà a l'emplaçament.</p>
                </div>
                <button
                  onClick={() => setShowVisitForm(true)}
                  className="px-5 py-2.5 text-xs font-bold text-white bg-[#C33C54] hover:bg-[#a93247] rounded-lg transition-colors whitespace-nowrap"
                >
                  Concertar Visita Tècnica
                </button>
              </div>
            )}

            {showVisitForm && !visitSubmitted && (
              <form onSubmit={handleVisitSubmit} className="p-4 bg-slate-50 rounded-xl border border-[#37718E]/20 space-y-3">
                <h4 className="text-xs font-bold uppercase text-[#254E70]">
                  Sol·licitud de Visita Tècnica per a Empreses
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Nom i Càrrec *</label>
                    <input
                      type="text"
                      required
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      placeholder="p. ex. Carles Font (Director Operacions)"
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Empresa / Raó Social *</label>
                    <input
                      type="text"
                      required
                      value={visitorCompany}
                      onChange={(e) => setVisitorCompany(e.target.value)}
                      placeholder="Nom de la companyia"
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Telèfon de Contacte *</label>
                    <input
                      type="tel"
                      required
                      value={visitorPhone}
                      onChange={(e) => setVisitorPhone(e.target.value)}
                      placeholder="+34 600 000 000"
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">Franja Horària Preferida</label>
                    <input
                      type="text"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      placeholder="Ex. Dimarts matí o dijous tarda"
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowVisitForm(false)}
                    className="px-3 py-1.5 text-xs text-slate-600 hover:text-[#254E70]"
                  >
                    Cancel·lar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 text-xs font-semibold text-white bg-[#C33C54] hover:bg-[#a93247] rounded-lg"
                  >
                    Confirmar Visita Tècnica
                  </button>
                </div>
              </form>
            )}

            {visitSubmitted && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-1">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto mb-1" />
                <h4 className="text-xs font-bold text-emerald-900">Visita Tècnica Programada</h4>
                <p className="text-xs text-emerald-800">
                  Gràcies {visitorName} ({visitorCompany}). El nostre departament de sòl industrial i enginyeria es posarà en contacte amb tu al {visitorPhone} amb el dossier d'urbanisme preparat.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
