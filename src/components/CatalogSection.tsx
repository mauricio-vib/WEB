import React, { useState, useMemo } from 'react';
import {
  Search,
  Factory,
  Layers,
  Truck,
  ArrowUpRight,
  Zap,
  Bookmark,
  Calculator,
} from 'lucide-react';
import { Property, PropertyType } from '../types';
import { PROPERTIES } from '../data/mockData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { SafeImage } from './SafeImage';

interface CatalogSectionProps {
  currentLang: Language;
  onSelectProperty: (property: Property) => void;
  onCalculateMortgage: (property: Property) => void;
  savedPropertyIds: string[];
  onToggleSaveProperty: (propertyId: string) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  currentLang,
  onSelectProperty,
  onCalculateMortgage,
  savedPropertyIds,
  onToggleSaveProperty,
}) => {
  const [selectedType, setSelectedType] = useState<PropertyType | 'all'>('all');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(4000000);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'surface-desc'>('surface-desc');

  const t = TRANSLATIONS[currentLang].catalog;

  // Filter types list with localized labels
  const typeFilters: { id: PropertyType | 'all'; label: string; count: number }[] = [
    { id: 'all', label: t.allTypes, count: PROPERTIES.length },
    { id: 'magatzem', label: t.warehouses, count: PROPERTIES.filter((p) => p.type === 'magatzem').length },
    { id: 'parcela', label: t.plots, count: PROPERTIES.filter((p) => p.type === 'parcela').length },
  ];

  // Distinct industrial zones
  const neighborhoods = useMemo(() => {
    const list = Array.from(new Set(PROPERTIES.map((p) => p.neighborhood)));
    return ['all', ...list];
  }, []);

  // Filtered properties
  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((item) => {
      // Type filter
      if (selectedType !== 'all' && item.type !== selectedType) return false;

      // Neighborhood/polígon filter
      if (selectedNeighborhood !== 'all' && item.neighborhood !== selectedNeighborhood) return false;

      // Max price
      if (item.price > maxPrice) return false;

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesLocation = item.location.toLowerCase().includes(query);
        const matchesNeighborhood = item.neighborhood.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLocation && !matchesNeighborhood && !matchesDesc) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'surface-desc') return b.surface - a.surface;
      return 0;
    });
  }, [selectedType, selectedNeighborhood, maxPrice, searchQuery, sortBy]);

  const formatPrice = (price: number) => {
    const locale = currentLang === 'en' ? 'en-US' : currentLang === 'de' ? 'de-DE' : currentLang === 'fr' ? 'fr-FR' : 'ca-ES';
    return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(price);
  };

  const getTypeLabel = (type: PropertyType) => {
    switch (type) {
      case 'magatzem':
        return t.warehouses;
      case 'parcela':
        return t.plots;
      default:
        return t.allTypes;
    }
  };

  return (
    <section id="cataleg" className="py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title area */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C33C54] mb-2">
            <span>{t.tagline}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#37718E]">{t.taglineSub}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#254E70] tracking-tight sm:text-4xl text-balance">
            {t.title}
          </h2>
          <p className="mt-2 text-base text-slate-600 max-w-3xl">
            {t.subtitle}
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10 space-y-4">
          {/* Row 1: Segmented buttons for Property Type */}
          <div className="flex flex-wrap items-center gap-2">
            {typeFilters.map((tab) => {
              const active = selectedType === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedType(tab.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    active
                      ? 'bg-[#C33C54] text-white shadow-xs'
                      : 'bg-white text-[#254E70] border border-slate-200 hover:border-[#37718E] hover:bg-slate-100'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${active ? 'bg-[#a62e44] text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Row 2: Search, Industrial Zone / Polígon, Max Price & Sort */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-slate-200/80">
            {/* Search */}
            <div className="relative">
              <label htmlFor="search-input" className="block text-[11px] font-semibold text-slate-700 uppercase mb-1">
                {t.searchLabel}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#37718E] focus:border-[#37718E]"
                />
              </div>
            </div>

            {/* Industrial Zone / Polígon */}
            <div>
              <label htmlFor="neighborhood-select" className="block text-[11px] font-semibold text-slate-700 uppercase mb-1">
                {t.zoneLabel}
              </label>
              <select
                id="neighborhood-select"
                value={selectedNeighborhood}
                onChange={(e) => setSelectedNeighborhood(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#37718E]"
              >
                <option value="all">{t.allZones}</option>
                {neighborhoods.filter(n => n !== 'all').map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            {/* Max Price Slider */}
            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 uppercase mb-1">
                <span>{t.maxPrice}</span>
                <span className="font-mono text-[#C33C54] font-bold tabular-nums">
                  {formatPrice(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min="500000"
                max="5000000"
                step="100000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#C33C54] cursor-pointer mt-1.5"
              />
            </div>

            {/* Sort */}
            <div>
              <label htmlFor="sort-select" className="block text-[11px] font-semibold text-slate-700 uppercase mb-1">
                {t.sortLabel}
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#37718E]"
              >
                <option value="surface-desc">{t.sortSurfaceDesc}</option>
                <option value="price-asc">{t.sortPriceAsc}</option>
                <option value="price-desc">{t.sortPriceDesc}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count & Reset */}
        <div className="flex items-center justify-between mb-6 text-xs text-slate-500">
          <div>
            {t.resultsCount}: <span className="font-semibold text-[#254E70]">{filteredProperties.length}</span> {t.assetsInTarragona}
          </div>
          {(selectedType !== 'all' || selectedNeighborhood !== 'all' || searchQuery || maxPrice < 4000000) && (
            <button
              onClick={() => {
                setSelectedType('all');
                setSelectedNeighborhood('all');
                setSearchQuery('');
                setMaxPrice(4000000);
              }}
              className="text-[#C33C54] hover:text-[#a62e44] font-semibold underline underline-offset-2"
            >
              {t.clearFilters}
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredProperties.length === 0 && (
          <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-12 text-center max-w-xl mx-auto my-12">
            <Factory className="w-10 h-10 text-[#37718E] mx-auto mb-3" />
            <h3 className="text-base font-bold text-[#254E70] mb-1">{t.emptyTitle}</h3>
            <p className="text-xs text-slate-600 mb-4">
              {t.emptyDesc}
            </p>
            <button
              onClick={() => {
                setSelectedType('all');
                setSelectedNeighborhood('all');
                setMaxPrice(4000000);
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#C33C54] rounded-lg hover:bg-[#a62e44]"
            >
              {t.viewAllBtn}
            </button>
          </div>
        )}

        {/* Property Grid: 3-column desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => {
            const isSaved = savedPropertyIds.includes(property.id);
            return (
              <div
                key={property.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#37718E]/40 transition-all duration-200 group"
              >
                <div>
                  {/* Image container with fixed 4:3 aspect ratio */}
                  <div className="relative aspect-[4/3] bg-[#254E70] overflow-hidden">
                    <SafeImage
                      src={property.image}
                      alt={property.title}
                      fallbackTitle={property.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                    />

                    {/* Bookmark favorite button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSaveProperty(property.id);
                      }}
                      className={`absolute top-3 right-3 p-2 rounded-lg backdrop-blur-md transition-colors ${
                        isSaved
                          ? 'bg-[#C33C54] text-white shadow-sm'
                          : 'bg-white/85 hover:bg-white text-[#254E70]'
                      }`}
                      title={isSaved ? 'Eliminar' : 'Guardar'}
                      aria-label="Guardar actiu"
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>

                    {/* Category indicator (clean quiet badge) */}
                    <div className="absolute bottom-3 left-3 bg-[#254E70]/90 backdrop-blur-sm text-white px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-wider border border-[#37718E]/50">
                      {getTypeLabel(property.type)}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    {/* Unboxed metadata line with typographic separators - NO PILLS */}
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-semibold text-[#37718E]">{property.neighborhood}</span>
                      <span aria-hidden="true">·</span>
                      <span>{property.location}</span>
                    </div>

                    {/* Property Title */}
                    <h3 className="text-base font-bold text-[#254E70] leading-snug line-clamp-2 mb-2 group-hover:text-[#C33C54] transition-colors">
                      {property.title}
                    </h3>

                    {/* Technical Specs Strip tailored for business buyers */}
                    <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 py-2.5 my-2 border-y border-slate-100 bg-slate-50/60 p-2 rounded-lg">
                      <div className="flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#37718E] shrink-0" />
                        <span className="font-mono tabular-nums font-bold text-[#254E70]">{property.surface.toLocaleString('ca-ES')} m²</span>
                        <span className="text-[11px] text-slate-500">{property.type === 'parcela' ? t.surfaceUnitPlot : t.surfaceUnitBuilt}</span>
                      </div>

                      {property.loadingDocks !== undefined ? (
                        <div className="flex items-center gap-1.5">
                          <Truck className="w-3.5 h-3.5 text-[#37718E] shrink-0" />
                          <span className="font-mono tabular-nums font-bold text-[#254E70]">{property.loadingDocks}</span>
                          <span className="text-[11px] text-slate-500">{t.loadingDocksUnit}</span>
                        </div>
                      ) : property.clearHeight !== undefined ? (
                        <div className="flex items-center gap-1.5">
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#37718E] shrink-0" />
                          <span className="font-mono tabular-nums font-bold text-[#254E70]">{property.clearHeight} m</span>
                          <span className="text-[11px] text-slate-500">{t.clearHeightUnit}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-[#37718E] shrink-0" />
                          <span className="text-[11px] text-[#254E70] font-semibold truncate">{t.highPower}</span>
                        </div>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                      {property.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-5 pb-5 pt-3 border-t border-slate-100 mt-auto bg-slate-50/50">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase">{t.priceLabel}</span>
                    <span className="text-xl font-extrabold text-[#254E70] font-mono tabular-nums">
                      {formatPrice(property.price)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onSelectProperty(property)}
                      className="w-full py-2 px-2 text-xs font-semibold text-[#254E70] bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors text-center"
                    >
                      {t.viewDossier}
                    </button>
                    <button
                      onClick={() => onCalculateMortgage(property)}
                      className="w-full py-2 px-2 text-xs font-semibold text-white bg-[#C33C54] hover:bg-[#a62e44] rounded-lg transition-colors flex items-center justify-center gap-1 text-center"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>{t.financeBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
