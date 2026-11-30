'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  Package,
  Truck,
  CheckCircle2,
  MapPin,
  Calendar,
  ArrowRight,
  AlertCircle,
  Warehouse,
  ShieldCheck,
  Loader2,
  Building2,
} from 'lucide-react';
import { Language, TRANSLATIONS } from '../../i18n/translations';

const SHEETDB_API_URL = 'https://sheetdb.io/api/v1/ykjvkulqxj97y';

interface TrackingRecord {
  tracking_code?: string;
  client?: string;
  origin?: string;
  origen?: string;
  destination?: string;
  desti?: string;
  destí?: string;
  eta?: string;
  data_prevista?: string;
  location?: string;
  ubicacio_actual?: string;
  ubicació_actual?: string;
  status?: string;
  estat?: string;
}

interface TrackingPageProps {
  currentLang?: Language;
  initialCode?: string;
}

interface ProgressConfig {
  percent: number;
  barColorClass: string;
  textColorClass: string;
  borderColorClass: string;
  bgSoftClass: string;
  stepIndex: 1 | 2 | 3;
  displayLabel: string;
}

function getStatusProgress(rawStatus: string, lang: Language): ProgressConfig {
  const normalized = rawStatus
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const t = TRANSLATIONS[lang].tracking;

  if (
    normalized.includes('lliurat') ||
    normalized.includes('entregat') ||
    normalized.includes('delivered') ||
    normalized.includes('venut')
  ) {
    return {
      percent: 100,
      barColorClass: 'bg-emerald-600',
      textColorClass: 'text-emerald-700',
      borderColorClass: 'border-emerald-200',
      bgSoftClass: 'bg-emerald-50',
      stepIndex: 3,
      displayLabel: rawStatus || t.stepDelivered,
    };
  }

  if (
    normalized.includes('transit') ||
    normalized.includes('en negociacio') ||
    normalized.includes('en ruta')
  ) {
    return {
      percent: 50,
      barColorClass: 'bg-blue-600',
      textColorClass: 'text-blue-700',
      borderColorClass: 'border-blue-200',
      bgSoftClass: 'bg-blue-50',
      stepIndex: 2,
      displayLabel: rawStatus || t.stepTransit,
    };
  }

  // Default / "En magatzem" / "En cartera" -> 10%
  return {
    percent: 10,
    barColorClass: 'bg-amber-500',
    textColorClass: 'text-amber-700',
    borderColorClass: 'border-amber-200',
    bgSoftClass: 'bg-amber-50',
    stepIndex: 1,
    displayLabel: rawStatus || t.stepWarehouse,
  };
}

export function TrackingPage({ currentLang = 'ca', initialCode }: TrackingPageProps) {
  const [trackingInput, setTrackingInput] = useState(initialCode || '');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<TrackingRecord | null>(null);
  const [searchedCode, setSearchedCode] = useState('');

  const t = TRANSLATIONS[currentLang].tracking;

  const executeSearch = async (codeToSearch: string) => {
    const trimmed = codeToSearch.trim();
    if (!trimmed) {
      setResult(null);
      setErrorMsg(TRANSLATIONS[currentLang].tracking.emptyInputError);
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setResult(null);
    setSearchedCode(trimmed);

    try {
      const response = await fetch(
        `${SHEETDB_API_URL}/search?tracking_code=${encodeURIComponent(trimmed)}`
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data: unknown = await response.json();

      if (Array.isArray(data) && data.length > 0) {
        setResult(data[0] as TrackingRecord);
      } else {
        setErrorMsg(TRANSLATIONS[currentLang].tracking.notFoundError);
      }
    } catch {
      setErrorMsg(TRANSLATIONS[currentLang].tracking.networkError);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialCode && initialCode.trim()) {
      setTrackingInput(initialCode.trim());
      executeSearch(initialCode.trim());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(trackingInput);
  };

  const handleQuickSample = (code: string) => {
    setTrackingInput(code);
    executeSearch(code);
  };

  const originVal = result?.origin || result?.origen || '—';
  const destinationVal = result?.destination || result?.desti || result?.destí || '—';
  const etaVal = result?.eta || result?.data_prevista || '—';
  const locationVal =
    result?.location || result?.ubicacio_actual || result?.ubicació_actual || '—';
  const statusVal = result?.status || result?.estat || 'En magatzem';
  const clientVal = result?.client;
  const codeVal = result?.tracking_code || searchedCode;

  const progress = result ? getStatusProgress(statusVal, currentLang) : null;

  return (
    <section id="tracking" className="bg-slate-50 min-h-[78vh] border-b border-slate-200">
      {/* Institutional Dark Header + Search Hero */}
      <div className="bg-[#254E70] text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-200 mb-2">
              {t.tagline}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white text-balance mb-3">
              {t.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mb-8">
              {t.subtitle}
            </p>
          </div>

          {/* Search Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-2 sm:p-2.5 rounded-xl shadow-lg border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-3xl"
          >
            <div className="relative flex-1 flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder={t.placeholder}
                aria-label={t.inputLabel}
                className="w-full pl-11 pr-4 py-3 text-sm sm:text-base text-[#254E70] placeholder:text-slate-400 bg-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-[#37718E] font-mono"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#C33C54] hover:bg-[#a62e44] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.searchingBtn}</span>
                </>
              ) : (
                <>
                  <span>{t.searchBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Subtle inline sample codes helper (unboxed typographic links) */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-200">
            <span>{t.sampleHint}</span>
            {['EXP-001', 'EXP-002', 'EXP-003'].map((code, idx) => (
              <React.Fragment key={code}>
                {idx > 0 && <span aria-hidden="true">·</span>}
                <button
                  type="button"
                  onClick={() => handleQuickSample(code)}
                  className="font-mono font-semibold text-sky-200 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                >
                  {code}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Corporate accent bottom border (#C33C54 · #37718E · #254E70) */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#C33C54] via-[#37718E] to-[#C33C54]" />
      </div>

      {/* Results & Feedback Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Error State */}
        {errorMsg && !loading && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 rounded-xl p-5 sm:p-6 flex items-start gap-4 max-w-3xl"
          >
            <div className="p-2 bg-red-100 rounded-lg text-red-600 shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-red-800">{errorMsg}</h2>
              <p className="text-xs sm:text-sm text-red-700 mt-1">
                {t.notFoundHelp}
              </p>
            </div>
          </div>
        )}

        {/* Result Card */}
        {result && progress && !loading && (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            {/* Top Record Header */}
            <div className="px-6 sm:px-8 py-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/60">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">
                  <span>{t.trackingCodeLabel}</span>
                  {clientVal && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-700">{clientVal}</span>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <Package className="w-6 h-6 text-[#C33C54] shrink-0" />
                  <h2 className="text-2xl font-extrabold font-mono tracking-tight text-[#254E70] tabular-nums">
                    {codeVal}
                  </h2>
                </div>
              </div>

              {/* Status Summary Readout (Icon + Text + Percent) */}
              <div
                className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border ${progress.bgSoftClass} ${progress.borderColorClass}`}
              >
                {progress.stepIndex === 3 ? (
                  <CheckCircle2 className={`w-5 h-5 shrink-0 ${progress.textColorClass}`} />
                ) : progress.stepIndex === 2 ? (
                  <Truck className={`w-5 h-5 shrink-0 ${progress.textColorClass}`} />
                ) : (
                  <Warehouse className={`w-5 h-5 shrink-0 ${progress.textColorClass}`} />
                )}
                <div className="leading-tight">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {t.statusLabel}
                  </div>
                  <div className={`text-sm font-bold ${progress.textColorClass}`}>
                    {progress.displayLabel}{' '}
                    <span className="font-mono tabular-nums">({progress.percent}%)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Progress Timeline */}
            <div className="px-6 sm:px-8 py-7 border-b border-slate-100">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-3">
                <span>{t.timelineTitle}</span>
                <span className={`font-mono tabular-nums font-bold ${progress.textColorClass}`}>
                  {progress.percent}%
                </span>
              </div>

              {/* Progress Bar Track */}
              <div
                className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/80"
                role="progressbar"
                aria-valuenow={progress.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={progress.displayLabel}
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-out ${progress.barColorClass}`}
                  style={{ width: `${progress.percent}%` }}
                />
              </div>

              {/* 3 Timeline Milestones */}
              <div className="grid grid-cols-3 gap-3 mt-5">
                {/* Step 1: En magatzem (10%) */}
                <div className="flex items-start gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      progress.stepIndex >= 1
                        ? progress.stepIndex === 1
                          ? 'bg-amber-500 border-amber-600 text-white'
                          : 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-slate-100 border-slate-200 text-slate-400'
                    }`}
                  >
                    <Warehouse className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">
                      {t.stepWarehouse}
                    </div>
                    <div className="text-[11px] font-mono tabular-nums text-slate-500">10%</div>
                  </div>
                </div>

                {/* Step 2: En trànsit (50%) */}
                <div className="flex items-start gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      progress.stepIndex >= 2
                        ? progress.stepIndex === 2
                          ? 'bg-blue-600 border-blue-700 text-white'
                          : 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-slate-100 border-slate-200 text-slate-400'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-xs font-bold truncate ${
                        progress.stepIndex >= 2 ? 'text-slate-900' : 'text-slate-400'
                      }`}
                    >
                      {t.stepTransit}
                    </div>
                    <div className="text-[11px] font-mono tabular-nums text-slate-500">50%</div>
                  </div>
                </div>

                {/* Step 3: Lliurat (100%) */}
                <div className="flex items-start gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      progress.stepIndex === 3
                        ? 'bg-emerald-600 border-emerald-700 text-white'
                        : 'bg-slate-100 border-slate-200 text-slate-400'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-xs font-bold truncate ${
                        progress.stepIndex === 3 ? 'text-emerald-700' : 'text-slate-400'
                      }`}
                    >
                      {t.stepDelivered}
                    </div>
                    <div className="text-[11px] font-mono tabular-nums text-slate-500">100%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Key Operational Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  <Building2 className="w-4 h-4 text-[#C33C54] shrink-0" />
                  <span>{t.originLabel}</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-[#254E70] leading-snug">
                  {originVal}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  <ArrowRight className="w-4 h-4 text-[#37718E] shrink-0" />
                  <span>{t.destinationLabel}</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-[#254E70] leading-snug">
                  {destinationVal}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  <Calendar className="w-4 h-4 text-[#C33C54] shrink-0" />
                  <span>{t.etaLabel}</span>
                </div>
                <div className="text-sm sm:text-base font-bold font-mono tabular-nums text-[#254E70] leading-snug">
                  {etaVal}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  <MapPin className="w-4 h-4 text-[#37718E] shrink-0" />
                  <span>{t.locationLabel}</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-[#254E70] leading-snug">
                  {locationVal}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Initial Idle / Institutional Trust Section */}
        {!result && !errorMsg && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <ShieldCheck className="w-6 h-6 text-[#C33C54] mb-3" />
              <h3 className="text-sm font-bold text-[#254E70] mb-1.5">{t.trust1Title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.trust1Desc}</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <Truck className="w-6 h-6 text-[#37718E] mb-3" />
              <h3 className="text-sm font-bold text-[#254E70] mb-1.5">{t.trust2Title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.trust2Desc}</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <CheckCircle2 className="w-6 h-6 text-[#254E70] mb-3" />
              <h3 className="text-sm font-bold text-[#254E70] mb-1.5">{t.trust3Title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.trust3Desc}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default TrackingPage;
