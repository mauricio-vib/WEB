import React, { useState, useMemo } from 'react';
import {
  Search,
  Map as MapIcon,
  FileText,
  Layers,
  Truck,
  ArrowUpRight,
  Zap,
  Bookmark,
  Calculator,
  MapPin,
  Flame,
  ShieldCheck,
  Building2,
  Check,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Anchor,
  Train,
  Calendar,
} from 'lucide-react';
import { Property, PropertyType } from '../types';
import { PROPERTIES } from '../data/mockData';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { SafeImage } from './SafeImage';

interface PortalSplitViewProps {
  currentLang: Language;
  savedPropertyIds: string[];
  onToggleSaveProperty: (id: string) => void;
  onCalculateMortgage: (property: Property) => void;
  onRequestQuote: (serviceTitle?: string) => void;
  onOpenFullModal: (property: Property) => void;
}

export const PortalSplitView: React.FC<PortalSplitViewProps> = ({
  currentLang,
  savedPropertyIds,
  onToggleSaveProperty,
  onCalculateMortgage,
  onRequestQuote,
  onOpenFullModal,
}) => {
  const [selectedType, setSelectedType] = useState<PropertyType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'surface-desc' | 'price-asc' | 'price-desc'>('surface-desc');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(PROPERTIES[0].id);
  const [rightMode, setRightMode] = useState<'map' | 'sheet'>('map');
  const [mapZoom, setMapZoom] = useState<number>(1);

  const tCat = TRANSLATIONS[currentLang].catalog;
  const tPort = TRANSLATIONS[currentLang].portal;

  const typeFilters: { id: PropertyType | 'all'; label: string }[] = [
    { id: 'all', label: tCat.allTypes },
    { id: 'magatzem', label: tCat.warehouses },
    { id: 'parcela', label: tCat.plots },
  ];

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((item) => {
      if (selectedType !== 'all' && item.type !== selectedType) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hit =
          item.title.toLowerCase().includes(q) ||
          item.neighborhood.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q) ||
          item.address.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return b.surface - a.surface;
    });
  }, [selectedType, searchQuery, sortBy]);

  const selectedProperty = useMemo(() => {
    return (
      filteredProperties.find((p) => p.id === selectedPropertyId) ||
      filteredProperties[0] ||
      PROPERTIES[0]
    );
  }, [filteredProperties, selectedPropertyId]);

  const formatPrice = (price: number) => {
    const locale =
      currentLang === 'en'
        ? 'en-US'
        : currentLang === 'de'
          ? 'de-DE'
          : currentLang === 'fr'
            ? 'fr-FR'
            : 'ca-ES';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatCompactPrice = (price: number) => {
    if (price >= 1000000) {
      return `${(price / 1000000).toFixed(2).replace('.', ',')} M€`;
    }
    return `${Math.round(price / 1000)} k€`;
  };

  const getTypeLabel = (type: PropertyType) => {
    switch (type) {
      case 'magatzem':
        return tCat.warehouses;
      case 'parcela':
        return tCat.plots;
    }
  };

  const isSelectedSaved = savedPropertyIds.includes(selectedProperty.id);

  return (
    <div className="flex-1 min-h-0 flex flex-col lg:flex-row bg-white overflow-hidden">
      {/* LEFT PANE: Compact Scrollable Inventory List */}
      <aside className="w-full lg:w-[440px] xl:w-[480px] shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col min-h-0 bg-slate-50/70 max-h-[52vh] lg:max-h-none">
        {/* Compact Sticky Filter Controls */}
        <div className="p-3.5 bg-white border-b border-slate-200 space-y-2.5 shrink-0">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tPort.searchPlaceholder}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#37718E] focus:bg-white"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'surface-desc' | 'price-asc' | 'price-desc')}
              aria-label={tCat.sortLabel}
              className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#37718E] shrink-0"
            >
              <option value="surface-desc">m² ↓</option>
              <option value="price-asc">€ ↑</option>
              <option value="price-desc">€ ↓</option>
            </select>
          </div>

          {/* Segmented Horizontal Type Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {typeFilters.map((tab) => {
              const active = selectedType === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedType(tab.id)}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#C33C54] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#254E70]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
            <span>
              <strong className="font-mono tabular-nums text-[#254E70]">
                {filteredProperties.length}
              </strong>{' '}
              {tPort.assetsAvailable}
            </span>
            {(selectedType !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedType('all');
                  setSearchQuery('');
                }}
                className="text-[#C33C54] hover:text-[#a62e44] font-semibold underline cursor-pointer"
              >
                {tPort.resetFilters}
              </button>
            )}
          </div>
        </div>

        {/* Scrollable List Items */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-200">
          {filteredProperties.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              <p className="mb-3">{tPort.noResults}</p>
              <button
                onClick={() => {
                  setSelectedType('all');
                  setSearchQuery('');
                }}
                className="px-3 py-1.5 bg-[#C33C54] text-white rounded-md font-semibold cursor-pointer"
              >
                {tPort.resetFilters}
              </button>
            </div>
          ) : (
            filteredProperties.map((property) => {
              const isSelected = selectedProperty.id === property.id;
              const isSaved = savedPropertyIds.includes(property.id);

              return (
                <div
                  key={property.id}
                  onClick={() => setSelectedPropertyId(property.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedPropertyId(property.id);
                    }
                  }}
                  className={`p-3.5 flex items-start gap-3 transition-colors cursor-pointer group ${
                    isSelected
                      ? 'bg-white ring-1 ring-inset ring-[#C33C54]/45 shadow-xs'
                      : 'hover:bg-white/90'
                  }`}
                >
                  {/* Compact 4:3 Thumbnail */}
                  <div className="w-24 h-[72px] rounded-lg overflow-hidden bg-[#254E70] shrink-0 relative">
                    <SafeImage
                      src={property.image}
                      alt={property.title}
                      fallbackTitle={property.neighborhood}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Compact Row Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 truncate">
                        <span className="font-semibold text-[#37718E] truncate">
                          {property.neighborhood}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{getTypeLabel(property.type)}</span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSaveProperty(property.id);
                        }}
                        className={`p-1 rounded transition-colors shrink-0 ${
                          isSaved
                            ? 'text-[#C33C54] bg-[#C33C54]/10'
                            : 'text-slate-400 hover:text-[#254E70]'
                        }`}
                        aria-label={tPort.saveBtn}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h3
                      className={`text-xs sm:text-[13px] font-bold leading-snug line-clamp-1 mb-1.5 ${
                        isSelected ? 'text-[#C33C54]' : 'text-[#254E70] group-hover:text-[#C33C54]'
                      }`}
                    >
                      {property.title}
                    </h3>

                    <div className="flex items-center justify-between gap-2">
                      {/* Compact Metrics */}
                      <div className="flex items-center gap-2 text-[11px] text-slate-600 font-mono tabular-nums truncate">
                        <span className="font-semibold text-slate-800">
                          {property.surface.toLocaleString('ca-ES')} m²
                        </span>
                        {property.loadingDocks !== undefined && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">|</span>
                            <span>{property.loadingDocks} molls</span>
                          </>
                        )}
                        {property.clearHeight !== undefined && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">|</span>
                            <span>{property.clearHeight} m</span>
                          </>
                        )}
                      </div>

                      {/* Price */}
                      <span className="text-xs sm:text-sm font-extrabold font-mono tabular-nums text-[#254E70] shrink-0">
                        {formatPrice(property.price)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>

      {/* RIGHT PANE: Interactive Tarragona Hub Map OR Technical Dossier */}
      <div className="flex-1 min-h-0 flex flex-col bg-white overflow-hidden">
        {/* Top Mode & Action Toolbar */}
        <div className="px-4 sm:px-6 h-13 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-center gap-2 text-xs text-slate-500 min-w-0 truncate">
            <span className="font-mono font-bold text-[#254E70] shrink-0">
              {selectedProperty.cadastralRef?.slice(0, 11) || selectedProperty.id}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#C33C54] truncate">
              {selectedProperty.neighborhood}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Segmented Switcher: Map | Technical Sheet */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200/80">
              <button
                type="button"
                onClick={() => setRightMode('map')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  rightMode === 'map'
                    ? 'bg-white text-[#254E70] shadow-xs'
                    : 'text-slate-600 hover:text-[#254E70]'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5 text-[#C33C54]" />
                <span>{tPort.mapTab}</span>
              </button>

              <button
                type="button"
                onClick={() => setRightMode('sheet')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  rightMode === 'sheet'
                    ? 'bg-white text-[#254E70] shadow-xs'
                    : 'text-slate-600 hover:text-[#254E70]'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-[#37718E]" />
                <span>{tPort.sheetTab}</span>
              </button>
            </div>
          </div>
        </div>

        {/* MODE 1: INTERACTIVE MAP */}
        {rightMode === 'map' && (
          <div className="flex-1 min-h-0 relative bg-slate-100 overflow-hidden select-none">
            {/* Zoomable Tarragona Logistics Hub Map Surface */}
            <div
              className="w-full h-full relative transition-transform duration-300 ease-out origin-center"
              style={{ transform: `scale(${mapZoom})` }}
            >
              {/* Cartographic Vector Layer (Tarragona Port, ZAL, Highways AP-7/A-27, Rail & Parks) */}
              <svg
                viewBox="0 0 1000 650"
                preserveAspectRatio="xMidYMid slice"
                className="w-full h-full absolute inset-0"
                aria-label="Mapa Interactiu dels Polígons Industrials i Port de Tarragona"
              >
                {/* Land base */}
                <rect width="1000" height="650" fill="#f1f5f9" />

                {/* Subtle cadastral grid lines */}
                <g stroke="#e2e8f0" strokeWidth="1">
                  <line x1="0" y1="130" x2="1000" y2="130" />
                  <line x1="0" y1="260" x2="1000" y2="260" />
                  <line x1="0" y1="390" x2="1000" y2="390" />
                  <line x1="0" y1="520" x2="1000" y2="520" />
                  <line x1="200" y1="0" x2="200" y2="650" />
                  <line x1="400" y1="0" x2="400" y2="650" />
                  <line x1="600" y1="0" x2="600" y2="650" />
                  <line x1="800" y1="0" x2="800" y2="650" />
                </g>

                {/* Mediterranean Sea */}
                <path
                  d="M0,455 Q240,470 430,435 T780,385 L1000,360 L1000,650 L0,650 Z"
                  fill="#d8e7f0"
                />
                <path
                  d="M0,470 Q240,485 430,450 T780,400 L1000,375 L1000,650 L0,650 Z"
                  fill="#bfd7e6"
                  opacity="0.7"
                />

                {/* Port of Tarragona Commercial Piers / Breakwater */}
                <path
                  d="M170,455 L200,565 L320,560 L350,490 L295,465 Z"
                  fill="#cbd5e1"
                  stroke="#37718E"
                  strokeWidth="2"
                />
                <path
                  d="M210,475 L230,545 L295,542 L315,495 Z"
                  fill="#e2e8f0"
                />

                {/* Francoli River */}
                <path
                  d="M320,0 Q340,180 355,300 T370,460"
                  fill="none"
                  stroke="#8bbad1"
                  strokeWidth="9"
                  strokeLinecap="round"
                />

                {/* Industrial Park Zones */}
                {/* ZAL Port de Tarragona */}
                <rect
                  x="190"
                  y="445"
                  width="125"
                  height="65"
                  rx="8"
                  fill="#fcedf0"
                  stroke="#C33C54"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                {/* Poligon Francoli */}
                <rect
                  x="335"
                  y="335"
                  width="105"
                  height="65"
                  rx="8"
                  fill="#e9f2f7"
                  stroke="#37718E"
                  strokeWidth="1.5"
                />
                {/* Poligon Riu Clar */}
                <rect
                  x="285"
                  y="215"
                  width="125"
                  height="72"
                  rx="8"
                  fill="#fcedf0"
                  stroke="#C33C54"
                  strokeWidth="1.5"
                />
                {/* Poligon Constanti */}
                <rect
                  x="165"
                  y="95"
                  width="135"
                  height="75"
                  rx="8"
                  fill="#e6eef5"
                  stroke="#254E70"
                  strokeWidth="1.5"
                />

                {/* Major Freight Highways */}
                {/* AP-7 Mediterranean Corridor */}
                <path
                  d="M40,295 Q320,255 560,210 T960,130"
                  fill="none"
                  stroke="#37718E"
                  strokeWidth="5"
                />
                {/* A-27 Port to Constanti */}
                <path
                  d="M250,490 L300,320 L240,150 L215,0"
                  fill="none"
                  stroke="#C33C54"
                  strokeWidth="4"
                />
                {/* A-7 Ring Road */}
                <path
                  d="M120,405 Q440,360 660,330 T940,260"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="3"
                  strokeDasharray="8 4"
                />
                {/* European Rail Gauge Line */}
                <path
                  d="M265,525 L325,380 L365,245 L510,135 L950,65"
                  fill="none"
                  stroke="#254E70"
                  strokeWidth="2"
                  strokeDasharray="3 5"
                />

                {/* Cartographic Zone & Road Labels */}
                <g fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="11" fill="#254E70">
                  <text x="200" y="462" fill="#9c283d">ZAL PORT TARRAGONA</text>
                  <text x="348" y="354" fill="#254E70">POLÍGON FRANCOLÍ</text>
                  <text x="302" y="234" fill="#9c283d">POLÍGON RIU CLAR</text>
                  <text x="180" y="114" fill="#254E70">POLÍGON CONSTANTÍ</text>
                  <text x="680" y="165" fill="#37718E" fontSize="12">AP-7 CORREDOR MEDITERRANI</text>
                  <text x="255" y="175" fill="#C33C54" fontSize="11">A-27</text>
                  <text x="515" y="555" fill="#254E70" fontSize="13" letterSpacing="2">MAR MEDITERRÀNIA · PORT COMERCIAL</text>
                </g>
              </svg>

              {/* Clickable Property Price Pins */}
              {filteredProperties.map((prop) => {
                const coords = prop.mapCoords || { x: 50, y: 50, gps: '41.11° N, 1.24° E' };
                const isSelected = selectedProperty.id === prop.id;
                return (
                  <button
                    key={prop.id}
                    type="button"
                    onClick={() => setSelectedPropertyId(prop.id)}
                    style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg font-mono text-xs font-extrabold tabular-nums transition-all cursor-pointer whitespace-nowrap shadow-md ${
                      isSelected
                        ? 'bg-[#C33C54] text-white z-20 scale-110 ring-4 ring-[#C33C54]/25'
                        : 'bg-white text-[#254E70] border border-[#37718E]/40 hover:border-[#C33C54] hover:text-[#C33C54] z-10'
                    }`}
                  >
                    {formatCompactPrice(prop.price)}
                  </button>
                );
              })}
            </div>

            {/* Top-Left Map Legend */}
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-lg px-3 py-2 text-[11px] text-slate-600 shadow-xs space-y-1 pointer-events-none">
              <div className="font-bold text-[#254E70]">{tPort.mapLegendTitle}</div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <Anchor className="w-3 h-3 text-[#C33C54]" /> ZAL Port
                </span>
                <span className="inline-flex items-center gap-1">
                  <Truck className="w-3 h-3 text-[#37718E]" /> AP-7 / A-27
                </span>
                <span className="inline-flex items-center gap-1">
                  <Train className="w-3 h-3 text-[#254E70]" /> UIC Rail
                </span>
              </div>
            </div>

            {/* Top-Right Zoom Controls */}
            <div className="absolute top-3 right-3 flex flex-col bg-white/95 backdrop-blur-sm border border-slate-200 rounded-lg shadow-xs overflow-hidden">
              <button
                type="button"
                onClick={() => setMapZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                className="p-2 hover:bg-slate-100 text-[#254E70] border-b border-slate-200 cursor-pointer"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setMapZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                className="p-2 hover:bg-slate-100 text-[#254E70] border-b border-slate-200 cursor-pointer"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setMapZoom(1)}
                className="p-2 hover:bg-slate-100 text-[#254E70] cursor-pointer"
                aria-label={tPort.mapReset}
                title={tPort.mapReset}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bottom Selected Property Quick Overlay Card */}
            <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 bg-white/98 backdrop-blur-md border border-slate-200 rounded-xl p-3.5 shadow-lg flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#254E70] shrink-0">
                  <SafeImage
                    src={selectedProperty.image}
                    alt={selectedProperty.title}
                    fallbackTitle={selectedProperty.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <span className="font-semibold text-[#37718E]">
                      {selectedProperty.neighborhood}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{selectedProperty.mapCoords?.gps}</span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#254E70] truncate">
                    {selectedProperty.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs font-mono tabular-nums mt-0.5">
                    <span className="font-extrabold text-[#254E70]">
                      {formatPrice(selectedProperty.price)}
                    </span>
                    <span className="text-slate-500">
                      {selectedProperty.surface.toLocaleString('ca-ES')} m²
                    </span>
                    {selectedProperty.loadingDocks !== undefined && (
                      <span className="text-slate-500 hidden md:inline">
                        {selectedProperty.loadingDocks} molls
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onCalculateMortgage(selectedProperty)}
                  className="px-3 py-2 text-xs font-semibold text-[#254E70] bg-[#37718E]/10 hover:bg-[#37718E]/20 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Calculator className="w-3.5 h-3.5 text-[#37718E]" />
                  <span>{tPort.simulateBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRightMode('sheet')}
                  className="px-4 py-2 text-xs font-bold text-white bg-[#C33C54] hover:bg-[#a62e44] rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{tPort.viewSheetBtn}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODE 2: SELECTED PROPERTY TECHNICAL SHEET (FITXA TÈCNICA) */}
        {rightMode === 'sheet' && (
          <div className="flex-1 overflow-y-auto">
            {/* Compact Hero Photo Header */}
            <div className="relative h-56 sm:h-64 w-full bg-[#254E70] overflow-hidden shrink-0">
              <SafeImage
                src={selectedProperty.image}
                alt={selectedProperty.title}
                fallbackTitle={selectedProperty.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1b3a54]/95 via-[#254E70]/40 to-transparent" />

              <div className="absolute bottom-4 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-sky-200 font-semibold mb-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {selectedProperty.neighborhood} · {selectedProperty.address}
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold tracking-tight leading-snug">
                    {selectedProperty.title}
                  </h2>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <div className="text-[11px] uppercase tracking-wider text-slate-200">
                    {tCat.priceLabel}
                  </div>
                  <div className="text-2xl font-extrabold font-mono tabular-nums text-white">
                    {formatPrice(selectedProperty.price)}
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Content Body */}
            <div className="p-5 sm:p-6 space-y-6">
              {/* Immediate Action Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onCalculateMortgage(selectedProperty)}
                    className="px-4 py-2 text-xs font-bold text-white bg-[#C33C54] hover:bg-[#a62e44] rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    <span>{tPort.simulateBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenFullModal(selectedProperty)}
                    className="px-3.5 py-2 text-xs font-semibold text-white bg-[#254E70] hover:bg-[#1b3a54] rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-sky-200" />
                    <span>{tPort.visitBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRightMode('map')}
                    className="px-3.5 py-2 text-xs font-semibold text-[#254E70] bg-white border border-slate-200 hover:bg-slate-50 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <MapIcon className="w-3.5 h-3.5 text-[#37718E]" />
                    <span>{tPort.viewOnMapBtn}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleSaveProperty(selectedProperty.id)}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isSelectedSaved
                      ? 'bg-[#C33C54]/10 text-[#C33C54] border-[#C33C54]/30'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{isSelectedSaved ? tPort.savedBtn : tPort.saveBtn}</span>
                </button>
              </div>

              {/* 4 Key KPI Numbers Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-slate-500">
                    <Layers className="w-3.5 h-3.5 text-[#37718E]" />
                    <span>Superfície</span>
                  </div>
                  <div className="text-base font-extrabold font-mono tabular-nums text-[#254E70] mt-1">
                    {selectedProperty.surface.toLocaleString('ca-ES')} m²
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-slate-500">
                    <Truck className="w-3.5 h-3.5 text-[#37718E]" />
                    <span>
                      {selectedProperty.loadingDocks !== undefined ? 'Molls' : 'Parcel·la'}
                    </span>
                  </div>
                  <div className="text-base font-extrabold font-mono tabular-nums text-[#254E70] mt-1">
                    {selectedProperty.loadingDocks !== undefined
                      ? `${selectedProperty.loadingDocks} TIR`
                      : selectedProperty.plotSurface
                        ? `${selectedProperty.plotSurface.toLocaleString('ca-ES')} m²`
                        : 'Clau 14b'}
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-slate-500">
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#37718E]" />
                    <span>Alçada Lliure</span>
                  </div>
                  <div className="text-base font-extrabold font-mono tabular-nums text-[#254E70] mt-1">
                    {selectedProperty.clearHeight ? `${selectedProperty.clearHeight} m` : '14 m máx.'}
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase text-slate-500">
                    <Zap className="w-3.5 h-3.5 text-[#37718E]" />
                    <span>Certificació</span>
                  </div>
                  <div className="text-base font-extrabold font-mono text-[#C33C54] mt-1">
                    CEE {selectedProperty.energyRating}
                  </div>
                </div>
              </div>

              {/* Technical Spec Table (Zero long marketing fluff) */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#254E70] mb-2.5">
                  {tPort.specsTitle}
                </h3>
                <dl className="border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-2.5 bg-slate-50/70">
                    <dt className="font-semibold text-slate-500">{tPort.cadastralLabel}</dt>
                    <dd className="sm:col-span-2 font-mono font-semibold text-[#254E70]">
                      {selectedProperty.cadastralRef || '—'}
                    </dd>
                  </div>
                  {selectedProperty.powerCapacity && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-2.5 bg-white">
                      <dt className="font-semibold text-slate-500 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-[#37718E] shrink-0" />
                        <span>{tPort.powerLabel}</span>
                      </dt>
                      <dd className="sm:col-span-2 font-medium text-slate-900">
                        {selectedProperty.powerCapacity}
                      </dd>
                    </div>
                  )}
                  {selectedProperty.fireProtection && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-2.5 bg-slate-50/70">
                      <dt className="font-semibold text-slate-500 flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5 text-[#C33C54] shrink-0" />
                        <span>{tPort.pciLabel}</span>
                      </dt>
                      <dd className="sm:col-span-2 font-medium text-slate-900">
                        {selectedProperty.fireProtection}
                      </dd>
                    </div>
                  )}
                  {selectedProperty.maneuverYard && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-2.5 bg-white">
                      <dt className="font-semibold text-slate-500">{tPort.yardLabel}</dt>
                      <dd className="sm:col-span-2 font-mono font-semibold text-[#254E70]">
                        {selectedProperty.maneuverYard.toLocaleString('ca-ES')} m²
                      </dd>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-2.5 bg-slate-50/70">
                    <dt className="font-semibold text-slate-500 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#37718E] shrink-0" />
                      <span>{tPort.urbanLabel}</span>
                    </dt>
                    <dd className="sm:col-span-2 font-medium text-slate-900">
                      {selectedProperty.urbanisticStatus}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-2.5 bg-white">
                    <dt className="font-semibold text-slate-500 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#C33C54] shrink-0" />
                      <span>{tPort.portLabel}</span>
                    </dt>
                    <dd className="sm:col-span-2 font-medium text-slate-900">
                      {selectedProperty.customsLogisticsAdvantage}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Concise Operational Highlights */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#254E70] mb-2.5">
                  {tPort.featuresTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedProperty.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 border border-slate-200/80 rounded-lg p-2.5"
                    >
                      <Check className="w-3.5 h-3.5 text-[#C33C54] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
