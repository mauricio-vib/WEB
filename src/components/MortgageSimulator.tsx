import React, { useState, useMemo, useEffect } from 'react';
import {
  Calculator,
  ArrowRight,
  Percent,
} from 'lucide-react';
import { Property } from '../types';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface MortgageSimulatorProps {
  currentLang: Language;
  initialProperty?: Property | null;
  onRequestPreapproval: (data: {
    propertyTitle: string;
    propertyPrice: number;
    downPayment: number;
    loanAmount: number;
    monthlyPayment: number;
    years: number;
    interestRate: number;
  }) => void;
}

export const MortgageSimulator: React.FC<MortgageSimulatorProps> = ({
  currentLang,
  initialProperty,
  onRequestPreapproval,
}) => {
  // Simulator inputs
  const [propertyPrice, setPropertyPrice] = useState<number>(initialProperty ? initialProperty.price : 1850000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(25);
  const [years, setYears] = useState<number>(15);
  const [financingType, setFinancingType] = useState<'hipoteca_societats' | 'leasing_immobiliari'>('leasing_immobiliari');
  const [interestRate, setInterestRate] = useState<number>(3.25);
  const [vatReverseCharge, setVatReverseCharge] = useState<boolean>(true);

  const t = TRANSLATIONS[currentLang].simulator;

  // If initialProperty changes, update price
  useEffect(() => {
    if (initialProperty) {
      setPropertyPrice(initialProperty.price);
    }
  }, [initialProperty]);

  // Down payment in Euros
  const downPayment = useMemo(() => {
    return Math.round((propertyPrice * downPaymentPercent) / 100);
  }, [propertyPrice, downPaymentPercent]);

  // Loan amount
  const loanAmount = useMemo(() => {
    return Math.max(0, propertyPrice - downPayment);
  }, [propertyPrice, downPayment]);

  // French Amortization calculation for corporate asset
  const {
    monthlyPayment,
    totalPaid,
    totalInterest,
    taxFee,
    notaryRegistryCorporate,
    appraisalFee,
    totalExpenses,
    totalCashRequired,
    corporateTaxSavingsAnnual,
    recommendedAnnualEBITDA,
  } = useMemo(() => {
    const monthlyRate = (interestRate / 100) / 12;
    const numberOfPayments = years * 12;

    let monthly = 0;
    if (loanAmount <= 0) {
      monthly = 0;
    } else if (monthlyRate === 0) {
      monthly = loanAmount / numberOfPayments;
    } else {
      const factor = Math.pow(1 + monthlyRate, numberOfPayments);
      monthly = loanAmount * (monthlyRate * factor) / (factor - 1);
    }

    const totalRepaid = monthly * numberOfPayments;
    const interest = totalRepaid - loanAmount;

    // Corporate Taxes:
    const tax = vatReverseCharge ? propertyPrice * 0.015 : propertyPrice * 0.10;
    const notary = 3500;
    const appraisal = 1200;
    const expenses = tax + notary + appraisal;

    const initialCash = downPayment + expenses;

    // Corporate tax savings in Corporate Income Tax (25%)
    const annualInterestAvg = interest / years;
    const buildingDepreciationAnnual = (propertyPrice * 0.70) * 0.03;
    const deductibleAnnual = annualInterestAvg + buildingDepreciationAnnual;
    const taxSavings = deductibleAnnual * 0.25;

    // Recommended company annual EBITDA
    const annualDebtService = monthly * 12;
    const recommendedEBITDA = annualDebtService / 0.25;

    return {
      monthlyPayment: Math.round(monthly),
      totalPaid: Math.round(totalRepaid),
      totalInterest: Math.round(interest),
      taxFee: Math.round(tax),
      notaryRegistryCorporate: notary,
      appraisalFee: appraisal,
      totalExpenses: Math.round(expenses),
      totalCashRequired: Math.round(initialCash),
      corporateTaxSavingsAnnual: Math.round(taxSavings),
      recommendedAnnualEBITDA: Math.round(recommendedEBITDA),
    };
  }, [propertyPrice, downPayment, loanAmount, interestRate, years, vatReverseCharge]);

  const formatEuro = (amount: number) => {
    const locale = currentLang === 'en' ? 'en-US' : currentLang === 'de' ? 'de-DE' : currentLang === 'fr' ? 'fr-FR' : 'ca-ES';
    return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(amount);
  };

  const handleApplyPreapproval = () => {
    onRequestPreapproval({
      propertyTitle: initialProperty ? initialProperty.title : 'Actiu Industrial / Logístic Tarragona',
      propertyPrice,
      downPayment,
      loanAmount,
      monthlyPayment,
      years,
      interestRate,
    });
  };

  return (
    <section id="hipoteca" className="py-16 bg-slate-100/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C33C54] mb-2">
            <span>{t.tagline}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#37718E]">{t.subtagline}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[#254E70] tracking-tight sm:text-4xl text-balance">
            {t.title}
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
            {t.subtitle}
          </p>

          {initialProperty && (
            <div className="mt-4 p-3 bg-[#37718E]/10 border border-[#37718E]/30 rounded-lg flex items-center justify-between">
              <div className="text-xs text-[#254E70]">
                <span className="font-semibold">{t.loadedAsset}:</span> {initialProperty.title} ({formatEuro(initialProperty.price)})
              </div>
              <button
                onClick={() => setPropertyPrice(1850000)}
                className="text-xs text-[#C33C54] hover:text-[#a62e44] font-semibold underline"
              >
                {t.resetAsset}
              </button>
            </div>
          )}
        </div>

        {/* Main Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
            {/* 1. Property Price */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="price-range" className="text-xs font-bold uppercase text-slate-800">
                  {t.assetPrice}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="300000"
                    max="10000000"
                    step="50000"
                    value={propertyPrice}
                    onChange={(e) => setPropertyPrice(Math.max(0, Number(e.target.value)))}
                    className="w-44 px-3 py-1.5 text-right font-mono text-sm font-bold border border-slate-300 rounded-lg text-[#254E70] focus:ring-2 focus:ring-[#37718E] focus:outline-none"
                  />
                  <span className="absolute right-10 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-xs">€</span>
                </div>
              </div>
              <input
                id="price-range"
                type="range"
                min="500000"
                max="5000000"
                step="50000"
                value={propertyPrice}
                onChange={(e) => setPropertyPrice(Number(e.target.value))}
                className="w-full accent-[#C33C54] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
                <span>500.000 €</span>
                <span>2.500.000 €</span>
                <span>5.000.000 €</span>
              </div>
            </div>

            {/* 2. Down Payment */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <label htmlFor="down-payment-range" className="text-xs font-bold uppercase text-[#254E70]">
                    {t.downPayment}
                  </label>
                  <p className="text-[11px] text-slate-500">{t.downPaymentHint}</p>
                </div>
                <div className="text-right">
                  <span className="font-mono text-sm font-bold text-[#254E70]">{formatEuro(downPayment)}</span>
                  <span className="text-xs text-slate-500 ml-1">({downPaymentPercent}%)</span>
                </div>
              </div>
              <input
                id="down-payment-range"
                type="range"
                min="15"
                max="50"
                step="5"
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full accent-[#C33C54] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
                <span>15%</span>
                <span className="text-[#C33C54] font-semibold">25% ({t.recommendedRatio})</span>
                <span>35%</span>
                <span>50%</span>
              </div>
            </div>

            {/* 3. Financing Type & Term */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase text-slate-800">
                  {t.instrumentLabel}
                </span>
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                  <button
                    onClick={() => setFinancingType('leasing_immobiliari')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                      financingType === 'leasing_immobiliari'
                        ? 'bg-white text-slate-900 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.leasing}
                  </button>
                  <button
                    onClick={() => setFinancingType('hipoteca_societats')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                      financingType === 'hipoteca_societats'
                        ? 'bg-white text-slate-900 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.mortgage}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase text-slate-700">
                  {t.termLabel}
                </label>
                <span className="font-mono text-sm font-bold text-slate-900">{years} {t.years}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[10, 12, 15, 20].map((term) => (
                  <button
                    key={term}
                    onClick={() => setYears(term)}
                    className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                      years === term
                        ? 'bg-[#254E70] text-white border-[#254E70] shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {term} {t.years}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Interest Rate */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex justify-between text-xs mb-1">
                <span className="font-bold text-[#254E70] uppercase">{t.rateLabel}</span>
                <span className="font-mono font-bold text-[#254E70]">{interestRate.toFixed(2)} %</span>
              </div>
              <input
                type="range"
                min="2.0"
                max="5.5"
                step="0.05"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-[#C33C54] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1">
                <span>2.00%</span>
                <span>3.25% ({t.avgRateHint})</span>
                <span>5.50%</span>
              </div>
            </div>

            {/* 5. VAT Reverse Charge */}
            <div className="pt-4 border-t border-slate-100 flex items-start gap-3 bg-[#37718E]/10 border border-[#37718E]/25 p-3.5 rounded-lg">
              <input
                id="vat-reverse"
                type="checkbox"
                checked={vatReverseCharge}
                onChange={(e) => setVatReverseCharge(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-[#37718E] text-[#C33C54] focus:ring-[#C33C54]"
              />
              <label htmlFor="vat-reverse" className="text-xs text-slate-800 cursor-pointer leading-snug">
                <span className="font-bold text-[#254E70]">{t.vatCheckboxTitle}</span>
                <span className="block text-slate-600 mt-0.5">
                  {t.vatCheckboxDesc}
                </span>
              </label>
            </div>
          </div>

          {/* Results Summary Box (5 cols) */}
          <div className="lg:col-span-5 bg-[#254E70] text-white rounded-xl border border-[#37718E]/50 p-6 sm:p-8 flex flex-col justify-between shadow-md relative overflow-hidden">
            {/* Top corporate accent bar (#C33C54 · #37718E) */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#C33C54] via-[#37718E] to-[#C33C54]" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-sky-200 uppercase tracking-wider">
                  {t.resultHeading}
                </span>
                <span className="text-xs text-slate-300 font-mono">
                  {years} {t.years} · {interestRate.toFixed(2)}% TIN
                </span>
              </div>

              {/* Main Monthly Payment Metric */}
              <div className="mb-6 p-4 bg-[#1b3a54]/85 rounded-xl border border-[#37718E]/50">
                <span className="text-xs text-slate-300 block mb-1">{t.monthlyQuota}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono tabular-nums tracking-tight">
                    {formatEuro(monthlyPayment)}
                  </span>
                  <span className="text-xs text-slate-300">/ mes</span>
                </div>
                <span className="text-[11px] text-sky-200 font-mono mt-1 block">
                  {t.monthlySub}
                </span>
              </div>

              {/* Capital & Loan Breakdown */}
              <div className="space-y-3 text-xs mb-6">
                <div className="flex justify-between py-1 border-b border-white/15">
                  <span className="text-slate-300">{t.financedCapital}</span>
                  <span className="font-mono font-bold text-white tabular-nums">{formatEuro(loanAmount)}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/15">
                  <span className="text-slate-300">{t.deductibleInterests}</span>
                  <span className="font-mono font-bold text-sky-200 tabular-nums">{formatEuro(totalInterest)}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/15">
                  <span className="text-slate-300">{t.totalRepaid} {years} {t.years}:</span>
                  <span className="font-mono font-bold text-white tabular-nums">{formatEuro(totalPaid)}</span>
                </div>
              </div>

              {/* Fiscal Advantages Strip */}
              <div className="bg-[#37718E]/30 border border-[#37718E] p-4 rounded-xl mb-6 space-y-2">
                <div className="text-xs font-bold text-sky-100 uppercase tracking-wide flex items-center gap-1.5">
                  <Percent className="w-4 h-4 text-sky-200" />
                  <span>{t.taxSavingsHeading}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-100">
                  <span>{t.taxSavingsAnnual}</span>
                  <span className="font-mono font-bold text-white tabular-nums">~ {formatEuro(corporateTaxSavingsAnnual)} / any</span>
                </div>
                <p className="text-[10px] text-slate-200">
                  {t.taxSavingsFootnote}
                </p>
              </div>

              {/* Purchase Taxes for Business */}
              <div className="bg-[#1b3a54]/60 p-4 rounded-xl border border-white/15 mb-6 space-y-2">
                <div className="text-xs font-bold text-sky-200 uppercase tracking-wide">
                  {t.expensesHeading}
                </div>
                <div className="flex justify-between text-xs text-slate-200">
                  <span>Tribut ({vatReverseCharge ? t.taxesAjd : t.taxesItp}):</span>
                  <span className="font-mono font-semibold tabular-nums">{formatEuro(taxFee)}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-200">
                  <span>{t.notaryRegistry}</span>
                  <span className="font-mono font-semibold tabular-nums">{formatEuro(notaryRegistryCorporate)}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-200">
                  <span>{t.appraisal}</span>
                  <span className="font-mono font-semibold tabular-nums">{formatEuro(appraisalFee)}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-white pt-2 border-t border-white/15">
                  <span>{t.totalInitExpenses}</span>
                  <span className="font-mono tabular-nums text-sky-200">{formatEuro(totalExpenses)}</span>
                </div>
              </div>

              {/* Total Initial Cash Required */}
              <div className="p-4 bg-[#C33C54]/20 border border-[#C33C54]/60 rounded-xl mb-6">
                <span className="text-[11px] font-semibold text-rose-100 block mb-1 uppercase tracking-wide">
                  {t.treasuryRequired}
                </span>
                <div className="text-2xl font-extrabold text-white font-mono tabular-nums">
                  {formatEuro(totalCashRequired)}
                </div>
                <p className="text-[11px] text-slate-200 mt-1">
                  {t.treasuryDetails}
                </p>
              </div>

              {/* EBITDA Recommended */}
              <div className="text-xs text-slate-200 p-3 bg-[#1b3a54]/50 rounded-lg border border-white/10">
                <span className="text-slate-300">{t.ebitdaLabel} </span>
                <span className="font-bold font-mono text-sky-200 tabular-nums">
                  &ge; {formatEuro(recommendedAnnualEBITDA)}
                </span>
                <span className="block text-[11px] text-slate-300 mt-0.5">
                  {t.ebitdaFootnote}
                </span>
              </div>
            </div>

            {/* CTA Preapproval Button */}
            <div className="pt-6 mt-6 border-t border-white/15">
              <button
                onClick={handleApplyPreapproval}
                className="w-full py-3.5 px-4 text-xs font-bold text-white bg-[#C33C54] hover:bg-[#a62e44] rounded-lg transition-all shadow-md flex items-center justify-center gap-2"
              >
                <span>{t.applyPreapprovalBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[10px] text-center text-slate-300 mt-2">
                {t.confidentialNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
