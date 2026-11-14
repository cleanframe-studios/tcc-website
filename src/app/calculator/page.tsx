"use client";

import { useEffect, useRef, useState } from 'react';
import { Calculator as CalcIcon, Check, ChevronDown, Coins, RotateCcw, ShieldCheck, X } from 'lucide-react';

type CalculatorMode = 'individual' | 'vat' | 'company';
type NumericInput = number | '';

const legalParameters = {
  taxYear: 2026,
  effectiveFrom: '2026-01-01',
  sourceReference: 'Nigeria Tax Act 2025, Fourth Schedule; JTB 2026 PIT Guidelines',
  minimumWageMonthly: 70000,
  rentReliefRate: 0.2,
  rentReliefCap: 500000,
  vatRate: 0.075,
  pitBands: [
    { limit: 800000, rate: 0 },
    { limit: 2200000, rate: 0.15 },
    { limit: 9000000, rate: 0.18 },
    { limit: 13000000, rate: 0.21 },
    { limit: 25000000, rate: 0.23 },
    { limit: Infinity, rate: 0.25 }
  ]
};

const formatNaira = (amount: number) =>
  new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(Math.max(0, amount));

const toNumber = (value: NumericInput) => typeof value === 'number' ? value : 0;
const formatInputValue = (value: NumericInput) => value === '' ? '' : value.toLocaleString('en-NG');

const calculateProgressiveTax = (chargeableIncome: number) => {
  let remaining = Math.max(0, chargeableIncome);
  let tax = 0;
  for (const band of legalParameters.pitBands) {
    const taxableInBand = Math.min(remaining, band.limit);
    tax += taxableInBand * band.rate;
    remaining -= taxableInBand;
    if (remaining <= 0) break;
  }
  return tax;
};

function MoneyInput({ label, value, onChange }: { label: string; value: NumericInput; onChange: (value: NumericInput) => void }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600">{label}</span>
      <div className="relative">
        <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 font-bold">N</span>
        <input
          type="text"
          inputMode="decimal"
          value={formatInputValue(value)}
          onChange={(event) => {
            const rawValue = event.target.value.replace(/,/g, '');
            onChange(rawValue === '' ? '' : Math.max(0, Number(rawValue) || 0));
          }}
          className="w-full rounded-2xl border border-slate-300 bg-white py-3.5 pl-10 pr-4 font-bold text-slate-900 transition-colors focus:border-amber-500 focus:outline-none"
        />
      </div>
    </label>
  );
}

function ResultPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="rounded-3xl border border-white/15 bg-blue-950 p-6 text-white shadow-2xl sm:p-8"><h2 className="mb-6 flex items-center gap-2 text-xl font-extrabold text-white"><Coins className="h-5 w-5 text-amber-400" /> {title}</h2><div className="space-y-4">{children}</div></div>;
}

function ResultRow({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return <div className="flex justify-between items-center gap-4 pb-3 border-b border-white/10"><span className="text-sm text-blue-200">{label}</span><span className={`text-right font-extrabold ${highlight ? 'text-amber-300 text-lg' : 'text-white'}`}>{value}</span></div>;
}

function SelectInput({ label, value, options, onChange }: { label: string; value: string; options: readonly (readonly [string, string])[]; onChange: (value: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const listboxId = `calculator-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-options`;
  const labelId = `${listboxId}-label`;
  const valueId = `${listboxId}-value`;
  const selectedOption = options.find(([optionValue]) => optionValue === value) ?? options[0];
  const selectedIndex = options.findIndex(([optionValue]) => optionValue === value);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div ref={containerRef} className="relative block">
      <span id={labelId} className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600">{label}</span>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-labelledby={`${labelId} ${valueId}`}
        onClick={() => setIsOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            setIsOpen(true);
            requestAnimationFrame(() => optionRefs.current[selectedIndex]?.focus());
          } else if (event.key === 'Escape' && isOpen) {
            event.preventDefault();
            setIsOpen(false);
          }
        }}
        className={`tcc-control flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left font-bold text-slate-900 transition-all duration-200 ${isOpen ? 'border-amber-500 bg-white shadow-[0_0_0_3px_rgba(201,158,59,0.13)]' : 'border-slate-300 bg-white hover:border-slate-400'}`}
      >
        <span id={valueId}>{selectedOption?.[1]}</span>
        <ChevronDown className={`w-4 h-4 shrink-0 text-amber-300 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div
        id={listboxId}
        role="listbox"
        aria-label={label}
        aria-hidden={!isOpen}
        inert={!isOpen}
        data-open={isOpen}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            setIsOpen(false);
            triggerRef.current?.focus();
          } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            const currentIndex = optionRefs.current.findIndex((option) => option === document.activeElement);
            const direction = event.key === 'ArrowDown' ? 1 : -1;
            const nextIndex = (currentIndex + direction + options.length) % options.length;
            optionRefs.current[nextIndex]?.focus();
          } else if (event.key === 'Home' || event.key === 'End') {
            event.preventDefault();
            const edgeIndex = event.key === 'Home' ? 0 : options.length - 1;
            optionRefs.current[edgeIndex]?.focus();
          }
        }}
        onBlur={(event) => {
          if (event.relatedTarget instanceof Node && containerRef.current && !containerRef.current.contains(event.relatedTarget)) {
            setIsOpen(false);
          }
        }}
        className="calculator-select-menu absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-white/15 bg-slate-950/95 p-1.5 shadow-2xl backdrop-blur-xl"
      >
        {options.map(([optionValue, optionLabel], index) => {
          const isSelected = optionValue === value;
          return (
            <button
              key={optionValue}
              ref={(element) => { optionRefs.current[index] = element; }}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => {
                onChange(optionValue);
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm transition-colors ${isSelected ? 'bg-amber-400 text-blue-950' : 'text-blue-100 hover:bg-white/10 hover:text-white'}`}
            >
              <span>{optionLabel}</span>
              {isSelected && <Check className="w-4 h-4" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Calculator() {
  const [mode, setMode] = useState<CalculatorMode>('individual');
  const [showAdvancedIndividualInputs, setShowAdvancedIndividualInputs] = useState(false);
  const [resultsModalState, setResultsModalState] = useState<'closed' | 'open' | 'closing'>('closed');
  const closeResultsButtonRef = useRef<HTMLButtonElement>(null);
  const resultsDialogRef = useRef<HTMLElement>(null);
  const calculateButtonRef = useRef<HTMLButtonElement>(null);
  const isResultsModalMounted = resultsModalState !== 'closed';
  const previousModalState = useRef(resultsModalState);
  const [individual, setIndividual] = useState({
    basicSalary: 0,
    housingAllowance: 0,
    transportAllowance: 0,
    otherAllowances: 0,
    bonus: 0,
    commission: 0,
    otherEmploymentIncome: 0,
    annualRent: 0,
    pension: 0,
    nhf: 0,
    nhis: 0,
    mortgageInterest: 0,
    lifeInsurance: 0
  });
  const [vat, setVat] = useState<{ amount: NumericInput; inputVat: NumericInput; pricing: string; supply: string }>({ amount: 0, inputVat: 0, pricing: 'exclusive', supply: 'taxable' });
  const [company, setCompany] = useState<{ turnover: NumericInput; profit: NumericInput; fixedAssets: NumericInput }>({ turnover: 0, profit: 0, fixedAssets: 0 });

  useEffect(() => {
    if (previousModalState.current !== 'closed' && resultsModalState === 'closed') {
      calculateButtonRef.current?.focus();
    }
    previousModalState.current = resultsModalState;
  }, [resultsModalState]);

  // NEW ADDITION: Listens for URL hashes like #vat to switch tabs automatically
  useEffect(() => {
    const syncModeFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'individual' || hash === 'vat' || hash === 'company') {
        setMode(hash as CalculatorMode);
      }
    };
    syncModeFromHash(); // Check on mount
    window.addEventListener('hashchange', syncModeFromHash);
    return () => window.removeEventListener('hashchange', syncModeFromHash);
  }, []);

  useEffect(() => {
    if (!isResultsModalMounted) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isResultsModalMounted]);

  useEffect(() => {
    if (resultsModalState === 'open') closeResultsButtonRef.current?.focus();
  }, [resultsModalState]);

  useEffect(() => {
    if (resultsModalState !== 'closing') return;

    const timeout = window.setTimeout(() => setResultsModalState('closed'), 220);
    return () => window.clearTimeout(timeout);
  }, [resultsModalState]);

  useEffect(() => {
    if (resultsModalState !== 'open') return;

    const handleModalKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setResultsModalState('closing');
        return;
      }

      if (event.key !== 'Tab' || !resultsDialogRef.current) return;
      const focusableElements = resultsDialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!resultsDialogRef.current.contains(document.activeElement)) {
        event.preventDefault();
        firstElement?.focus();
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };

    window.addEventListener('keydown', handleModalKeyDown);
    return () => window.removeEventListener('keydown', handleModalKeyDown);
  }, [resultsModalState]);

  const updateIndividual = (field: keyof typeof individual, value: NumericInput) => setIndividual((current) => ({ ...current, [field]: value }));
  const resetCurrentCalculator = () => {
    if (mode === 'individual') {
      setIndividual({
        basicSalary: 0,
        housingAllowance: 0,
        transportAllowance: 0,
        otherAllowances: 0,
        bonus: 0,
        commission: 0,
        otherEmploymentIncome: 0,
        annualRent: 0,
        pension: 0,
        nhf: 0,
        nhis: 0,
        mortgageInterest: 0,
        lifeInsurance: 0
      });
    } else if (mode === 'vat') {
      setVat((current) => ({ ...current, amount: 0, inputVat: 0 }));
    } else {
      setCompany({ turnover: 0, profit: 0, fixedAssets: 0 });
    }
  };
  const monthlyEmploymentIncome = toNumber(individual.basicSalary) + toNumber(individual.housingAllowance) + toNumber(individual.transportAllowance) + toNumber(individual.otherAllowances) + toNumber(individual.bonus) + toNumber(individual.commission) + toNumber(individual.otherEmploymentIncome);
  const annualEmploymentIncome = monthlyEmploymentIncome * 12;
  const annualIncome = annualEmploymentIncome;
  const rentRelief = Math.min(toNumber(individual.annualRent) * legalParameters.rentReliefRate, legalParameters.rentReliefCap);
  const eligibleDeductions = toNumber(individual.pension) + toNumber(individual.nhf) + toNumber(individual.nhis) + toNumber(individual.mortgageInterest) + toNumber(individual.lifeInsurance) + rentRelief;
  const chargeableIncome = Math.max(0, annualIncome - eligibleDeductions);
  const minimumWageExemptionApplies = monthlyEmploymentIncome <= legalParameters.minimumWageMonthly;
  const individualTax = minimumWageExemptionApplies ? 0 : calculateProgressiveTax(chargeableIncome);
  const monthlyPAYE = individualTax / 12;
  const netAnnualIncome = annualIncome - individualTax - toNumber(individual.pension) - toNumber(individual.nhf) - toNumber(individual.nhis);

  const isTaxableSupply = vat.supply === 'taxable';
  const vatAmount = !isTaxableSupply ? 0 : vat.pricing === 'inclusive' ? toNumber(vat.amount) * legalParameters.vatRate / (1 + legalParameters.vatRate) : toNumber(vat.amount) * legalParameters.vatRate;
  const taxableValue = !isTaxableSupply ? toNumber(vat.amount) : vat.pricing === 'inclusive' ? toNumber(vat.amount) - vatAmount : toNumber(vat.amount);
  const vatPayable = Math.max(0, vatAmount - toNumber(vat.inputVat));
  const isSmallCompany = toNumber(company.turnover) <= 100000000 && toNumber(company.fixedAssets) <= 250000000;
  const cit = isSmallCompany ? 0 : toNumber(company.profit) * 0.3;
  const developmentLevy = isSmallCompany ? 0 : toNumber(company.profit) * 0.04;

  return (
    <main className="min-h-screen bg-white">
      <section className="calculator-header tcc-canvas border-b border-slate-200/60 px-6 pb-12 pt-32">
        <div className="mx-auto max-w-4xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Free · instant estimate
          </span>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">Nigeria Tax Calculator</h1>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600">
            Quick {legalParameters.taxYear} tax estimates for individuals and businesses.
          </p>
        </div>
      </section>

      <section className="calculator-workspace bg-linear-to-br from-blue-950 via-blue-900 to-slate-900 px-5 pb-36 pt-8 text-white sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="calculator-intro mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">Choose what you want to estimate</p>
            <div className="calculator-mode-switch grid grid-cols-3 gap-1.5 rounded-2xl border border-white/15 bg-white/10 p-1.5 sm:gap-2 sm:p-2" aria-label="Calculator type">
              {([['individual', 'Personal income tax'], ['vat', 'Value added tax'], ['company', 'Company tax']] as const).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={mode === value}
                  aria-label={`${label} calculator`}
                  onClick={() => {
                    setMode(value);
                    window.history.replaceState(
                      null,
                      "",
                      `${window.location.pathname}${window.location.search}#${value}`,
                    );
                  }}
                  className={`tcc-control rounded-xl px-1.5 py-3 text-xs font-bold leading-tight transition-all sm:px-4 sm:py-3.5 sm:text-sm ${mode === value ? 'bg-amber-400 text-blue-950 shadow-lg' : 'text-blue-100 hover:bg-white/10 hover:text-white'}`}
                >
                  {value === 'individual' ? 'Personal' : value === 'vat' ? 'VAT' : 'Company'}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="calculator-intro text-sm text-blue-100">Enter figures for an estimate.</p>
            <button type="button" onClick={resetCurrentCalculator} className="calculator-reset tcc-control inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-blue-100 transition-colors hover:border-amber-300 hover:text-white">
              <RotateCcw className="h-3.5 w-3.5" /> Reset values
            </button>
          </div>

          {mode === 'individual' && (
            <div className="calculator-mode-enter grid grid-cols-1 items-start gap-5 md:grid-cols-12">
              <div className="calculator-input-card rounded-3xl border border-white/15 bg-white/10 p-5 shadow-xl backdrop-blur-md sm:p-7 md:col-span-7">
                <h2 className="mb-2 flex items-center gap-2 text-xl font-extrabold"><CalcIcon className="h-5 w-5 text-amber-400" /> Your employment income</h2>
                <p className="mb-5 text-sm leading-relaxed text-blue-100/75">Enter monthly salary and allowances.</p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <MoneyInput label="Basic salary · monthly" value={individual.basicSalary} onChange={(value) => updateIndividual('basicSalary', value)} />
                  <MoneyInput label="Housing allowance · monthly" value={individual.housingAllowance} onChange={(value) => updateIndividual('housingAllowance', value)} />
                  <MoneyInput label="Transport allowance · monthly" value={individual.transportAllowance} onChange={(value) => updateIndividual('transportAllowance', value)} />
                  <MoneyInput label="Other allowances · monthly" value={individual.otherAllowances} onChange={(value) => updateIndividual('otherAllowances', value)} />
                </div>
                <button type="button" aria-expanded={showAdvancedIndividualInputs} aria-controls="advanced-individual-inputs" onClick={() => setShowAdvancedIndividualInputs((current) => !current)} className="calculator-disclosure-trigger tcc-control mt-6 flex w-full items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-left text-sm font-bold text-blue-100 transition-colors hover:border-amber-400/60 hover:text-white">
                  <span>{showAdvancedIndividualInputs ? 'Hide optional income and deductions' : 'Add optional income and deductions'}</span>
                  <ChevronDown className={`h-4 w-4 text-amber-300 transition-transform duration-200 ${showAdvancedIndividualInputs ? 'rotate-180' : ''}`} />
                </button>
                <div
                  id="advanced-individual-inputs"
                  aria-hidden={!showAdvancedIndividualInputs}
                  inert={!showAdvancedIndividualInputs}
                  data-open={showAdvancedIndividualInputs}
                  className="calculator-disclosure"
                >
                  <div className="calculator-disclosure-inner">
                    <div className="calculator-input-grid mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <MoneyInput label="Bonus · monthly" value={individual.bonus} onChange={(value) => updateIndividual('bonus', value)} />
                    <MoneyInput label="Commission · monthly" value={individual.commission} onChange={(value) => updateIndividual('commission', value)} />
                    <MoneyInput label="Other employment income · monthly" value={individual.otherEmploymentIncome} onChange={(value) => updateIndividual('otherEmploymentIncome', value)} />
                    <MoneyInput label="Qualifying rent paid · annual" value={individual.annualRent} onChange={(value) => updateIndividual('annualRent', value)} />
                    <MoneyInput label="Pension contribution · annual" value={individual.pension} onChange={(value) => updateIndividual('pension', value)} />
                    <MoneyInput label="NHF contribution · annual" value={individual.nhf} onChange={(value) => updateIndividual('nhf', value)} />
                    <MoneyInput label="NHIS contribution · annual" value={individual.nhis} onChange={(value) => updateIndividual('nhis', value)} />
                    <MoneyInput label="Mortgage interest · annual" value={individual.mortgageInterest} onChange={(value) => updateIndividual('mortgageInterest', value)} />
                    <MoneyInput label="Life insurance / annuity · annual" value={individual.lifeInsurance} onChange={(value) => updateIndividual('lifeInsurance', value)} />
                    </div>
                  </div>
                </div>
                <div className="calculator-note mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-blue-100">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-amber-400" />
                  <p>Minimum-wage threshold: {formatNaira(legalParameters.minimumWageMonthly)} monthly. Rent relief is capped at {formatNaira(legalParameters.rentReliefCap)}.</p>
                </div>
              </div>
              <div className="hidden md:col-span-5 md:block">
                <ResultPanel title="Personal tax estimate">
                  <ResultRow label="Annual employment income" value={formatNaira(annualIncome)} />
                  <ResultRow label="Eligible deductions" value={formatNaira(eligibleDeductions)} />
                  <ResultRow label="Chargeable income" value={formatNaira(chargeableIncome)} />
                  <ResultRow label="Estimated annual PIT" value={formatNaira(individualTax)} highlight />
                  <ResultRow label="Estimated monthly PAYE" value={formatNaira(monthlyPAYE)} highlight />
                  <ResultRow label="Estimated net annual income" value={formatNaira(netAnnualIncome)} />
                </ResultPanel>
              </div>
            </div>
          )}

          {mode === 'vat' && (
            <div className="calculator-mode-enter grid grid-cols-1 items-start gap-5 md:grid-cols-12">
              <div className="calculator-input-card rounded-3xl border border-white/15 bg-white/10 p-5 shadow-xl backdrop-blur-md sm:p-7 md:col-span-7">
                <h2 className="mb-2 flex items-center gap-2 text-xl font-extrabold"><CalcIcon className="h-5 w-5 text-amber-400" /> Enter transaction details</h2>
                <p className="mb-5 text-sm leading-relaxed text-blue-100/75">Enter the amount and choose the VAT treatment.</p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <MoneyInput label="Transaction amount" value={vat.amount} onChange={(value) => setVat((current) => ({ ...current, amount: value }))} />
                  <MoneyInput label="Allowable input VAT credit" value={vat.inputVat} onChange={(value) => setVat((current) => ({ ...current, inputVat: value }))} />
                  <SelectInput label="Price display" value={vat.pricing} options={[['exclusive', 'Amount before VAT'], ['inclusive', 'Amount already includes VAT']]} onChange={(value) => setVat((current) => ({ ...current, pricing: value }))} />
                  <SelectInput label="Supply category" value={vat.supply} options={[['taxable', 'Taxable supply'], ['zero-rated', 'Zero-rated supply'], ['exempt', 'Exempt supply']]} onChange={(value) => setVat((current) => ({ ...current, supply: value }))} />
                </div>
              </div>
              <div className="hidden md:col-span-5 md:block">
                <ResultPanel title="VAT estimate">
                  <ResultRow label="Taxable value" value={formatNaira(taxableValue)} />
                  <ResultRow label="Output VAT (7.5%)" value={formatNaira(vatAmount)} />
                  <ResultRow label="Input VAT credit" value={formatNaira(toNumber(vat.inputVat))} />
                  <ResultRow label="Estimated VAT payable" value={formatNaira(vatPayable)} highlight />
                </ResultPanel>
              </div>
            </div>
          )}

          {mode === 'company' && (
            <div className="calculator-mode-enter grid grid-cols-1 items-start gap-5 md:grid-cols-12">
              <div className="calculator-input-card rounded-3xl border border-white/15 bg-white/10 p-5 shadow-xl backdrop-blur-md sm:p-7 md:col-span-7">
                <h2 className="mb-2 flex items-center gap-2 text-xl font-extrabold"><CalcIcon className="h-5 w-5 text-amber-400" /> Enter company figures</h2>
                <p className="mb-5 text-sm leading-relaxed text-blue-100/75">Enter annual turnover, profit, and fixed assets.</p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <MoneyInput label="Annual gross turnover" value={company.turnover} onChange={(value) => setCompany((current) => ({ ...current, turnover: value }))} />
                  <MoneyInput label="Assessable / chargeable profit" value={company.profit} onChange={(value) => setCompany((current) => ({ ...current, profit: value }))} />
                  <MoneyInput label="Total fixed assets" value={company.fixedAssets} onChange={(value) => setCompany((current) => ({ ...current, fixedAssets: value }))} />
                </div>
                <p className="calculator-note mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-blue-100">Small company: turnover up to N100m and assets up to N250m.</p>
              </div>
              <div className="hidden md:col-span-5 md:block">
                <ResultPanel title="Company tax estimate">
                  <ResultRow label="Company category" value={isSmallCompany ? 'Small company' : 'Other company'} />
                  <ResultRow label="CIT" value={formatNaira(cit)} />
                  <ResultRow label="Development levy (4%)" value={formatNaira(developmentLevy)} />
                  <ResultRow label="Estimated total tax" value={formatNaira(cit + developmentLevy)} highlight />
                </ResultPanel>
              </div>
            </div>
          )}

          <p className="calculator-disclaimer mt-6 text-xs leading-relaxed text-blue-200/70">
            Educational estimate only; not tax or legal advice.
          </p>
        </div>
      </section>

      <div className="calculator-mobile-action fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-blue-950/95 p-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] backdrop-blur-xl md:hidden">
        <button ref={calculateButtonRef} type="button" onClick={() => setResultsModalState('open')} className="tcc-control flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-base font-extrabold text-blue-950 shadow-lg transition-colors active:bg-amber-300">
          <CalcIcon className="h-5 w-5" /> Calculate estimate
        </button>
      </div>

      {isResultsModalMounted && (
        <div
          data-state={resultsModalState}
          className="calculator-modal-backdrop fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/75 p-0 backdrop-blur-sm md:hidden sm:items-center sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setResultsModalState('closing');
          }}
        >
          <section ref={resultsDialogRef} data-state={resultsModalState} aria-hidden={resultsModalState === 'closing'} inert={resultsModalState === 'closing'} role="dialog" aria-modal={resultsModalState === 'open'} aria-labelledby="calculator-results-title" className="calculator-modal-panel max-h-[85dvh] w-full overflow-y-auto rounded-t-3xl border border-white/15 bg-blue-950 p-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] text-white shadow-2xl sm:max-h-[85vh] sm:max-w-xl sm:rounded-3xl sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Your estimate is ready</p>
                <h2 id="calculator-results-title" className="text-2xl font-extrabold text-white">
                  {mode === 'individual' ? 'Personal tax estimate' : mode === 'vat' ? 'VAT estimate' : 'Company tax estimate'}
                </h2>
              </div>
              <button ref={closeResultsButtonRef} type="button" onClick={() => setResultsModalState('closing')} aria-label="Close results" className="tcc-control rounded-full border border-white/15 p-2 text-blue-100 transition-colors hover:bg-white/10 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            {mode === 'individual' && (
              <ResultPanel title="Personal tax estimate">
                <ResultRow label="Annual employment income" value={formatNaira(annualIncome)} />
                <ResultRow label="Eligible deductions" value={formatNaira(eligibleDeductions)} />
                <ResultRow label="Chargeable income" value={formatNaira(chargeableIncome)} />
                <ResultRow label="Estimated annual PIT" value={formatNaira(individualTax)} highlight />
                <ResultRow label="Estimated monthly PAYE" value={formatNaira(monthlyPAYE)} highlight />
                <ResultRow label="Estimated net annual income" value={formatNaira(netAnnualIncome)} />
              </ResultPanel>
            )}
            {mode === 'vat' && (
              <ResultPanel title="VAT estimate">
                <ResultRow label="Taxable value" value={formatNaira(taxableValue)} />
                <ResultRow label="Output VAT (7.5%)" value={formatNaira(vatAmount)} />
                <ResultRow label="Input VAT credit" value={formatNaira(toNumber(vat.inputVat))} />
                <ResultRow label="Estimated VAT payable" value={formatNaira(vatPayable)} highlight />
              </ResultPanel>
            )}
            {mode === 'company' && (
              <ResultPanel title="Company tax estimate">
                <ResultRow label="Company category" value={isSmallCompany ? 'Small company' : 'Other company'} />
                <ResultRow label="CIT" value={formatNaira(cit)} />
                <ResultRow label="Development levy (4%)" value={formatNaira(developmentLevy)} />
                <ResultRow label="Estimated total tax" value={formatNaira(cit + developmentLevy)} highlight />
              </ResultPanel>
            )}

            <p className="mt-5 text-xs leading-relaxed text-blue-200/75">
              Educational estimate only; not tax or legal advice.
            </p>
            <button type="button" onClick={() => setResultsModalState('closing')} className="tcc-control mt-5 w-full rounded-xl border border-white/15 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10">
              Back to calculator
            </button>
          </section>
        </div>
      )}
    </main>
  );
}