import React from 'react';
import { Anchor, Factory, TrendingUp, Truck } from 'lucide-react';
import { HERO_IMAGE } from '../data/mockData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  currentLang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ currentLang }) => {
  const t = TRANSLATIONS[currentLang].about;

  return (
    <section id="quisom" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
              <SafeImage
                src={HERO_IMAGE}
                alt="Equip d’Implantació Empresarial Pisoteca al Port de Tarragona"
                fallbackTitle="Pisoteca Tarragona"
                className="w-full h-80 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1b3a54]/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="text-xs font-semibold text-sky-200 uppercase tracking-wider mb-1">
                  Seu Central de Consultoria Empresarial
                </div>
                <div className="text-lg font-bold">Rambla Nova, 42 · 43003 Tarragona</div>
                <div className="text-xs text-slate-200 mt-1">
                  Punt d’enllaç estratègic entre els polígons industrials, el Port i els mercats europeus
                </div>
              </div>
            </div>

            {/* Corporate Palette Accent Badge */}
            <div className="absolute -bottom-4 -right-4 bg-white border-2 border-[#C33C54] rounded-xl p-4 shadow-md max-w-xs hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#254E70] flex items-center justify-center text-white font-extrabold text-sm">
                  HUB
                </div>
                <div>
                  <div className="text-xs font-bold text-[#254E70]">{t.hubTitle}</div>
                  <div className="text-[11px] text-[#37718E]">{t.hubDesc}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-7">
            <div className="text-xs font-bold uppercase tracking-wider text-[#C33C54] mb-2">
              {t.tagline}
            </div>
            <h2 className="text-3xl font-extrabold text-[#254E70] tracking-tight sm:text-4xl leading-tight mb-6 text-balance">
              {t.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
              {t.p1}
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
              {t.p2}
            </p>

            {/* Pillar Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#C33C54]/10 text-[#C33C54] shrink-0">
                  <Factory className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#254E70] uppercase">{t.p1Title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{t.p1Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#37718E]/15 text-[#37718E] shrink-0">
                  <Anchor className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#254E70] uppercase">{t.p2Title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{t.p2Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#254E70]/10 text-[#254E70] shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#254E70] uppercase">{t.p3Title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{t.p3Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[#C33C54]/10 text-[#C33C54] shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#254E70] uppercase">{t.p4Title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{t.p4Desc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
