import React, { useState } from 'react';
import { Map as MapIcon, LayoutGrid, ArrowRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { MortgageSimulator } from './components/MortgageSimulator';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { QuoteModal } from './components/QuoteModal';
import { SavedModal } from './components/SavedModal';
import { PreapprovalModal } from './components/PreapprovalModal';
import { LegalModal } from './components/LegalModal';
import { Footer } from './components/Footer';
import { PortalSplitView } from './components/PortalSplitView';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ReviewsSection } from './components/ReviewsSection';
import TrackingPage from './app/tracking/page';
import { Property, ServiceCard } from './types';
import { Language, TRANSLATIONS } from './i18n/translations';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('ca');
  const [activeTab, setActiveTab] = useState('inici');
  const [catalogViewMode, setCatalogViewMode] = useState<'portal' | 'grid'>('portal');
  const [quickTrackCode, setQuickTrackCode] = useState<string>('');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceCard | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteServiceTitle, setQuoteServiceTitle] = useState<string | undefined>(undefined);
  const [savedModalOpen, setSavedModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'avis-legal' | 'privacitat' | 'cookies' | null>(null);
  const [preapprovalData, setPreapprovalData] = useState<{
    propertyTitle: string;
    propertyPrice: number;
    downPayment: number;
    loanAmount: number;
    monthlyPayment: number;
    years: number;
    interestRate: number;
  } | null>(null);

  // Mortgage pre-loaded property
  const [mortgageProperty, setMortgageProperty] = useState<Property | null>(null);

  // Saved properties IDs in state
  const [savedPropertyIds, setSavedPropertyIds] = useState<string[]>(['prop-log-1']);

  const tPortal = TRANSLATIONS[currentLang].portal;

  // Toggle saving property
  const handleToggleSaveProperty = (id: string) => {
    setSavedPropertyIds((prev) =>
      prev.includes(id) ? prev.filter((pId) => pId !== id) : [...prev, id]
    );
  };

  const handleClearAllSaved = () => {
    setSavedPropertyIds([]);
  };

  // Navigating to mortgage simulator with pre-filled property
  const handleCalculateMortgage = (property: Property) => {
    setMortgageProperty(property);
    setActiveTab('hipoteca');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle open quote modal with optional service
  const handleOpenQuote = (serviceTitle?: string) => {
    setQuoteServiceTitle(serviceTitle);
    setQuoteModalOpen(true);
  };

  // Quick tracking jump from Home Hero
  const handleQuickTrack = (code: string) => {
    setQuickTrackCode(code);
    setActiveTab('tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans selection:bg-[#C33C54] selection:text-white">
      {/* Top Navbar with Language Selector (Flag + Country initials) */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedPropertyIds.length}
        onOpenQuoteModal={() => handleOpenQuote()}
        onOpenSavedModal={() => setSavedModalOpen(true)}
        currentLang={currentLang}
        onSelectLang={(lang) => setCurrentLang(lang)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'inici' && (
          <>
            {/* 1. Authoritative Corporate Hero with Port Visual + Quick Tracking Lookup */}
            <HeroSection
              currentLang={currentLang}
              onQuoteClick={() => handleOpenQuote()}
              onViewCatalogClick={() => {
                const el = document.getElementById('portal-actius');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  setActiveTab('cataleg');
                }
              }}
              onQuickTrackSubmit={handleQuickTrack}
            />

            {/* 2. Interactive Split Portal (Compact List Left + Interactive Tarragona Map / Technical Sheet Right) */}
            <section id="portal-actius" className="py-16 bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div className="max-w-2xl">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#37718E] mb-1.5">
                      {tPortal.homeTagline}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#254E70] tracking-tight text-balance">
                      {tPortal.homeTitle}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                      {tPortal.homeSubtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('cataleg');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#254E70] hover:bg-[#1b3a54] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
                  >
                    <span>{tPortal.openFullBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C33C54]" />
                  </button>
                </div>

                {/* Framed Interactive Split Workspace */}
                <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col lg:h-[640px]">
                  <PortalSplitView
                    currentLang={currentLang}
                    savedPropertyIds={savedPropertyIds}
                    onToggleSaveProperty={handleToggleSaveProperty}
                    onCalculateMortgage={handleCalculateMortgage}
                    onRequestQuote={(title) => handleOpenQuote(title)}
                    onOpenFullModal={(prop) => setSelectedProperty(prop)}
                  />
                </div>
              </div>
            </section>

            {/* 3. Serveis · Què Venem (Magatzems Logístics & Parcel·les Industrials) */}
            <ServicesSection
              currentLang={currentLang}
              onSelectService={(srv) => setSelectedService(srv)}
              onRequestQuote={(title) => handleOpenQuote(title)}
              onGoToCatalog={() => {
                setActiveTab('cataleg');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 4. Corporate Leasing & Financing Simulator */}
            <MortgageSimulator
              currentLang={currentLang}
              initialProperty={mortgageProperty}
              onRequestPreapproval={(data) => setPreapprovalData(data)}
            />

            {/* 4. Qui Som */}
            <AboutSection currentLang={currentLang} />

            {/* 5. Blog */}
            <BlogSection currentLang={currentLang} />

            {/* 6. Ressenyes de Clients */}
            <ReviewsSection currentLang={currentLang} />

            {/* 7. Contacte */}
            <ContactSection currentLang={currentLang} />
          </>
        )}

        {activeTab === 'cataleg' && (
          <div className="flex flex-col">
            {/* View Mode Toggle Bar for Full Catalog Page */}
            <div className="bg-slate-50 border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">
                {tPortal.homeTagline}
              </span>
              <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                <button
                  type="button"
                  onClick={() => setCatalogViewMode('portal')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    catalogViewMode === 'portal'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <MapIcon className="w-3.5 h-3.5 text-[#C33C54]" />
                  <span>{tPortal.viewPortalBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    catalogViewMode === 'grid'
                      ? 'bg-white text-[#254E70] shadow-xs'
                      : 'text-slate-600 hover:text-[#254E70]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5 text-[#37718E]" />
                  <span>{tPortal.viewGridBtn}</span>
                </button>
              </div>
            </div>

            {catalogViewMode === 'portal' ? (
              <div className="flex flex-col lg:h-[calc(100vh-7.5rem)] border-b border-slate-200">
                <PortalSplitView
                  currentLang={currentLang}
                  savedPropertyIds={savedPropertyIds}
                  onToggleSaveProperty={handleToggleSaveProperty}
                  onCalculateMortgage={handleCalculateMortgage}
                  onRequestQuote={(title) => handleOpenQuote(title)}
                  onOpenFullModal={(prop) => setSelectedProperty(prop)}
                />
              </div>
            ) : (
              <CatalogSection
                currentLang={currentLang}
                onSelectProperty={(prop) => setSelectedProperty(prop)}
                onCalculateMortgage={handleCalculateMortgage}
                savedPropertyIds={savedPropertyIds}
                onToggleSaveProperty={handleToggleSaveProperty}
              />
            )}
          </div>
        )}

        {activeTab === 'serveis' && (
          <ServicesSection
            currentLang={currentLang}
            onSelectService={(srv) => setSelectedService(srv)}
            onRequestQuote={(title) => handleOpenQuote(title)}
            onGoToCatalog={() => {
              setActiveTab('cataleg');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'hipoteca' && (
          <div className="py-8">
            <MortgageSimulator
              currentLang={currentLang}
              initialProperty={mortgageProperty}
              onRequestPreapproval={(data) => setPreapprovalData(data)}
            />
          </div>
        )}

        {activeTab === 'tracking' && (
          <TrackingPage currentLang={currentLang} initialCode={quickTrackCode} />
        )}

        {activeTab === 'quisom' && (
          <div className="py-6">
            <AboutSection currentLang={currentLang} />
          </div>
        )}

        {activeTab === 'blog' && (
          <div className="py-6">
            <BlogSection currentLang={currentLang} />
          </div>
        )}

        {activeTab === 'ressenyes' && (
          <div className="py-6">
            <ReviewsSection currentLang={currentLang} />
          </div>
        )}

        {activeTab === 'contacte' && (
          <div className="py-6">
            <ContactSection currentLang={currentLang} />
          </div>
        )}
      </main>

      {/* Full Dark Corporate Footer on All Pages */}
      <Footer
        currentLang={currentLang}
        onNavClick={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {/* Modals */}
      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onCalculateMortgage={handleCalculateMortgage}
        isSaved={selectedProperty ? savedPropertyIds.includes(selectedProperty.id) : false}
        onToggleSave={handleToggleSaveProperty}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={(title) => handleOpenQuote(title)}
      />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        preselectedServiceTitle={quoteServiceTitle}
      />

      <SavedModal
        isOpen={savedModalOpen}
        onClose={() => setSavedModalOpen(false)}
        savedPropertyIds={savedPropertyIds}
        onRemoveSaved={handleToggleSaveProperty}
        onClearAll={handleClearAllSaved}
        onSelectProperty={(prop) => setSelectedProperty(prop)}
        onCalculateMortgage={handleCalculateMortgage}
      />

      <PreapprovalModal
        isOpen={!!preapprovalData}
        onClose={() => setPreapprovalData(null)}
        data={preapprovalData}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}
