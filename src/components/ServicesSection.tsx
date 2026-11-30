import React from 'react';
import { ArrowRight, CheckCircle2, FileText, Warehouse, LandPlot, Building2, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../data/mockData';
import { ServiceCard } from '../types';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  currentLang: Language;
  onSelectService: (service: ServiceCard) => void;
  onRequestQuote: (serviceTitle: string) => void;
  onGoToCatalog: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  currentLang,
  onSelectService,
  onRequestQuote,
  onGoToCatalog,
}) => {
  const t = TRANSLATIONS[currentLang].services;

  const getLocalizedCard = (service: ServiceCard) => {
    const match = t.items.find((item) => item.id === service.id);
    if (!match) return service;
    return {
      ...service,
      categoryTag: match.categoryTag,
      title: match.title,
      definition: match.definition,
    };
  };

  const getIcon = (id: string) => {
    if (id === 'srv-magatzem-zal') return <Warehouse className="w-4 h-4 text-[#C33C54] shrink-0" />;
    if (id === 'srv-parcela-finalista') return <LandPlot className="w-4 h-4 text-[#37718E] shrink-0" />;
    return <Building2 className="w-4 h-4 text-[#254E70] shrink-0" />;
  };

  return (
    <section id="serveis-venda" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C33C54] mb-2">
              <span>{t.tagline}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-[#37718E]">{t.subtagline}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#254E70] tracking-tight text-balance">
              {t.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#254E70] text-white rounded-lg text-xs font-semibold shadow-xs shrink-0 self-start lg:self-auto">
            <ShieldCheck className="w-4 h-4 text-[#C33C54] shrink-0" />
            <span>{t.scopeBadge}</span>
          </div>
        </div>

        {/* 3 Concrete Asset Sales Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICES.map((rawService) => {
            const service = getLocalizedCard(rawService);
            return (
              <article
                key={service.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-[#37718E]/40 transition-all flex flex-col overflow-hidden group"
              >
                {/* Real Asset Image */}
                <div className="relative h-52 bg-[#254E70] overflow-hidden">
                  <SafeImage
                    src={service.image}
                    alt={service.title}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1b3a54]/90 via-[#254E70]/25 to-transparent" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 bg-[#254E70]/90 backdrop-blur-xs text-sky-100 text-[10px] font-mono font-bold rounded border border-[#37718E]">
                      {service.internalRef}
                    </span>
                    <span className="px-2.5 py-1 bg-[#C33C54] text-white text-[10px] font-bold uppercase tracking-wider rounded">
                      {service.assetFilterType === 'parcela' ? 'Parcel·la' : 'Magatzem'}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="text-[10px] font-mono text-sky-100 tracking-wide">
                      {service.technicalCode}
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#37718E] mb-1.5">
                    {getIcon(service.id)}
                    <span>{service.categoryTag}</span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#254E70] leading-snug mb-3">
                    {service.title}
                  </h3>

                  {/* Definition */}
                  <div className="mb-4">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      {t.definitionLabel}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {service.definition}
                    </p>
                  </div>

                  {/* Key Technical Specs Table */}
                  <div className="mt-auto mb-5 bg-[#254E70]/[0.03] rounded-xl border border-[#37718E]/20 p-3.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#254E70] mb-2 flex items-center justify-between">
                      <span>{t.specsLabel}</span>
                      <span className="font-mono text-[#37718E]">{service.internalRef}</span>
                    </div>
                    <div className="divide-y divide-slate-200/70">
                      {service.keySpecs.map((spec, idx) => (
                        <div key={idx} className="py-1.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3 text-xs">
                          <span className="text-slate-600 shrink-0">{spec.parameter}</span>
                          <span className="font-semibold text-[#254E70] text-right font-mono text-[11px]">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#254E70] bg-[#37718E]/10 hover:bg-[#37718E]/20 rounded-lg transition-colors cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#37718E]" />
                      <span>{t.viewSpecBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRequestQuote(service.title)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#C33C54] hover:bg-[#a62e44] rounded-lg transition-colors cursor-pointer"
                    >
                      <span>{t.quoteBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Direct Link to Full Property Catalog */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-[#37718E]/25 rounded-xl px-5 py-4">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#254E70] font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#37718E] shrink-0" />
            <span>{t.subtitle}</span>
          </div>
          <button
            type="button"
            onClick={onGoToCatalog}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#254E70] hover:bg-[#1b3a54] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.viewAssetsBtn}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C33C54]" />
          </button>
        </div>
      </div>
    </section>
  );
};
