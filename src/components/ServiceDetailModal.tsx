import React from 'react';
import { X, FileCheck2, Shield, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ServiceCard } from '../types';
import { SafeImage } from './SafeImage';

interface ServiceDetailModalProps {
  service: ServiceCard | null;
  onClose: () => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onRequestQuote,
}) => {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18354d]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
        {/* Top Image Banner */}
        <div className="relative h-56 bg-[#254E70]">
          <SafeImage
            src={service.image}
            alt={service.title}
            fallbackTitle={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1b3a54]/95 via-[#254E70]/40 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Tancar fitxa tècnica"
            className="absolute top-4 right-4 p-2 bg-[#254E70]/85 hover:bg-[#254E70] text-white rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 bg-[#37718E] text-white text-[11px] font-mono font-bold rounded">
                {service.internalRef}
              </span>
              <span className="text-[11px] font-mono text-sky-100">
                {service.technicalCode}
              </span>
            </div>
            <h3 id="service-modal-title" className="text-xl sm:text-2xl font-extrabold text-white">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#C33C54] mb-1.5">
              {service.categoryTag}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {service.definition}
            </p>
          </div>

          {/* Technical Specs Table */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#254E70] mb-3 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-[#C33C54]" />
              <span>Especificacions Tècniques i Normativa Aplicable</span>
            </h4>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#254E70]/5 border-b border-slate-200 text-[#254E70] uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-2.5 px-4 font-bold">Paràmetre Tècnic</th>
                    <th className="py-2.5 px-4 font-bold">Valor / Capacitat</th>
                    <th className="py-2.5 px-4 font-bold">Normativa / Estàndard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {service.keySpecs.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 font-medium text-slate-700">{row.parameter}</td>
                      <td className="py-2.5 px-4 font-mono font-semibold text-[#254E70]">{row.value}</td>
                      <td className="py-2.5 px-4 text-slate-500">{row.normative || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Deliverables */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#254E70] mb-2.5">
                Documentació Lliurada amb la Venda
              </h4>
              <ul className="space-y-2 text-xs text-slate-700">
                {service.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#37718E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#37718E]/10 border border-[#37718E]/25 rounded-xl p-4 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#254E70] mb-2 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#37718E]" />
                  <span>Marc Normatiu</span>
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {service.applicableNorms}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#37718E]/20 text-[11px] text-[#254E70] font-semibold">
                Activitat exclusiva: compravenda de magatzems logístics i sòl industrial a Tarragona.
              </div>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold text-[#254E70] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              Tancar
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(service.title);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#C33C54] hover:bg-[#a62e44] rounded-lg transition-colors cursor-pointer"
            >
              <span>Sol·licitar pressupost de compra</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
