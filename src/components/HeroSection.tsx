import React, { useState } from 'react';
import { ArrowRight, Anchor, TrendingUp, Factory, Search, Package } from 'lucide-react';
import { HERO_IMAGE } from '../data/mockData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  currentLang: Language;
  onQuoteClick: () => void;
  onViewCatalogClick: () => void;
  onQuickTrackSubmit: (code: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentLang,
  onQuoteClick,
  onViewCatalogClick,
  onQuickTrackSubmit,
}) => {
  const [quickCode, setQuickCode] = useState('');
  const t = TRANSLATIONS[currentLang].hero;

  const handleTrackForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickCode.trim()) return;
    onQuickTrackSubmit(quickCode.trim());
  };

  return (
    <section className="relative bg-[#254E70] text-white overflow-hidden">
      {/* Subtle architectural maritime & crimson radial glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(195,60,84,0.22),_transparent_48%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(55,113,142,0.45),_transparent_52%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN (7 cols): Executive Proposition & Primary Actions */}
          <div className="lg:col-span-7">
            {/* Quiet text kicker with typographic separator */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-sky-200 mb-4">
              <span>{t.kicker1}</span>
              <span aria-hidden="true" className="text-[#C33C54]">·</span>
              <span>{t.kicker2}</span>
              <span aria-hidden="true" className="text-[#C33C54]">·</span>
              <span>{t.kicker3}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12] mb-5 text-balance">
              {t.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8 max-w-2xl text-pretty font-normal">
              {t.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onViewCatalogClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#C33C54] rounded-lg hover:bg-[#a62e44] transition-all shadow-md active:translate-y-px cursor-pointer"
              >
                <span>{t.ctaCatalog}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onQuoteClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#37718E] border border-white/20 rounded-lg hover:bg-[#2d5d75] transition-all cursor-pointer"
              >
                <span>{t.ctaQuote}</span>
              </button>
            </div>

            {/* 3 Quantified / Operational Trust Pillars */}
            <div className="mt-10 pt-7 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <Factory className="w-5 h-5 text-[#C33C54] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-white">{t.trust1Title}</p>
                  <p className="text-xs text-slate-300 mt-0.5 leading-snug">{t.trust1Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Anchor className="w-5 h-5 text-sky-200 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-white">{t.trust2Title}</p>
                  <p className="text-xs text-slate-300 mt-0.5 leading-snug">{t.trust2Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-sky-200 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-white">{t.trust3Title}</p>
                  <p className="text-xs text-slate-300 mt-0.5 leading-snug">{t.trust3Desc}</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols): Port Visual Showcase + Integrated Quick Tracking Lookup */}
          <div className="lg:col-span-5 space-y-4">
            {/* Clean 16:10 Port Logistics Photography Frame */}
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-[#1b3a54] shadow-2xl">
              <SafeImage
                src={HERO_IMAGE}
                alt="Port comercial de Tarragona i pols logístics d’expansió empresarial"
                fallbackTitle="Port de Tarragona & Hub Logístic"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18354d]/90 via-[#254E70]/20 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-xs text-slate-100">
                <span className="font-semibold">{t.visualCaption}</span>
              </div>
            </div>

            {/* Integrated SheetDB Quick Lookup Bar ("Consulta la teva compra") */}
            <div className="bg-[#1b3a54]/95 border border-[#37718E]/60 rounded-xl p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-200">
                  <Package className="w-4 h-4 text-[#C33C54] shrink-0" />
                  <span>{t.quickTrackTitle}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
                  {['EXP-001', 'EXP-002', 'EXP-003'].map((code, idx) => (
                    <React.Fragment key={code}>
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <button
                        type="button"
                        onClick={() => onQuickTrackSubmit(code)}
                        className="hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
                      >
                        {code}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <form onSubmit={handleTrackForm} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-300 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={quickCode}
                    onChange={(e) => setQuickCode(e.target.value)}
                    placeholder={t.quickTrackPlaceholder}
                    aria-label={t.quickTrackTitle}
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-[#254E70] border border-[#37718E] rounded-lg text-white placeholder:text-slate-300 font-mono focus:outline-none focus:ring-2 focus:ring-[#C33C54] focus:border-[#C33C54]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#C33C54] hover:bg-[#a62e44] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.quickTrackBtn}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Corporate palette accent bottom edge (#C33C54 · #37718E · #254E70) */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#C33C54] via-[#37718E] to-[#C33C54]" />
    </section>
  );
};
