import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, ArrowRight, Building2 } from 'lucide-react';

interface PreapprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    propertyTitle: string;
    propertyPrice: number;
    downPayment: number;
    loanAmount: number;
    monthlyPayment: number;
    years: number;
    interestRate: number;
  } | null;
}

export const PreapprovalModal: React.FC<PreapprovalModalProps> = ({
  isOpen,
  onClose,
  data,
}) => {
  const [applicantName, setApplicantName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companyCif, setCompanyCif] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [annualTurnover, setAnnualTurnover] = useState('2.500.000');
  const [submitted, setSubmitted] = useState(false);
  const [preapprovalCode, setPreapprovalCode] = useState('');

  if (!isOpen || !data) return null;

  const formatEuro = (amount: number) => {
    return new Intl.NumberFormat('ca-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(amount);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !companyName || !applicantEmail || !applicantPhone) return;
    const code = `LEAS-TGN-${Math.floor(1000 + Math.random() * 9000)}`;
    setPreapprovalCode(code);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18354d]/75 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-[#254E70] transition-colors"
          aria-label="Tancar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 bg-[#37718E]/15 text-[#37718E] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#254E70]">
              Estudi de Leasing i Finançament Validat Fictíciament
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
              L'operació per a {companyName} (quota mensual estimada de {formatEuro(data.monthlyPayment)}/mes) compleix els paràmetres de cobertura del deute sobre EBITDA.
            </p>
            <div className="p-3 bg-slate-50 border border-[#37718E]/25 rounded-lg max-w-xs mx-auto text-xs font-mono text-slate-700">
              <span className="text-[#37718E] block text-[11px]">Número d’Expedient Corporatiu:</span>
              <strong className="text-[#C33C54] text-sm">{preapprovalCode}</strong>
            </div>
            <div className="pt-2">
              <button
                onClick={handleReset}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#254E70] rounded-lg hover:bg-[#1b3a54]"
              >
                Tancar Estudi
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C33C54] uppercase tracking-wider mb-1">
              <Building2 className="w-4 h-4" />
              <span>Finançament Corporatiu & Leasing Pisoteca</span>
            </div>

            <h3 className="text-2xl font-extrabold text-[#254E70] tracking-tight">
              Pre-Aprovació de Finançament Empresarial
            </h3>

            {/* Simulation Recap */}
            <div className="p-3 bg-[#37718E]/10 rounded-xl border border-[#37718E]/25 text-xs space-y-1">
              <div className="flex justify-between font-semibold text-[#254E70]">
                <span>Actiu industrial:</span>
                <span className="truncate max-w-[200px] text-right">{data.propertyTitle}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Preu d’adquisició:</span>
                <span className="font-mono text-[#254E70]">{formatEuro(data.propertyPrice)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Import a finançar ({data.years} anys):</span>
                <span className="font-mono text-[#254E70]">{formatEuro(data.loanAmount)}</span>
              </div>
              <div className="flex justify-between font-bold text-[#C33C54] pt-1 border-t border-[#37718E]/20">
                <span>Quota mensual deduïble:</span>
                <span className="font-mono text-sm">{formatEuro(data.monthlyPayment)} / mes</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#254E70] mb-1">Empresa / Raó Social *</label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Nom SL / SA"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#254E70] mb-1">NIF / CIF</label>
                  <input
                    type="text"
                    value={companyCif}
                    onChange={(e) => setCompanyCif(e.target.value)}
                    placeholder="B-43000000"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#254E70] mb-1">Persona de Contacte (CEO / CFO) *</label>
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Nom, cognoms i càrrec"
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#254E70] mb-1">Correu Corporatiu *</label>
                  <input
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="direccio@empresa.com"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#254E70] mb-1">Telèfon Directe *</label>
                  <input
                    type="tel"
                    required
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    placeholder="+34 600 000 000"
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#254E70] mb-1">Facturació Anual Estimada (€/any)</label>
                <input
                  type="text"
                  value={annualTurnover}
                  onChange={(e) => setAnnualTurnover(e.target.value)}
                  placeholder="Ex. 3.000.000 €"
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                />
              </div>
            </div>

            <div className="pt-3 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-[#254E70]"
              >
                Cancel·lar
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-bold text-white bg-[#C33C54] hover:bg-[#a93247] rounded-lg shadow-sm"
              >
                Validar Estudi Empresarial
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
