import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ArrowRight, Bookmark, Globe, ChevronDown, Check } from 'lucide-react';
import { Language, LANGUAGES, TRANSLATIONS } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  savedCount: number;
  onOpenQuoteModal: () => void;
  onOpenSavedModal: () => void;
  currentLang: Language;
  onSelectLang: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  savedCount,
  onOpenQuoteModal,
  onOpenSavedModal,
  currentLang,
  onSelectLang,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const t = TRANSLATIONS[currentLang].nav;

  const navLinks = [
    { id: 'inici', label: t.inici },
    { id: 'cataleg', label: t.cataleg },
    { id: 'serveis', label: t.serveis },
    { id: 'tracking', label: t.tracking },
    { id: 'hipoteca', label: t.hipoteca },
    { id: 'quisom', label: t.quisom },
    { id: 'blog', label: t.blog },
    { id: 'contacte', label: t.contacte },
  ];

  const currentLangObj = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Corporate accent band (#C33C54 · #254E70 · #37718E) */}
      <div className="h-1 w-full bg-gradient-to-r from-[#C33C54] via-[#254E70] to-[#37718E]" />

      {/* Top Bar Contract: 3 zones separated by clean gaps */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Corporate Logo Emblem + Visible Company Name */}
        <button
          onClick={() => handleNavClick('inici')}
          className="flex items-center text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C33C54] rounded-md py-1 shrink-0"
          aria-label="Pisoteca Tarragona - Inici"
        >
          <BrandLogo variant="light" size="md" />
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-2.5 xl:gap-4 text-xs xl:text-sm font-medium text-slate-600">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 relative ${
                  isActive
                    ? 'text-[#C33C54] font-semibold'
                    : 'text-slate-600 hover:text-[#254E70]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C33C54] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions + Language Switcher */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Language Selector Dropdown Button */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-950 bg-slate-100 hover:bg-slate-200/80 rounded-lg border border-slate-200 transition-colors"
              title="Canviar idioma / Change language / Changer de langue / Sprache wechseln"
              aria-label="Selector d'idioma"
            >
              <span className="text-sm leading-none">{currentLangObj.flagEmoji}</span>
              <span className="font-mono text-slate-800 tracking-wider font-bold">{currentLangObj.shortCode}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-44 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in zoom-in-95">
                <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                  Idioma / Language
                </div>
                {LANGUAGES.map((lang) => {
                  const isSelected = currentLang === lang.code;
                  return (
                    <button
                      key={lang.code}
                      onClick={() => {
                        onSelectLang(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-left transition-colors ${
                        isSelected
                          ? 'bg-[#C33C54]/10 text-[#C33C54] font-bold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{lang.flagEmoji}</span>
                        <span>{lang.name}</span>
                        <span className="text-[10px] font-mono text-slate-400">({lang.shortCode})</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#C33C54]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Dossier Bookmark Button */}
          <button
            onClick={onOpenSavedModal}
            className="relative p-2 text-[#254E70] hover:text-[#C33C54] transition-colors rounded-lg border border-slate-200 hover:bg-slate-50"
            title={t.savedTitle}
            aria-label={t.savedTitle}
          >
            <Bookmark className="w-4.5 h-4.5" />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C33C54] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {savedCount}
              </span>
            )}
          </button>

          {/* Primary CTA */}
          <button
            onClick={onOpenQuoteModal}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-semibold text-white bg-[#C33C54] rounded-lg hover:bg-[#a62e44] transition-all shadow-sm active:translate-y-px whitespace-nowrap shrink-0"
          >
            <span>{t.quoteBtn}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-slate-900 focus:outline-none"
            aria-label="Menú de navegació"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg animate-in fade-in slide-in-from-top-2">
          {/* Mobile Language Switcher Row */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Idioma</span>
            <div className="flex items-center gap-1.5">
              {LANGUAGES.map((lang) => {
                const isSelected = currentLang === lang.code;
                return (
                  <button
                    key={lang.code}
                    onClick={() => onSelectLang(lang.code)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors flex items-center gap-1 ${
                      isSelected
                        ? 'bg-[#C33C54] text-white border-[#C33C54]'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    <span>{lang.flagEmoji}</span>
                    <span className="text-[10px] font-mono">{lang.shortCode}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Nav Links */}
          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`block w-full text-left px-3 py-2.5 text-sm font-medium rounded-md ${
                  activeTab === link.id
                    ? 'bg-[#C33C54]/10 text-[#C33C54] font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-white bg-[#C33C54] rounded-lg hover:bg-[#a62e44]"
            >
              <span>{t.quoteBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
