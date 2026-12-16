import { useMemo, useState } from "react";
import { ArrowRight, BadgePercent, CalendarDays, Check, CircleHelp, Coins, Landmark, RotateCcw, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import { TranslateTree, useLanguage } from "../../i18n/LanguageContext";
import "./DepositCalculator.css";

const schemes = [
  { id: "diplakshmi", name: "Diplakshmi Deposit Scheme", type: "fixed", rate: 8.5, term: 222, unit: "days", validity: "Offer: 21 Oct 2026 to 20 Nov 2026", tenureLocked: true },
  { id: "jay-jawan", name: "Jay Jawan Silver Jubilee Scheme", type: "fixed", rate: 9.5, term: 555, unit: "days", validity: "Scheme terms subject to branch confirmation", tenureLocked: true },
  { id: "monthly", name: "Special Monthly Deposit Scheme", type: "fixed", rate: 9, seniorRate: 9.5, term: 36, unit: "months", validity: "Valid till 31 Dec 2026", tenureLocked: true },
  { id: "fd", name: "Standard Fixed Deposit (FD)", type: "fd", rate: 8, validity: "Rates vary by selected tenure", tenureLocked: false },
  { id: "double", name: "Double Money Scheme", type: "double", rate: 0, term: 96, unit: "months", validity: "Principal doubles in 96 months (8 years)", tenureLocked: true },
  { id: "pension", name: "Pension Deposit Scheme", type: "pension", rate: 9.6, term: 1, unit: "years", validity: "Monthly payout estimate at 9.60% p.a.", tenureLocked: false },
  { id: "lakhpati", name: "Lakhpati Deposit Scheme", type: "lakhpati", rate: 0, term: 12, unit: "months", validity: "Target maturity: ₹1,00,000", tenureLocked: false },
  { id: "child-rd", name: "Child Development Recurring Deposit", type: "recurring", rate: 9.3, term: 60, unit: "months", validity: "5 years • Approx. 9.3% effective yield", tenureLocked: true },
];

const presets = [10000, 50000, 100000, 500000];
const fdTiers = [
  { min: 46, max: 91, rate: 4 },
  { min: 92, max: 365, rate: 7 },
  { min: 366, max: 730, rate: 8 },
  { min: 731, max: 1095, rate: 9 },
  { min: 1096, max: 1825, rate: 10 },
];
const money = (value, language = "en") => new Intl.NumberFormat(language === "mr" ? "mr-IN" : "en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number.isFinite(value) ? value : 0);
const toYears = (value, unit) => Number(value || 0) * ({ days: 1 / 365, months: 1 / 12, years: 1 }[unit] || 1);
const fdRateForDays = (days) => fdTiers.find((tier) => days >= tier.min && days <= tier.max)?.rate ?? fdTiers[fdTiers.length - 1].rate;
const compound = (principal, rate, years) => principal * (Math.pow(1 + rate / 400, 4 * years) - 1);

export default function DepositCalculator() {
  const { language } = useLanguage();
  const [schemeId, setSchemeId] = useState("fd");
  const [amount, setAmount] = useState(100000);
  const [customAmount, setCustomAmount] = useState(false);
  const [tenure, setTenure] = useState(1);
  const [unit, setUnit] = useState("years");
  const [senior, setSenior] = useState(false);
  const scheme = schemes.find((item) => item.id === schemeId) || schemes[0];

  const selectScheme = (id) => {
    const next = schemes.find((item) => item.id === id);
    setSchemeId(id);
    if (next?.term) {
      setTenure(next.term);
      setUnit(next.unit);
    } else {
      setTenure(1);
      setUnit("years");
    }
  };

  const result = useMemo(() => {
    const principal = Math.max(0, Number(amount) || 0);
    const years = Math.max(0, toYears(tenure, unit));
    const days = Math.max(0, Math.round(years * 365));
    let rate = scheme.rate;
    let interest = 0;
    let maturity = principal;
    let payout = 0;
    let breakdownPrincipal = principal;
    let principalLabel = "Principal amount";
    let interestLabel = "Estimated interest earned";
    let maturityLabel = "Estimated maturity value";
    const annualLabel = language === "mr" ? "% वार्षिक" : "% p.a.";
    let rateLabel = `${rate.toFixed(2)}${annualLabel}`;

    if (scheme.type === "fd") {
      rate = fdRateForDays(days) + (senior ? 0.5 : 0);
      interest = compound(principal, rate, years);
      maturity = principal + interest;
      rateLabel = `${rate.toFixed(2)}${annualLabel}${senior ? (language === "mr" ? " (ज्येष्ठ नागरिक दर)" : " (senior rate)") : ""}`;
    } else if (scheme.type === "fixed") {
      rate = senior && scheme.seniorRate ? scheme.seniorRate : scheme.rate;
      interest = compound(principal, rate, years);
      maturity = principal + interest;
      rateLabel = `${rate.toFixed(2)}${annualLabel}${scheme.seniorRate && senior ? (language === "mr" ? " (ज्येष्ठ / पात्र दर)" : " (senior / eligible rate)") : ""}`;
    } else if (scheme.type === "double") {
      maturity = principal * 2;
      interest = principal;
      rate = (Math.pow(2, 1 / 8) - 1) * 100;
      rateLabel = language === "mr" ? `अंदाजे ${rate.toFixed(2)}% प्रभावी वार्षिक दर` : `Approx. ${rate.toFixed(2)}% effective p.a.`;
    } else if (scheme.type === "pension") {
      rate = scheme.rate;
      payout = principal * rate / 100 / 12;
      interest = payout * 12 * years;
      maturity = principal;
      interestLabel = "Estimated payout over selected term";
      maturityLabel = "Principal returned at maturity";
      rateLabel = `${rate.toFixed(2)}${annualLabel}`;
    } else if (scheme.type === "lakhpati") {
      const monthCount = Number(tenure) || 12;
      const installments = { 12: 7900, 24: 3800, 36: 2400 };
      const normalizedAmount = principal || 100000;
      payout = (installments[monthCount] || installments[12]) * normalizedAmount / 100000;
      maturity = normalizedAmount;
      breakdownPrincipal = payout * monthCount;
      interest = Math.max(0, maturity - breakdownPrincipal);
      principalLabel = "Total monthly installments";
      interestLabel = "Estimated growth to target";
      maturityLabel = "Target maturity value";
      rateLabel = "Installments are indicative";
    } else if (scheme.type === "recurring") {
      const months = Number(tenure) || 60;
      payout = principal;
      const monthlyRate = Math.pow(1 + scheme.rate / 100, 1 / 12) - 1;
      const rawValue = principal * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
      // Normalize the preview to the society's supplied example: ₹650/month ≈ ₹50,000 after 60 months.
      maturity = rawValue * (50000 / (650 * ((Math.pow(1 + monthlyRate, 60) - 1) / monthlyRate) * (1 + monthlyRate)));
      breakdownPrincipal = principal * months;
      interest = Math.max(0, maturity - breakdownPrincipal);
      principalLabel = "Total monthly installments";
      interestLabel = "Estimated growth";
      rateLabel = language === "mr" ? `अंदाजे ${scheme.rate.toFixed(1)}% प्रभावी परतावा` : `Approx. ${scheme.rate.toFixed(1)}% effective yield`;
    }

    return { principal, breakdownPrincipal, years, days, rate, interest: Math.max(0, interest), maturity: Math.max(0, maturity), payout, principalLabel, interestLabel, maturityLabel, rateLabel };
  }, [amount, tenure, unit, scheme, senior, language]);

  const handleAmount = (value) => {
    const parsed = value === "" ? "" : Math.max(0, Number(value));
    setAmount(parsed);
    setCustomAmount(!presets.includes(Number(parsed)));
  };
  const total = result.breakdownPrincipal + result.interest;
  const principalShare = total > 0 ? Math.min(100, result.breakdownPrincipal / total * 100) : 100;

  return (
    <TranslateTree>
      <main className="deposit-calc-page">
        <header className="deposit-calc-hero">
          <div className="deposit-calc-hero-inner">
            <span className="deposit-calc-eyebrow"><Landmark size={15}/> Bajirao Patil Nagari Sahakari Pat-Sanstha Ltd., Mumbai</span>
            <h1>Deposit Calculator</h1>
            <p>Explore estimated returns across our deposit schemes and plan your savings with confidence.</p>
          </div>
        </header>

        <div className="deposit-calc-layout">
          <section className="deposit-calc-form-card" aria-labelledby="deposit-calc-form-title">
            <div className="deposit-calc-section-title"><span><Coins size={19}/></span><div><small>PERSONALIZED ESTIMATE</small><h2 id="deposit-calc-form-title">Calculate your deposit</h2></div></div>

            <label className="deposit-calc-label" htmlFor="scheme-choice">Select a deposit scheme</label>
            <select id="scheme-choice" className="deposit-calc-select" value={schemeId} onChange={(event) => selectScheme(event.target.value)}>
              <optgroup label="Special deposit schemes">
                {schemes.filter((item) => ["diplakshmi", "jay-jawan", "monthly"].includes(item.id)).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </optgroup>
              <optgroup label="Other deposit schemes">
                {schemes.filter((item) => !["diplakshmi", "jay-jawan", "monthly"].includes(item.id)).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </optgroup>
            </select>

            <label className="deposit-calc-label" htmlFor="deposit-amount">{scheme.type === "recurring" ? "Monthly installment (₹)" : scheme.type === "lakhpati" ? "Target amount (₹)" : "Deposit amount (₹)"}</label>
            <div className="deposit-calc-amount-wrap"><span>₹</span><input id="deposit-amount" type="number" min="0" step="500" value={amount} onChange={(event) => handleAmount(event.target.value)} inputMode="decimal" /></div>
            <div className="deposit-calc-presets" aria-label="Quick amount presets">
              {presets.map((preset) => <button key={preset} type="button" className={Number(amount) === preset ? "selected" : ""} onClick={() => { setAmount(preset); setCustomAmount(false); }}>{money(preset, language)}</button>)}
              {customAmount && <span className="deposit-calc-custom">Custom amount</span>}
            </div>

            {scheme.type === "lakhpati" ? <>
              <label className="deposit-calc-label" htmlFor="deposit-tenure">Installment period</label>
              <div className="deposit-calc-tenure-wrap"><select id="deposit-tenure" value={tenure} onChange={(event) => { setTenure(Number(event.target.value)); setUnit("months"); }}><option value="12">12 months</option><option value="24">24 months</option><option value="36">36 months</option></select></div>
            </> : <>
              <label className="deposit-calc-label" htmlFor="deposit-tenure">{scheme.type === "pension" ? "Payout period" : "Deposit tenure"}</label>
              <div className="deposit-calc-tenure-wrap">
                <input id="deposit-tenure" type="number" min="1" max="1825" value={tenure} disabled={scheme.tenureLocked} onChange={(event) => setTenure(Math.max(1, Number(event.target.value)))} />
                <select aria-label="Tenure unit" value={unit} disabled={scheme.tenureLocked} onChange={(event) => setUnit(event.target.value)}><option value="days">Days</option><option value="months">Months</option><option value="years">Years</option></select>
              </div>
              {scheme.tenureLocked && <small className="deposit-calc-fixed-tenure"><Check size={12}/> Fixed tenure for this scheme</small>}
            </>}

            <label className={`deposit-calc-senior-toggle${scheme.type === "fixed" && scheme.seniorRate ? " is-supported" : ""}`}>
              <span className="deposit-calc-switch"><input type="checkbox" checked={senior} onChange={(event) => setSenior(event.target.checked)} /><i /></span>
              <span><strong>Senior citizen / eligible category</strong><small>{scheme.type === "fixed" && scheme.seniorRate ? "+0.50% preferred scheme rate applies" : scheme.type === "fd" ? "+0.50% applies to standard FD estimate" : "Additional rate applies only where the scheme permits"}</small></span>
            </label>
            <div className="deposit-calc-validity"><CalendarDays size={15}/><span>{scheme.validity}</span></div>
            <p className="deposit-calc-form-note"><CircleHelp size={14}/> Estimates use the selected scheme rate and tenure. Confirm approved terms with a society branch.</p>
          </section>

          <section className="deposit-calc-result-card" aria-live="polite" aria-labelledby="deposit-calc-results-title">
            <div className="deposit-calc-result-head"><span><Sparkles size={17}/></span><div><small>YOUR ESTIMATED RETURNS</small><h2 id="deposit-calc-results-title">{scheme.name}</h2></div><span className="deposit-calc-result-badge"><BadgePercent size={13}/> Indicative</span></div>
            <div className="deposit-calc-total"><small>{result.maturityLabel}</small><strong>{money(result.maturity, language)}</strong><span>{language === "mr" ? `${result.years < 1 ? new Intl.NumberFormat("mr-IN").format(result.days) + " दिवस" : `${Number(result.years.toFixed(2))} वर्षे`} आणि ${result.rateLabel} या आधारावर` : `Based on ${result.years < 1 ? `${result.days} days` : `${Number(result.years.toFixed(2))} years`} at ${result.rateLabel}`}</span></div>
            {result.payout > 0 && <div className="deposit-calc-payout"><span><Wallet size={17}/>{scheme.type === "pension" ? "Estimated monthly payout" : "Estimated monthly installment"}</span><strong>{money(result.payout, language)}<small>{language === "mr" ? " / महिना" : " / month"}</small></strong></div>}
            <div className="deposit-calc-result-rows">
              <div><span>{result.principalLabel}</span><strong>{money(scheme.type === "recurring" || scheme.type === "lakhpati" ? result.breakdownPrincipal : result.principal, language)}</strong></div>
              <div><span>Applicable interest rate</span><strong className="deposit-calc-rate-value">{result.rateLabel}</strong></div>
              <div><span>{result.interestLabel}</span><strong className="deposit-calc-interest-value">{money(result.interest, language)}</strong></div>
              <div><span>{result.maturityLabel}</span><strong>{money(result.maturity, language)}</strong></div>
            </div>
            <div className="deposit-calc-breakdown">
              <div className="deposit-calc-breakdown-label"><strong>Value breakdown</strong><span>{Math.round(principalShare)}% principal · {Math.round(100 - principalShare)}% interest</span></div>
              <div className="deposit-calc-breakdown-bar" role="img" aria-label={`Principal ${Math.round(principalShare)} percent, interest ${Math.round(100 - principalShare)} percent`}><span style={{ width: `${principalShare}%` }}/></div>
              <div className="deposit-calc-legend"><span><i/> Principal {money(result.principal, language)}</span><span><i/> Interest {money(result.interest, language)}</span></div>
            </div>
            <Link className="deposit-calc-contact" to="/customer-service/enquiry">Ask about this scheme <ArrowRight size={16}/></Link>
            <p className="deposit-calc-disclaimer"><ShieldCheck size={13}/> Estimates are for information only. Actual returns depend on approved society terms, compounding, tax and payout instructions.</p>
          </section>
        </div>

        <section className="deposit-calc-scheme-note"><div><span><RotateCcw size={18}/></span><p><strong>Need help choosing a scheme?</strong><br/>Our branch team can explain eligibility, payout options and current deposit conditions.</p></div><Link to="/branches/directory">Find a branch <ArrowRight size={15}/></Link></section>
      </main>
    </TranslateTree>
  );
}
