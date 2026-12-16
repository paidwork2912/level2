import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  BriefcaseBusiness,
  CalendarClock,
  Check,
  ChevronDown,
  FileText,
  Landmark,
  PiggyBank,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import {
  depositAccounts,
  termDeposits,
  depositRates,
  depositCharges,
  depositEligibility,
  depositDocuments,
  depositFaqs,
} from "./data";
import { TranslateTree } from "../../i18n/LanguageContext";

const depositIcons = {
  Wallet,
  BriefcaseBusiness,
  Landmark,
  CalendarClock,
  Sparkles,
};
const infoTabs = [
  "Eligibility",
  "Documents",
  "Interest rates",
  "Charges",
  "FAQs",
];

function DepositFAQs() {
  const [open, setOpen] = useState(0);
  return (
    <TranslateTree>
      <div className="deposit-faq-list">
        {depositFaqs.map((faq, i) => (
          <article
            className={`deposit-faq ${open === i ? "is-open" : ""}`}
            key={faq.q}
          >
            <button
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span>{faq.q}</span>
              <ChevronDown size={17} />
            </button>
            {open === i && <p>{faq.a}</p>}
          </article>
        ))}
      </div>
    </TranslateTree>
  );
}

function DepositInfo({ tab, setTab }) {
  return (
    <TranslateTree>
      <section className="deposit-info-section" id="deposit-information">
        <div className="deposit-section-title">
          <span className="loan-kicker">
            <span className="eyebrow-dot" /> Plan your deposit
          </span>
          <h2>Information before you open.</h2>
          <p>Review common requirements and indicative product information.</p>
        </div>
        <div className="deposit-info-card">
          <div
            className="deposit-info-tabs"
            role="tablist"
            aria-label="Deposit information"
          >
            {infoTabs.map((name) => (
              <button
                key={name}
                role="tab"
                aria-selected={tab === name ? "true" : "false"}
                className={tab === name ? "active" : ""}
                onClick={() => setTab(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="deposit-info-panel" role="tabpanel">
            {tab === "Eligibility" && (
              <div className="deposit-check-layout">
                <div>
                  <span className="deposit-panel-kicker">
                    <ShieldCheck size={16} /> Who can apply
                  </span>
                  <h3>Simple, transparent requirements.</h3>
                  <p>
                    Eligibility depends on the selected account or deposit
                    product and its current terms.
                  </p>
                </div>
                <ul className="deposit-check-list">
                  {depositEligibility.map((item) => (
                    <li key={item}>
                      <Check size={15} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {tab === "Documents" && (
              <div className="deposit-doc-layout">
                <div>
                  <span className="deposit-panel-kicker">
                    <FileText size={16} /> Documents checklist
                  </span>
                  <h3>Bring these to your branch.</h3>
                  <p>
                    Additional information may be requested based on your
                    account type.
                  </p>
                </div>
                <ul className="deposit-doc-list">
                  {depositDocuments.map((item, i) => (
                    <li key={item}>
                      <span>0{i + 1}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {tab === "Interest rates" && (
              <div className="deposit-rates-content">
                <div className="deposit-panel-heading">
                  <div>
                    <span className="deposit-panel-kicker">
                      <Banknote size={16} /> TERM DEPOSITS
                    </span>
                    <h3>Indicative interest rate schedule</h3>
                  </div>
                  <span className="deposit-preview-badge">Preview data</span>
                </div>
                <div className="deposit-data-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Deposit term</th>
                        <th>General</th>
                        <th>Senior citizens</th>
                      </tr>
                    </thead>
                    <tbody>
                      {depositRates.map((row) => (
                        <tr key={row.term}>
                          <td>{row.term}</td>
                          <td>
                            <strong>{row.general}</strong>
                          </td>
                          <td>
                            <strong>{row.senior}</strong>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="deposit-table-note">
                  Rates shown are mock values. Confirm the approved rate sheet
                  with the society before booking.
                </p>
              </div>
            )}
            {tab === "Charges" && (
              <div className="deposit-rates-content">
                <div className="deposit-panel-heading">
                  <div>
                    <span className="deposit-panel-kicker">
                      <Wallet size={16} /> SERVICE SCHEDULE
                    </span>
                    <h3>Indicative charges</h3>
                  </div>
                  <span className="deposit-preview-badge">Preview data</span>
                </div>
                <div className="deposit-data-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Charge</th>
                        <th>Amount / basis</th>
                        <th>Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {depositCharges.map((row) => (
                        <tr key={row.item}>
                          <td>{row.item}</td>
                          <td>
                            <strong>{row.amount}</strong>
                          </td>
                          <td>{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="deposit-table-note">
                  Any applicable statutory deductions follow prevailing rules.
                  Confirm the society’s current schedule.
                </p>
              </div>
            )}
            {tab === "FAQs" && (
              <div className="deposit-faqs-content">
                <div>
                  <span className="deposit-panel-kicker">
                    <PiggyBank size={16} /> QUICK ANSWERS
                  </span>
                  <h3>Frequently asked questions</h3>
                </div>
                <DepositFAQs />
              </div>
            )}
          </div>
        </div>
      </section>
    </TranslateTree>
  );
}

export default function Deposits() {
  const [selectedAccount, setSelectedAccount] = useState("savings");
  const [selectedTerm, setSelectedTerm] = useState("fd");
  const [infoTab, setInfoTab] = useState("Eligibility");
  const account = depositAccounts.find((item) => item.id === selectedAccount);
  const term = termDeposits.find((item) => item.id === selectedTerm);
  const AccountIcon = depositIcons[account.icon];
  const TermIcon = depositIcons[term.icon];
  return (
    <TranslateTree>
      <main className="deposits-page">
        <section className="deposit-hero">
          <div className="deposit-hero-pattern" />
          <div className="deposit-hero-inner">
            <div>
              <span className="eyebrow eyebrow-light">
                <ShieldCheck size={15} /> Save steadily · grow confidently
              </span>
              <h1>
                Make room for
                <br />
                <em>what’s next.</em>
              </h1>
              <p>
                From everyday accounts to long-term deposits, find a savings
                option for your plans.
              </p>
              <div className="deposit-hero-actions">
                <a className="button button-gold" href="#deposit-accounts">
                  Explore accounts <ArrowRight size={16} />
                </a>
                <a className="button button-outline" href="#term-deposits">
                  Compare deposit plans
                </a>
              </div>
            </div>
            <div className="deposit-hero-visual">
              <div className="deposit-coin coin-a">₹</div>
              <div className="deposit-coin coin-b">₹</div>
              <div className="deposit-hero-orbit">
                <div>
                  <PiggyBank size={54} />
                </div>
              </div>
              <span className="deposit-visual-chip">
                <Sparkles size={15} /> Built around your goals
              </span>
            </div>
          </div>
          <div className="deposit-hero-foot">
            <span>
              <Wallet size={15} /> Savings accounts
            </span>
            <span>
              <Landmark size={15} /> Fixed deposits
            </span>
            <span>
              <CalendarClock size={15} /> Recurring deposits
            </span>
          </div>
        </section>

        <nav className="deposit-subnav" aria-label="Deposit sections">
          <a href="#deposit-accounts">Accounts</a>
          <a href="#term-deposits">Term &amp; special deposits</a>
          <a
            href="#deposit-information"
            onClick={() => setInfoTab("Eligibility")}
          >
            Eligibility &amp; rates
          </a>
          <a href="#deposit-information" onClick={() => setInfoTab("FAQs")}>
            FAQs
          </a>
        </nav>

        <section className="deposit-accounts-section" id="deposit-accounts">
          <div className="deposit-section-title">
            <span className="loan-kicker">
              <span className="eyebrow-dot" /> Everyday accounts
            </span>
            <h2>Start with the right account.</h2>
            <p>
              Choose a convenient account type for your personal or business
              banking.
            </p>
          </div>
          <div className="deposit-account-layout">
            <div className="deposit-account-list">
              {depositAccounts.map((item) => {
                const Icon = depositIcons[item.icon];
                return (
                  <button
                    className={`deposit-account-option ${selectedAccount === item.id ? "active" : ""}`}
                    key={item.id}
                    onClick={() => setSelectedAccount(item.id)}
                  >
                    <span>
                      <Icon size={19} />
                    </span>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.badge}</small>
                    </span>
                    <ArrowUpRight size={16} />
                  </button>
                );
              })}
            </div>
            <article className="deposit-account-detail">
              <div className="deposit-feature-top">
                <span className="deposit-feature-icon">
                  <AccountIcon size={25} />
                </span>
                <span className="deposit-feature-badge">{account.badge}</span>
              </div>
              <h3>{account.title}</h3>
              <p>{account.features}</p>
              <div className="deposit-minimum">
                <span>Minimum balance</span>
                <strong>{account.minimum}</strong>
              </div>
              <div className="deposit-benefits">
                {account.benefits.map((item) => (
                  <span key={item}>
                    <Check size={14} />
                    {item}
                  </span>
                ))}
              </div>
              <Link className="text-link" to="/customer-service/enquiry">
                Ask about this account <ArrowRight size={15} />
              </Link>
            </article>
          </div>
        </section>

        <section className="term-deposits-section" id="term-deposits">
          <div className="deposit-section-title">
            <span className="loan-kicker">
              <span className="eyebrow-dot" /> Term &amp; special deposits
            </span>
            <h2>Save towards your milestones.</h2>
            <p>
              Explore a term deposit, build a monthly habit or ask about current
              special schemes.
            </p>
          </div>
          <div className="term-deposit-layout">
            <div className="term-deposit-cards">
              {termDeposits.map((item) => {
                const Icon = depositIcons[item.icon];
                return (
                  <button
                    className={`term-deposit-card ${selectedTerm === item.id ? "active" : ""}`}
                    key={item.id}
                    onClick={() => setSelectedTerm(item.id)}
                  >
                    <span className="term-card-icon">
                      <Icon size={21} />
                    </span>
                    <span className="term-card-badge">{item.badge}</span>
                    <strong>{item.title}</strong>
                    <span className="term-card-action">
                      View details <ArrowRight size={14} />
                    </span>
                  </button>
                );
              })}
            </div>
            <article className="term-deposit-detail">
              <div className="term-detail-icon">
                <TermIcon size={22} />
              </div>
              <span className="loan-kicker">
                <span className="eyebrow-dot" /> SELECTED DEPOSIT
              </span>
              <h3>{term.title}</h3>
              <p>{term.detail}</p>
              <div className="term-tags">
                {term.tags.map((tag) => (
                  <span key={tag}>
                    <Check size={12} />
                    {tag}
                  </span>
                ))}
              </div>
              <Link className="button button-brand" to="/customer-service/faqs">
                Get product details <ArrowRight size={15} />
              </Link>
            </article>
          </div>
        </section>

        <DepositInfo tab={infoTab} setTab={setInfoTab} />
        <section className="deposit-cta">
          <div className="deposit-cta-icon">
            <PiggyBank size={24} />
          </div>
          <div>
            <span className="eyebrow eyebrow-light">
              Personal support at your branch
            </span>
            <h2>Let’s plan your next step.</h2>
            <p>
              Ask our team about account opening, current rates and deposit
              terms.
            </p>
          </div>
          <Link className="button button-white" to="/branches/directory">
            Find a branch <ArrowRight size={16} />
          </Link>
          <span className="deposit-cta-decoration">₹</span>
        </section>
      </main>
    </TranslateTree>
  );
}
