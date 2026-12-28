"use client";

import { useEffect, useRef, useState } from 'react';
import { Building2, Calculator as CalcIcon, Check, ChevronDown, Coins, ReceiptText, RotateCcw, ShieldCheck, UserRound, X } from 'lucide-react';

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
  new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 2 }).format(Math.max(0, amount));

const toNumber = (value: NumericInput) => typeof value === 'number' ? value : 0;
const formatInputValue = (value: NumericInput) =>
  value === '' ? '' : value.toLocaleString('en-NG', { maximumFractionDigits: 2 });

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
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(formatInputValue(value));

  return (
    <label className="calculator-field">
      <span className="calculator-field-label">{label}</span>
      <div className="calculator-input-wrap">
        <span className="calculator-currency" aria-hidden="true">N</span>
        <input
          type="text"
          inputMode="decimal"
          value={isEditing ? inputValue : formatInputValue(value)}
          onBlur={() => setIsEditing(false)}
          onChange={(event) => {
            const rawValue = event.target.value.replace(/,/g, '');
            const numericValue = rawValue === '' ? '' : Math.max(0, Number(rawValue) || 0);
            setIsEditing(true);
            setInputValue(/^(?:\d+\.?\d*|\.\d*)$/.test(rawValue) ? rawValue : formatInputValue(numericValue));
            onChange(numericValue);
          }}
          className="calculator-input"
        />
      </div>
    </label>
  );
}

function ResultPanel({ title, estimate, children }: { title: string; estimate: string; children: React.ReactNode }) {
  return (
    <div className="calculator-result-panel">
      <h2 className="calculator-result-title"><Coins aria-hidden="true" />{title}</h2>
      <div className="calculator-estimate">
        <span>Your estimated tax</span>
        <strong key={estimate} className="calculator-estimate-value">{estimate}</strong>
      </div>
      <div className="calculator-result-rows">{children}</div>
    </div>
  );
}

function ResultRow({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return <div className={`calculator-result-row${highlight ? ' is-highlighted' : ''}`}><span>{label}</span><strong>{value}</strong></div>;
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
      <span id={labelId} className="calculator-field-label">{label}</span>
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
        className={`calculator-select-trigger${isOpen ? ' is-open' : ''}`}
      >
        <span id={valueId}>{selectedOption?.[1]}</span>
        <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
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
        className="calculator-select-menu absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-blue-100 bg-white/95 p-1.5 shadow-xl backdrop-blur-xl"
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
              className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm transition-colors ${isSelected ? 'bg-blue-100 text-blue-900' : 'text-slate-700 hover:bg-blue-50 hover:text-blue-900'}`}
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
    <main className="calculator-page">
      <section className="calculator-hero">
        <div className="mx-auto max-w-6xl">
          <span className="calculator-eyebrow"><CalcIcon aria-hidden="true" /> Free · instant estimate</span>
          <h1>Tax Calculator</h1>
          <p>Estimate your tax liability with ease.</p>
          <span className="calculator-tax-year">Nigeria · {legalParameters.taxYear}</span>
        </div>
      </section>

      <section className="calculator-section">
        <div className="mx-auto max-w-6xl">
          <div className="calculator-shell">
            <div className="calculator-toolbar">
              <div className="calculator-mode-switch" role="group" aria-label="Calculator type">
                <span
                  className="calculator-mode-indicator"
                  aria-hidden="true"
                  style={{ transform: `translateX(${mode === 'individual' ? 0 : mode === 'vat' ? 100 : 200}%)` }}
                />
                {([
                  ['individual', 'Personal', 'Personal income tax', UserRound],
                  ['vat', 'VAT', 'Value added tax', ReceiptText],
                  ['company', 'Company', 'Company tax', Building2],
                ] as const).map(([value, label, accessibleLabel, ModeIcon]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={mode === value}
                    aria-label={`${accessibleLabel} calculator`}
                    onClick={() => setMode(value)}
                    className={`calculator-mode-option${mode === value ? ' is-active' : ''}`}
                  >
                    <ModeIcon aria-hidden="true" />
                    {label}
                  </button>
                ))}
              </div>
              <button type="button" onClick={resetCurrentCalculator} className="calculator-reset tcc-control">
                <RotateCcw aria-hidden="true" /> Reset
              </button>
            </div>

            {mode === 'individual' && (
              <div className="calculator-mode-panel calculator-layout" key="individual">
                <div className="calculator-form">
                  <div className="calculator-section-heading">
                    <h2>Your income</h2>
                    <p>Enter your employment and other income.</p>
                  </div>
                  <div className="calculator-input-grid">
                    <MoneyInput label="Basic salary · monthly" value={individual.basicSalary} onChange={(value) => updateIndividual('basicSalary', value)} />
                    <MoneyInput label="Housing allowance · monthly" value={individual.housingAllowance} onChange={(value) => updateIndividual('housingAllowance', value)} />
                    <MoneyInput label="Transport allowance · monthly" value={individual.transportAllowance} onChange={(value) => updateIndividual('transportAllowance', value)} />
                    <MoneyInput label="Other allowances · monthly" value={individual.otherAllowances} onChange={(value) => updateIndividual('otherAllowances', value)} />
                  </div>
                  <button
                    type="button"
                    aria-expanded={showAdvancedIndividualInputs}
                    aria-controls="advanced-individual-inputs"
                    onClick={() => setShowAdvancedIndividualInputs((current) => !current)}
                    className="calculator-optional-toggle tcc-control"
                  >
                    <span>{showAdvancedIndividualInputs ? 'Hide optional income and deductions' : 'Add other income and deductions (Optional)'}</span>
                    <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform duration-200 ${showAdvancedIndividualInputs ? 'rotate-180' : ''}`} />
                  </button>
                  <div
                    id="advanced-individual-inputs"
                    aria-hidden={!showAdvancedIndividualInputs}
                    inert={!showAdvancedIndividualInputs}
                    data-open={showAdvancedIndividualInputs}
                    className="calculator-disclosure"
                  >
                    <div className="calculator-disclosure-inner">
                      <div className="calculator-optional-fields">
                        <h3>Other income and deductions</h3>
                        <div className="calculator-input-grid">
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
                  </div>
                  <p className="calculator-field-note"><ShieldCheck aria-hidden="true" /> Minimum-wage threshold: {formatNaira(legalParameters.minimumWageMonthly)} monthly. Rent relief is capped at {formatNaira(legalParameters.rentReliefCap)}.</p>
                  <button type="button" onClick={() => document.getElementById('calculator-results')?.focus()} className="calculator-primary-button tcc-control">
                    <CalcIcon aria-hidden="true" /> Calculate
                  </button>
                </div>
                <div id="calculator-results" tabIndex={-1} className="calculator-results">
                  <ResultPanel title="Personal tax estimate" estimate={formatNaira(individualTax)}>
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
              <div className="calculator-mode-panel calculator-layout" key="vat">
                <div className="calculator-form">
                  <div className="calculator-section-heading">
                    <h2>Transaction details</h2>
                    <p>Enter the amount and choose the VAT treatment.</p>
                  </div>
                  <div className="calculator-input-grid">
                    <MoneyInput label="Transaction amount" value={vat.amount} onChange={(value) => setVat((current) => ({ ...current, amount: value }))} />
                    <MoneyInput label="Allowable input VAT credit" value={vat.inputVat} onChange={(value) => setVat((current) => ({ ...current, inputVat: value }))} />
                    <SelectInput label="Price display" value={vat.pricing} options={[['exclusive', 'Amount before VAT'], ['inclusive', 'Amount already includes VAT']]} onChange={(value) => setVat((current) => ({ ...current, pricing: value }))} />
                    <SelectInput label="Supply category" value={vat.supply} options={[['taxable', 'Taxable supply'], ['zero-rated', 'Zero-rated supply'], ['exempt', 'Exempt supply']]} onChange={(value) => setVat((current) => ({ ...current, supply: value }))} />
                  </div>
                  <button type="button" onClick={() => document.getElementById('calculator-results')?.focus()} className="calculator-primary-button tcc-control">
                    <CalcIcon aria-hidden="true" /> Calculate
                  </button>
                </div>
                <div id="calculator-results" tabIndex={-1} className="calculator-results">
                  <ResultPanel title="VAT estimate" estimate={formatNaira(vatPayable)}>
                    <ResultRow label="Taxable value" value={formatNaira(taxableValue)} />
                    <ResultRow label="Output VAT (7.5%)" value={formatNaira(vatAmount)} />
                    <ResultRow label="Input VAT credit" value={formatNaira(toNumber(vat.inputVat))} />
                    <ResultRow label="Estimated VAT payable" value={formatNaira(vatPayable)} highlight />
                  </ResultPanel>
                </div>
              </div>
            )}

            {mode === 'company' && (
              <div className="calculator-mode-panel calculator-layout" key="company">
                <div className="calculator-form">
                  <div className="calculator-section-heading">
                    <h2>Company figures</h2>
                    <p>Enter annual turnover, profit, and fixed assets.</p>
                  </div>
                  <div className="calculator-input-grid">
                    <MoneyInput label="Annual gross turnover" value={company.turnover} onChange={(value) => setCompany((current) => ({ ...current, turnover: value }))} />
                    <MoneyInput label="Assessable / chargeable profit" value={company.profit} onChange={(value) => setCompany((current) => ({ ...current, profit: value }))} />
                    <MoneyInput label="Total fixed assets" value={company.fixedAssets} onChange={(value) => setCompany((current) => ({ ...current, fixedAssets: value }))} />
                  </div>
                  <p className="calculator-field-note">Small company: turnover up to N100m and assets up to N250m.</p>
                  <button type="button" onClick={() => document.getElementById('calculator-results')?.focus()} className="calculator-primary-button tcc-control">
                    <CalcIcon aria-hidden="true" /> Calculate
                  </button>
                </div>
                <div id="calculator-results" tabIndex={-1} className="calculator-results">
                  <ResultPanel title="Company tax estimate" estimate={formatNaira(cit + developmentLevy)}>
                    <ResultRow label="Company category" value={isSmallCompany ? 'Small company' : 'Other company'} />
                    <ResultRow label="CIT" value={formatNaira(cit)} />
                    <ResultRow label="Development levy (4%)" value={formatNaira(developmentLevy)} />
                    <ResultRow label="Estimated total tax" value={formatNaira(cit + developmentLevy)} highlight />
                  </ResultPanel>
                </div>
              </div>
            )}

            <p className="calculator-disclaimer">Educational estimate only; not tax or legal advice.</p>
          </div>
        </div>
      </section>

      <div className="calculator-mobile-action">
        <button ref={calculateButtonRef} type="button" onClick={() => setResultsModalState('open')} className="calculator-primary-button tcc-control">
          <CalcIcon aria-hidden="true" /> Calculate estimate
        </button>
      </div>

      {isResultsModalMounted && (
        <div
          data-state={resultsModalState}
          className="calculator-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setResultsModalState('closing');
          }}
        >
          <section ref={resultsDialogRef} data-state={resultsModalState} aria-hidden={resultsModalState === 'closing'} inert={resultsModalState === 'closing'} role="dialog" aria-modal={resultsModalState === 'open'} aria-labelledby="calculator-results-title" className="calculator-modal-panel">
            <div className="calculator-modal-heading">
              <div>
                <p>Your estimate is ready</p>
                <h2 id="calculator-results-title">
                  {mode === 'individual' ? 'Personal tax estimate' : mode === 'vat' ? 'VAT estimate' : 'Company tax estimate'}
                </h2>
              </div>
              <button ref={closeResultsButtonRef} type="button" onClick={() => setResultsModalState('closing')} aria-label="Close results" className="calculator-modal-close tcc-control">
                <X aria-hidden="true" />
              </button>
            </div>

            {mode === 'individual' && (
              <ResultPanel title="Personal tax estimate" estimate={formatNaira(individualTax)}>
                <ResultRow label="Annual employment income" value={formatNaira(annualIncome)} />
                <ResultRow label="Eligible deductions" value={formatNaira(eligibleDeductions)} />
                <ResultRow label="Chargeable income" value={formatNaira(chargeableIncome)} />
                <ResultRow label="Estimated annual PIT" value={formatNaira(individualTax)} highlight />
                <ResultRow label="Estimated monthly PAYE" value={formatNaira(monthlyPAYE)} highlight />
                <ResultRow label="Estimated net annual income" value={formatNaira(netAnnualIncome)} />
              </ResultPanel>
            )}
            {mode === 'vat' && (
              <ResultPanel title="VAT estimate" estimate={formatNaira(vatPayable)}>
                <ResultRow label="Taxable value" value={formatNaira(taxableValue)} />
                <ResultRow label="Output VAT (7.5%)" value={formatNaira(vatAmount)} />
                <ResultRow label="Input VAT credit" value={formatNaira(toNumber(vat.inputVat))} />
                <ResultRow label="Estimated VAT payable" value={formatNaira(vatPayable)} highlight />
              </ResultPanel>
            )}
            {mode === 'company' && (
              <ResultPanel title="Company tax estimate" estimate={formatNaira(cit + developmentLevy)}>
                <ResultRow label="Company category" value={isSmallCompany ? 'Small company' : 'Other company'} />
                <ResultRow label="CIT" value={formatNaira(cit)} />
                <ResultRow label="Development levy (4%)" value={formatNaira(developmentLevy)} />
                <ResultRow label="Estimated total tax" value={formatNaira(cit + developmentLevy)} highlight />
              </ResultPanel>
            )}

            <p className="calculator-modal-disclaimer">Educational estimate only; not tax or legal advice.</p>
            <button type="button" onClick={() => setResultsModalState('closing')} className="calculator-modal-back tcc-control">
              Back to calculator
            </button>
          </section>
        </div>
      )}
    </main>
  );
}