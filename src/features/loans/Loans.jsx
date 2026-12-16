import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CarFront,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  FileText,
  Gem,
  HandCoins,
  House,
  Landmark,
  Percent,
  ShieldCheck,
  UserRound,
  UsersRound,
  Wallet,
} from "lucide-react";
import {
  loanProducts,
  eligibility,
  documents,
  loanRates,
  loanCharges,
  loanFaqs,
} from "./data";
import { TranslateTree, useLanguage } from "../../i18n/LanguageContext";

const productIcons = {
  UserRound,
  Gem,
  CarFront,
  House,
  BriefcaseBusiness,
  UsersRound,
};
const tabs = ["All loans", "Retail", "Business", "Member"];
const money = (value, language = "en") =>
  new Intl.NumberFormat(language === "mr" ? "mr-IN" : "en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function EmiCalculator() {
  const { language } = useLanguage();
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(12);
  const [tenure, setTenure] = useState(36);
  const [unit, setUnit] = useState("months");
  const months = unit === "years" ? tenure * 12 : tenure;
  const calc = useMemo(() => {
    const monthlyRate = rate / 1200;
    const emi =
      monthlyRate === 0
        ? amount / months
        : (amount * monthlyRate * (1 + monthlyRate) ** months) /
          ((1 + monthlyRate) ** months - 1);
    const total = emi * months;
    return { emi, total, interest: total - amount };
  }, [amount, rate, months]);
  const setTenureUnit = (next) => {
    if (next === unit) return;
    setTenure(
      next === "years" ? Math.max(1, Math.round(tenure / 12)) : tenure * 12,
    );
    setUnit(next);
  };
  const interestShare = Math.max(
    0,
    Math.min(100, (calc.interest / calc.total) * 100),
  );
  return (
    <TranslateTree>
      <section className="loan-calculator" id="emi-calculator">
        <div className="loan-calc-heading">
          <div>
            <span className="loan-kicker">
              <Percent size={14} /> Plan your repayments
            </span>
            <h2>EMI calculator</h2>
            <p>Adjust the details to see an estimated monthly repayment.</p>
          </div>
          <span className="calc-badge">
            <HandCoins size={18} /> Quick estimate
          </span>
        </div>
        <div className="emi-layout">
          <div className="emi-controls">
            <label className="emi-control">
              <span className="emi-label">
                <strong>Loan amount</strong>
                <span>Principal</span>
              </span>
              <span className="emi-number">
                <span>₹</span>
                <input
                  aria-label="Loan amount in rupees"
                  type="number"
                  min="10000"
                  max="50000000"
                  step="10000"
                  value={amount}
                  onChange={(e) =>
                    setAmount(
                      Math.min(
                        50000000,
                        Math.max(10000, Number(e.target.value) || 10000),
                      ),
                    )
                  }
                />
              </span>
              <input
                aria-label="Loan amount slider"
                className="loan-range"
                type="range"
                min="10000"
                max="50000000"
                step="10000"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
              />
              <span className="range-ends">
                <span>₹10,000</span>
                <span>₹5 crore</span>
              </span>
            </label>
            <label className="emi-control">
              <span className="emi-label">
                <strong>Interest rate</strong>
                <span>Annual rate</span>
              </span>
              <span className="emi-number">
                <input
                  aria-label="Annual interest rate percentage"
                  type="number"
                  min="0"
                  max="36"
                  step="0.1"
                  value={rate}
                  onChange={(e) =>
                    setRate(
                      Math.min(36, Math.max(0, Number(e.target.value) || 0)),
                    )
                  }
                />
                <span>% p.a.</span>
              </span>
              <input
                aria-label="Interest rate slider"
                className="loan-range"
                type="range"
                min="0"
                max="24"
                step="0.1"
                value={Math.min(rate, 24)}
                onChange={(e) => setRate(Number(e.target.value))}
              />
              <span className="range-ends">
                <span>0%</span>
                <span>24%</span>
              </span>
            </label>
            <label className="emi-control">
              <span className="emi-label">
                <strong>Loan tenure</strong>
                <span>Repayment period</span>
              </span>
              <span className="emi-number">
                <input
                  aria-label="Loan tenure"
                  type="number"
                  min="1"
                  max={unit === "years" ? 30 : 360}
                  value={tenure}
                  onChange={(e) =>
                    setTenure(
                      Math.max(
                        1,
                        Math.min(
                          unit === "years" ? 30 : 360,
                          Number(e.target.value) || 1,
                        ),
                      ),
                    )
                  }
                />
                <select
                  aria-label="Tenure unit"
                  value={unit}
                  onChange={(e) => setTenureUnit(e.target.value)}
                >
                  <option value="months">Months</option>
                  <option value="years">Years</option>
                </select>
              </span>
              <input
                aria-label="Tenure slider"
                className="loan-range"
                type="range"
                min="1"
                max={unit === "years" ? 30 : 360}
                step="1"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
              />
              <span className="range-ends">
                <span>1 {unit === "years" ? "year" : "month"}</span>
                <span>{unit === "years" ? "30 years" : "360 months"}</span>
              </span>
            </label>
          </div>
          <div className="emi-result">
            <span className="emi-result-label">ESTIMATED MONTHLY EMI</span>
            <strong className="emi-value">{money(calc.emi, language)}</strong>
            <div className="emi-donut-row">
              <div
                className="emi-donut"
                style={{ "--interest-share": `${interestShare}%` }}
              >
                <div>
                  <strong>{Math.round(interestShare)}%</strong>
                  <span>interest</span>
                </div>
              </div>
              <div className="emi-legend">
                <span>
                  <i className="principal-dot" />
                  Principal<strong>{money(amount, language)}</strong>
                </span>
                <span>
                  <i className="interest-dot" />
                  Total interest<strong>{money(calc.interest, language)}</strong>
                </span>
              </div>
            </div>
            <div className="emi-total">
              <span>Total payment</span>
              <strong>{money(calc.total, language)}</strong>
            </div>
          </div>
        </div>
        <p className="emi-disclaimer">
          This estimate uses a monthly reducing balance formula. Actual EMI,
          rate, fees and repayment schedule depend on the approved loan terms.
        </p>
      </section>
    </TranslateTree>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <TranslateTree>
      <div className="loan-faq-list">
        {loanFaqs.map((item, index) => (
          <article
            className={`loan-faq ${open === index ? "is-open" : ""}`}
            key={item.question}
          >
            <button
              aria-expanded={open === index}
              onClick={() => setOpen(open === index ? -1 : index)}
            >
              <span>{item.question}</span>
              <ChevronDown size={18} />
            </button>
            {open === index && <p>{item.answer}</p>}
          </article>
        ))}
      </div>
    </TranslateTree>
  );
}

export default function Loans() {
  const [filter, setFilter] = useState("All loans");
  const [selected, setSelected] = useState(null);
  const shown =
    filter === "All loans"
      ? loanProducts
      : loanProducts.filter((product) => product.category === filter);
  const chosen = loanProducts.find((product) => product.id === selected);
  return (
    <TranslateTree>
      <main className="loans-page">
        <section className="loan-hero">
          <div className="loan-hero-pattern" />
          <div className="loan-hero-inner">
            <div>
              <span className="eyebrow eyebrow-light">
                <ShieldCheck size={15} /> Borrow with clarity
              </span>
              <h1>
                Loans that move
                <br />
                <em>life forward.</em>
              </h1>
              <p>
                Explore flexible finance for your home, business, vehicle and
                personal needs, supported by a local team.
              </p>
              <div className="loan-hero-actions">
                <a className="button button-gold" href="#loan-products">
                  Explore loan products <ArrowRight size={16} />
                </a>
                <a className="button button-outline" href="#emi-calculator">
                  Calculate your EMI
                </a>
              </div>
            </div>
            <div className="loan-hero-art">
              <span className="loan-art-ring ring-one" />
              <span className="loan-art-ring ring-two" />
              <span className="loan-art-icon">
                <Landmark size={57} />
              </span>
              <div className="loan-art-card">
                <span>Local support</span>
                <strong>Finance with a human touch</strong>
              </div>
              <span className="loan-art-float">
                <HandCoins size={17} /> Member focused
              </span>
            </div>
          </div>
          <div className="loan-hero-foot">
            <span>
              <ShieldCheck size={15} /> Clear information
            </span>
            <span>
              <Clock3 size={15} /> Repayment options
            </span>
            <span>
              <Landmark size={15} /> Branch assistance
            </span>
          </div>
        </section>

        <section className="loan-products-section" id="loan-products">
          <div className="loan-section-heading">
            <div>
              <span className="loan-kicker">
                <span className="eyebrow-dot" /> Find a suitable option
              </span>
              <h2>Loan products</h2>
              <p>Explore our retail, business and member loan categories.</p>
            </div>
            <span className="loan-product-count">
              <strong>06</strong> product types
            </span>
          </div>
          <div
            className="loan-tabs"
            role="tablist"
            aria-label="Filter loan products"
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={filter === tab}
                className={filter === tab ? "active" : ""}
                onClick={() => {
                  setFilter(tab);
                  setSelected(null);
                }}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="loan-product-grid">
            {shown.map((product) => {
              const Icon = productIcons[product.icon];
              return (
                <button
                  type="button"
                  className={`loan-product-card ${selected === product.id ? "selected" : ""}`}
                  key={product.id}
                  onClick={() =>
                    setSelected(selected === product.id ? null : product.id)
                  }
                  aria-pressed={selected === product.id}
                >
                  <span className="loan-product-icon">
                    <Icon size={22} />
                  </span>
                  <span className="loan-product-category">
                    {product.category}
                  </span>
                  <strong>{product.name}</strong>
                  <span className="loan-product-summary">
                    {product.summary}
                  </span>
                  <span className="loan-product-link">
                    View details <ArrowRight size={15} />
                  </span>
                </button>
              );
            })}
          </div>
          {chosen && (
            <article className="loan-product-detail">
              <div>
                <span className="loan-kicker">
                  <span className="eyebrow-dot" /> {chosen.category} finance
                </span>
                <h3>{chosen.name}</h3>
                <p>{chosen.detail}</p>
              </div>
              <div className="loan-detail-facts">
                <span>
                  <small>Indicative rate</small>
                  <strong>{chosen.rate}</strong>
                </span>
                <span>
                  <small>Loan amount</small>
                  <strong>{chosen.amount}</strong>
                </span>
                <span>
                  <small>Repayment</small>
                  <strong>{chosen.tenure}</strong>
                </span>
              </div>
              <Link className="button button-brand" to="/customer-service/enquiry">
                Ask a branch <ArrowRight size={15} />
              </Link>
            </article>
          )}
        </section>

        <EmiCalculator />

        <section className="loan-info-section">
          <div className="loan-section-heading">
            <div>
              <span className="loan-kicker">
                <span className="eyebrow-dot" /> Before you apply
              </span>
              <h2>Know what to expect.</h2>
              <p>Review the essentials before speaking with a loan officer.</p>
            </div>
          </div>
          <div className="loan-info-grid">
            <article className="loan-info-card" id="eligibility">
              <div className="loan-info-card-head">
                <span className="loan-info-icon">
                  <Check size={20} />
                </span>
                <div>
                  <span>01 · ELIGIBILITY</span>
                  <h3>Who can apply</h3>
                </div>
              </div>
              <ul className="loan-check-list">
                {eligibility.map((item) => (
                  <li key={item}>
                    <Check size={15} />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
            <article className="loan-info-card" id="documents">
              <div className="loan-info-card-head">
                <span className="loan-info-icon">
                  <FileText size={20} />
                </span>
                <div>
                  <span>02 · DOCUMENTS</span>
                  <h3>What to prepare</h3>
                </div>
              </div>
              <div className="loan-doc-groups">
                {documents.map((group) => (
                  <div key={group.title}>
                    <h4>{group.title}</h4>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="loan-tables-section">
          <div className="loan-section-heading">
            <div>
              <span className="loan-kicker">
                <span className="eyebrow-dot" /> Understand the costs
              </span>
              <h2>Rates &amp; charges</h2>
              <p>Indicative mock schedules for this frontend preview.</p>
            </div>
          </div>
          <div className="loan-table-grid">
            <article className="loan-table-card" id="rates">
              <div className="loan-table-title">
                <span className="loan-info-icon">
                  <Percent size={19} />
                </span>
                <div>
                  <span>INTEREST</span>
                  <h3>Indicative interest rates</h3>
                </div>
              </div>
              <div className="loan-data-table">
                <table>
                  <thead>
                    <tr>
                      <th>Loan product</th>
                      <th>Rate range</th>
                      <th>Basis</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loanRates.map((row) => (
                      <tr key={row.product}>
                        <td>{row.product}</td>
                        <td>
                          <strong>{row.rate}</strong>
                        </td>
                        <td>{row.basis}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
            <article className="loan-table-card" id="charges">
              <div className="loan-table-title">
                <span className="loan-info-icon">
                  <Wallet size={19} />
                </span>
                <div>
                  <span>FEES &amp; OTHER COSTS</span>
                  <h3>Applicable charges</h3>
                </div>
              </div>
              <div className="loan-data-table">
                <table>
                  <thead>
                    <tr>
                      <th>Charge</th>
                      <th>Indicative amount</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loanCharges.map((row) => (
                      <tr key={row.charge}>
                        <td>{row.charge}</td>
                        <td>
                          <strong>{row.amount}</strong>
                        </td>
                        <td>{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          </div>
          <p className="loan-table-note">
            <CircleHelp size={14} /> Rates, fees and conditions are sample
            values. The society’s approved schedule and your signed loan
            documents govern.
          </p>
        </section>

        <section className="loan-faq-section" id="faqs">
          <div className="loan-faq-intro">
            <span className="loan-kicker">
              <span className="eyebrow-dot" /> Helpful answers
            </span>
            <h2>Frequently asked questions</h2>
            <p>Need more help? Our team can walk you through your options.</p>
            <Link className="text-link" to="/customer-service/faqs">
              Talk to customer service <ArrowUpRight size={16} />
            </Link>
          </div>
          <FAQ />
        </section>
        <section className="loan-cta">
          <span className="loan-cta-icon">
            <Landmark size={25} />
          </span>
          <div>
            <span className="eyebrow eyebrow-light">
              A local team is ready to help
            </span>
            <h2>Let’s find the right way forward.</h2>
            <p>
              Talk with a branch representative about eligibility and current
              terms.
            </p>
          </div>
          <Link className="button button-white" to="/branches/directory">
            Find a branch <ArrowRight size={16} />
          </Link>
          <span className="loan-cta-decoration">BP</span>
        </section>
      </main>
    </TranslateTree>
  );
}
