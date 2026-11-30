import React from 'react';
import { GraduationCap, MapPin, Phone, Mail } from 'lucide-react';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  currentLang: Language;
  onNavClick: (tab: string) => void;
  onOpenLegal: (type: 'avis-legal' | 'privacitat' | 'cookies') => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, onNavClick, onOpenLegal }) => {
  const t = TRANSLATIONS[currentLang].footer;

  return (
    <footer className="bg-[#254E70] text-slate-200 border-t border-[#1b3a54] relative">
      {/* Corporate palette accent stripe (#C33C54 · #37718E · #254E70) */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#C33C54] via-[#37718E] to-[#C33C54]" />

      {/* Prominent Academic Student Notice Banner */}
      <div className="bg-[#1b3a54] border-b border-[#37718E]/40 py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 text-center text-xs text-sky-100">
          <GraduationCap className="w-4 h-4 text-[#C33C54] shrink-0" />
          <span>
            {t.studentNotice}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand & Mission (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center">
              <BrandLogo variant="dark" size="md" />
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              {t.mission}
            </p>

            <div className="space-y-1.5 text-xs text-slate-300 pt-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C33C54] shrink-0" />
                <span>{t.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-sky-200 shrink-0" />
                <span className="font-mono">{t.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C33C54] shrink-0" />
                <span>{t.email}</span>
              </div>
            </div>
          </div>

          {/* Nav Links: Actius Industrials */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              {t.col1Heading}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavClick('cataleg')}
                  className="hover:text-white transition-colors"
                >
                  {t.col1_1}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('cataleg')}
                  className="hover:text-white transition-colors"
                >
                  {t.col1_2}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('cataleg')}
                  className="hover:text-white transition-colors"
                >
                  {t.col1_3}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('cataleg')}
                  className="hover:text-white transition-colors"
                >
                  {t.col1_4}
                </button>
              </li>
            </ul>
          </div>

          {/* Serveis d'Implantació i Finances */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              {t.col2Heading}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavClick('hipoteca')}
                  className="hover:text-white transition-colors text-sky-200 font-medium"
                >
                  {t.col2_1}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('cataleg')}
                  className="hover:text-white transition-colors"
                >
                  {t.col2_2}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('serveis')}
                  className="hover:text-white transition-colors"
                >
                  {t.col2_3}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('cataleg')}
                  className="hover:text-white transition-colors"
                >
                  {t.col2_4}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('tracking')}
                  className="hover:text-white transition-colors text-white/90 font-medium"
                >
                  {t.col2_5}
                </button>
              </li>
            </ul>
          </div>

          {/* Corporatiu & Informació Legal */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              {t.col3Heading}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavClick('quisom')}
                  className="hover:text-white transition-colors"
                >
                  {t.col3_1}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('blog')}
                  className="hover:text-white transition-colors"
                >
                  {t.col3_2}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavClick('ressenyes')}
                  className="hover:text-white transition-colors text-sky-200 font-medium"
                >
                  {currentLang === 'en'
                    ? 'Client Reviews'
                    : currentLang === 'de'
                    ? 'Kundenbewertungen'
                    : currentLang === 'fr'
                    ? 'Avis Clients'
                    : 'Ressenyes de Clients'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('avis-legal')}
                  className="hover:text-white transition-colors underline decoration-slate-700 underline-offset-4"
                >
                  {t.col3_3}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('privacitat')}
                  className="hover:text-white transition-colors underline decoration-slate-700 underline-offset-4"
                >
                  {t.col3_4}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal('cookies')}
                  className="hover:text-white transition-colors underline decoration-slate-700 underline-offset-4"
                >
                  {t.col3_5}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#37718E]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <div>
            {t.copyright}
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => onOpenLegal('avis-legal')} className="hover:text-white">
              Legal
            </button>
            <span>·</span>
            <button onClick={() => onOpenLegal('privacitat')} className="hover:text-white">
              Privacy
            </button>
            <span>·</span>
            <button onClick={() => onOpenLegal('cookies')} className="hover:text-white">
              Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
