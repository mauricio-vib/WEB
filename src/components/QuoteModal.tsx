import React, { useState } from 'react';
import { X, Send, CheckCircle2, Factory, ArrowRight, Anchor } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceTitle?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceTitle,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [operationType, setOperationType] = useState('magatzem_logistic');
  const [budgetRange, setBudgetRange] = useState('1M-3M');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [quoteCode, setQuoteCode] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !company || !email) return;
    const generatedCode = `COT-IND-${Math.floor(10000 + Math.random() * 90000)}`;
    setQuoteCode(generatedCode);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setCompany('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18354d]/75 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-[#254E70] transition-colors"
          aria-label="Tancar cotitzador"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 bg-[#37718E]/15 text-[#37718E] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#254E70]">
              Sol·licitud de Cotització Industrial Rebuda
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
              El nostre equip especialista en venda de magatzems i sòl industrial a Tarragona està preparant la valoració d’adquisició per a la teva empresa.
            </p>
            <div className="p-3 bg-slate-50 border border-[#37718E]/25 rounded-lg max-w-xs mx-auto text-xs font-mono text-slate-700">
              <span className="text-[#37718E] block text-[11px]">Identificador de Cotització:</span>
              <strong className="text-[#C33C54] text-sm">{quoteCode}</strong>
            </div>
            <div className="pt-3">
              <button
                onClick={handleReset}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#254E70] rounded-lg hover:bg-[#1b3a54]"
              >
                Tancar Finestra
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#C33C54] uppercase tracking-wider mb-1">
              <Factory className="w-4 h-4" />
              <span>Pisoteca Tarragona · Expansió Industrial & Logística</span>
            </div>

            <h3 className="text-2xl font-extrabold text-[#254E70] tracking-tight">
              Demanar Cotització d’Implantació
            </h3>
            <p className="text-xs text-slate-500">
              {preselectedServiceTitle
                ? `Cotització per a: ${preselectedServiceTitle}`
                : 'Detalla el projecte d’expansió de la teva empresa per rebre un estudi de costos i opcions d’emplaçament a Tarragona.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-[#254E70] mb-1">Nom i Cognoms *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="p. ex. Marc Rovira"
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#37718E] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#254E70] mb-1">Empresa / Raó Social *</label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Nom de la companyia"
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#37718E] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#254E70] mb-1">Correu Corporatiu *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="marc@empresa.com"
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#37718E] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#254E70] mb-1">Rang d'Inversió Previst</label>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-[#37718E] focus:outline-none"
                >
                  <option value="500k-1M">500.000 € – 1.000.000 €</option>
                  <option value="1M-3M">1.000.000 € – 3.000.000 €</option>
                  <option value="3M-6M">3.000.000 € – 6.000.000 €</option>
                  <option value="mes-de-6M">Més de 6.000.000 € (Macro-plataforma)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#254E70] mb-1">Tipus d’Operació Industrial</label>
              <select
                value={operationType}
                onChange={(e) => setOperationType(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-[#37718E] focus:outline-none"
              >
                <option value="magatzem_logistic">Compra de Magatzem Logístic Cross-Docking (ZAL Port)</option>
                <option value="parcela_industrial">Compra de Parcel·la Industrial Finalista per Edificar</option>
                <option value="magatzem_constanti">Compra de Magatzem Logístic Polivalent (Constantí)</option>
                <option value="parcela_francoli">Compra de Parcel·la Logística Urbana (Polígon Francolí)</option>
                <option value="leasing">Estructuració de Leasing Immobiliari per a Compra</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#254E70] mb-1">Observacions & Requeriments Tècnics</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Indica alçada lliure mínima, nombre de molls, potència en kW o terminis d'implantació desitjats..."
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:ring-2 focus:ring-[#37718E] focus:outline-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-[#254E70]"
              >
                Cancel·lar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-bold text-white bg-[#C33C54] hover:bg-[#a93247] rounded-lg shadow-sm flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Rebre Cotització Formal</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
