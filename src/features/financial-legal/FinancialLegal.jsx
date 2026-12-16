import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
  ArrowDownToLine,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  Eye,
  FileText,
  Info,
  Landmark,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import {
  legalSections,
  annualReports,
  disclosures,
  legalContent,
} from "./data";
import { TranslateTree, translate, useLanguage } from "../../i18n/LanguageContext";

const legalIcons = {
  FileText,
  BarChart3,
  ShieldCheck,
  BookOpen,
  Eye,
  LockKeyhole,
  Info,
};
function downloadReport(report, language = "en") {
  const content = `${translate(report.title, language)}\n\n${translate("Mock annual report for frontend preview. Replace with the society's approved report before publication.", language)}`;
  const url = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `annual-report-${report.year.replace("–", "-")}-mock.txt`;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function LegalPanel({ section }) {
  const { language } = useLanguage();
  if (section === "annual-reports")
    return (
      <TranslateTree>
        <div className="legal-panel-content">
          <div className="legal-content-heading">
            <span className="legal-content-icon">
              <FileText size={19} />
            </span>
            <div>
              <span>REPORT ARCHIVE</span>
              <h2>Annual reports</h2>
              <p>Browse year-wise report cards from the society.</p>
            </div>
          </div>
          <div className="annual-report-grid">
            {annualReports.map((report) => (
              <article className="annual-report-card" key={report.year}>
                <div className="report-card-top">
                  <span>
                    <FileText size={20} />
                  </span>
                  <small>{report.year}</small>
                </div>
                <h3>{report.title}</h3>
                <p>Annual report · {report.date}</p>
                <div className="report-card-foot">
                  <span>{report.size}</span>
                  <button onClick={() => downloadReport(report, language)}>
                    <ArrowDownToLine size={14} /> Mock download
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="legal-preview-note">
            Report cards are sample entries. Downloads create text preview
            files, not official reports.
          </p>
        </div>
      </TranslateTree>
    );
  if (section === "disclosures")
    return (
      <TranslateTree>
        <div className="legal-panel-content" id="disclosures">
          <div className="legal-content-heading">
            <span className="legal-content-icon">
              <BarChart3 size={19} />
            </span>
            <div>
              <span>MEMBER INFORMATION</span>
              <h2>Financial disclosures</h2>
              <p>Key financial statements and regulatory information.</p>
            </div>
          </div>
          <div className="disclosure-list">
            {disclosures.map((item, i) => (
              <article key={item.title}>
                <span className="disclosure-number">0{i + 1}</span>
                <div>
                  <small>{item.period}</small>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
                <span className="disclosure-status">
                  <Check size={13} /> Information hub
                </span>
              </article>
            ))}
          </div>
          <div className="disclosure-callout">
            <Info size={17} />
            <p>
              Audited figures, statutory filings and current regulatory
              disclosures should be published only from verified society
              records.
            </p>
          </div>
        </div>
      </TranslateTree>
    );
  const content = legalContent[section];
  const Icon =
    legalIcons[legalSections.find((item) => item.id === section)?.icon] || Info;
  return (
    <TranslateTree>
      <div className="legal-panel-content legal-copy" id={section}>
        <div className="legal-content-heading">
          <span className="legal-content-icon">
            <Icon size={19} />
          </span>
          <div>
            <span>SOCIETY INFORMATION</span>
            <h2>{content.title}</h2>
            <p>{content.intro}</p>
          </div>
        </div>
        <div className="legal-copy-body">
          {section === "privacy-security" && (
            <div className="security-callout">
              <ShieldCheck size={20} />
              <span>
                <strong>Keep your credentials private.</strong>
                <small>
                  The society will never need your PIN or one-time passcode to
                  help with a query.
                </small>
              </span>
            </div>
          )}
          <h3>
            {section === "privacy-security"
              ? "Privacy and security guidance"
              : "Important information"}
          </h3>
          <ul>
            {content.points.map((point) => (
              <li key={point}>
                <Check size={15} />
                {point}
              </li>
            ))}
          </ul>
          {section === "terms-accessibility" && (
            <Link className="text-link" to="/customer-service/enquiry">
              Send accessibility feedback <ArrowRight size={15} />
            </Link>
          )}
        </div>
        <p className="legal-preview-note">
          Draft content for frontend preview. Have the society review and
          approve its official policy text before launch.
        </p>
      </div>
    </TranslateTree>
  );
}

export default function FinancialLegal() {
  const location = useLocation();
  const navigate = useNavigate();
  const [active, setActive] = useState("annual-reports");
  useEffect(() => {
    const hash = location.hash.slice(1);
    if (legalSections.some((item) => item.id === hash)) setActive(hash);
  }, [location.hash]);
  return (
    <TranslateTree>
      <main className="financial-page">
        <section className="financial-hero">
          <div className="financial-hero-pattern" />
          <div className="financial-hero-inner">
            <div>
              <span className="eyebrow eyebrow-light">
                <Landmark size={15} /> Transparency &amp; trust
              </span>
              <h1>
                Financial &amp; legal
                <br />
                <em>information.</em>
              </h1>
              <p>
                Find reports, disclosures, policies and guidance about the
                society and this website.
              </p>
            </div>
            <div className="financial-hero-art">
              <span className="financial-orbit orbit-one" />
              <span className="financial-orbit orbit-two" />
              <span className="financial-hero-icon">
                <ShieldCheck size={45} />
              </span>
              <span className="financial-hero-chip">Member information</span>
            </div>
          </div>
        </section>
        <section className="financial-hub">
          <div className="financial-hub-heading">
            <span className="loan-kicker">
              <span className="eyebrow-dot" /> Information centre
            </span>
            <h2>Explore our documents &amp; policies.</h2>
            <p>Choose a topic to view its information.</p>
          </div>
          <div className="financial-layout">
            <nav
              className="financial-sidebar"
              aria-label="Financial and legal topics"
            >
              {legalSections.map((item) => {
                const Icon = legalIcons[item.icon];
                return (
                  <button
                    key={item.id}
                    className={active === item.id ? "active" : ""}
                    onClick={() => navigate(`/financial-legal/${item.id}`)}
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                    <ArrowRight size={14} />
                  </button>
                );
              })}
            </nav>
            <section className="financial-content">
              <LegalPanel section={active} />
            </section>
          </div>
          <p className="financial-data-disclaimer">
            All reports, rates, financial information and policy text in this
            frontend preview are mock content unless explicitly verified and
            approved by the society.
          </p>
        </section>
      </main>
    </TranslateTree>
  );
}
