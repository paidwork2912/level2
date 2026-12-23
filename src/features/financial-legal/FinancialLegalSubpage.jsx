import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Accessibility,
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  Database,
  ExternalLink,
  Eye,
  FileCheck2,
  FileText,
  Fingerprint,
  Info,
  Keyboard,
  Landmark,
  LockKeyhole,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";
import { annualReports, disclosures, legalContent, legalSections } from "./data";
import { TranslateTree } from "../../i18n/LanguageContext";
import "./FinancialLegalSubpage.css";

const icons = { FileText, BarChart3, ShieldCheck, BookOpen, Eye, LockKeyhole, Info };
const titles = {
  "annual-reports": "Annual reports",
  disclosures: "Financial disclosures",
  "privacy-security": "Privacy & Security",
  "terms-accessibility": "Terms of Use & Accessibility",
};
const categories = ["All categories", "Annual statement", "Regulatory disclosure", "Current schedule"];
const privacyPointIcons = [
  Database,
  Eye,
  ShieldCheck,
  MessageSquareText,
  LockKeyhole,
  Bell,
  Activity,
  CheckCircle2,
];
const termsPointIcons = [
  FileText,
  FileCheck2,
  ShieldCheck,
  ExternalLink,
  Keyboard,
  CheckCircle2,
  Accessibility,
  MessageSquareText,
];

export default function FinancialLegalSubpage() {
  const { pathname } = useLocation();
  const section = pathname.split("/").at(-1);
  const [year, setYear] = useState("All years");
  const [category, setCategory] = useState("All categories");
  const title = titles[section] || "Financial & legal information";
  const Icon = icons[legalSections.find((item) => item.id === section)?.icon] || Landmark;
  const reports = useMemo(() => annualReports.filter((report) => year === "All years" || report.year === year), [year]);
  const filteredDisclosures = useMemo(() => disclosures.filter((item) => category === "All categories" || item.period === category), [category]);
  const content = legalContent[section];
  return <TranslateTree><main className="legal-subpage">
    <header className="legal-sub-hero"><div className="legal-sub-hero-inner">
      <span className="legal-sub-kicker"><Landmark size={14}/> Transparency &amp; trust</span>
      <h1>{title}</h1><p>Find reports, disclosures, policies and guidance about the society and this website.</p>
    </div></header>
    <div className="legal-sub-content">
      <div className="legal-sub-title"><span><Icon size={19}/></span><div><small>FINANCIAL &amp; LEGAL INFORMATION</small><h2>{title}</h2></div></div>
      {section === "annual-reports" && <>
        <div className="legal-filterbar"><div><strong>Report archive</strong><span>{reports.length} sample reports</span></div><label>Reporting year<select value={year} onChange={(event) => setYear(event.target.value)}><option>All years</option>{annualReports.map((report) => <option key={report.year}>{report.year}</option>)}</select></label></div>
        <div className="legal-report-grid">{reports.map((report) => <article className="legal-report-card" key={report.year}><div className="legal-report-icon"><FileText size={21}/></div><span className="legal-badge">Mock report</span><small>REPORTING YEAR</small><strong>{report.year}</strong><h3>{report.title}</h3><p>Annual report · {report.date}</p><footer><span>{report.size}</span><span>Preview only</span></footer></article>)}</div>
        <p className="legal-sub-note"><Info size={15}/> Sample archive entries. Official report files will appear here after the society supplies approved documents.</p>
      </>}
      {section === "disclosures" && <>
        <div className="legal-filterbar"><div><strong>Member disclosures</strong><span>Published information categories</span></div><label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((value) => <option key={value}>{value}</option>)}</select></label></div>
        <div className="legal-disclosure-grid">{filteredDisclosures.map((item,index) => <article className="legal-disclosure-card" key={item.title}><div className="legal-disclosure-top"><span className="legal-disclosure-number">{String(index+1).padStart(2,"0")}</span><span className="legal-badge">{item.period}</span></div><h3>{item.title}</h3><p>{item.detail}</p><footer><span><Check size={14}/> Member information</span><ArrowRight size={15}/></footer></article>)}</div>
        <p className="legal-sub-note"><Info size={15}/> Audited figures and statutory disclosures should be published only from verified society records.</p>
      </>}
      {content && (
        <section className={`legal-policy-experience policy-${section}`}>
          <div className="legal-policy-feature">
            <div className="legal-policy-feature-copy">
              <span className="legal-policy-feature-kicker">
                {section === "privacy-security"
                  ? "YOUR DATA, YOUR TRUST"
                  : "ACCESS FOR EVERYONE"}
              </span>
              <h3>
                {section === "privacy-security"
                  ? "Stay informed. Stay protected."
                  : "Clear terms. A more usable website."}
              </h3>
              <p>{content.intro}</p>
              <div className="legal-policy-feature-tags">
                {section === "privacy-security" ? (
                  <>
                    <span><LockKeyhole size={13} /> Private by design</span>
                    <span><ShieldCheck size={13} /> Protect your account</span>
                  </>
                ) : (
                  <>
                    <span><BookOpen size={13} /> Understand the terms</span>
                    <span><Accessibility size={13} /> Use the site your way</span>
                  </>
                )}
              </div>
            </div>
            <div className="legal-policy-visual" aria-hidden="true">
              <span className="legal-policy-orbit orbit-one" />
              <span className="legal-policy-orbit orbit-two" />
              <span className="legal-policy-orbit orbit-three" />
              <span className="legal-policy-visual-core">
                {section === "privacy-security" ? (
                  <ShieldCheck size={49} strokeWidth={1.4} />
                ) : (
                  <Accessibility size={49} strokeWidth={1.4} />
                )}
              </span>
              <span className="legal-policy-visual-chip chip-one">
                <LockKeyhole size={16} />
              </span>
              <span className="legal-policy-visual-chip chip-two">
                {section === "privacy-security" ? (
                  <Fingerprint size={16} />
                ) : (
                  <Keyboard size={16} />
                )}
              </span>
              <span className="legal-policy-visual-chip chip-three">
                <CheckCircle2 size={16} />
              </span>
            </div>
          </div>
          <div className="legal-policy-grid">
            {content.points.map((point, index) => {
              const labels =
                section === "privacy-security"
                  ? [
                      "Information we collect",
                      "How information is used",
                      "Protecting member information",
                      "Your requests",
                      "Keep credentials private",
                      "Check unexpected messages",
                      "Monitor account activity",
                      "Report concerns promptly",
                    ]
                  : [
                      "General information",
                      "Product terms",
                      "Protect your details",
                      "External services",
                      "Keyboard access",
                      "Clear labels",
                      "Request another format",
                      "Share feedback",
                    ];
              const Icon =
                section === "privacy-security"
                  ? privacyPointIcons[index]
                  : termsPointIcons[index];
              return (
                <article key={point} style={{ "--card-order": index }}>
                  <div className="legal-policy-card-top">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span className="legal-policy-point-icon">
                      <Icon size={19} strokeWidth={1.7} />
                    </span>
                  </div>
                  <h3>{labels[index]}</h3>
                  <p>{point}</p>
                  <span className="legal-policy-card-accent" />
                </article>
              );
            })}
          </div>
          {section === "privacy-security" && (
            <div className="legal-security-callout">
              <ShieldCheck size={22} />
              <div>
                <strong>Never share your PIN or one-time passcode.</strong>
                <p>
                  The society will not ask for secret credentials to answer a
                  query or process a refund.
                </p>
              </div>
            </div>
          )}
          {section === "terms-accessibility" && (
            <div className="legal-accessibility-callout">
              <span><Accessibility size={22} /></span>
              <div>
                <strong>Need help using this website?</strong>
                <p>
                  Tell us what would make the information easier to access.
                </p>
              </div>
              <Link className="legal-feedback-link" to="/customer-service/enquiry">
                Send accessibility feedback <ArrowRight size={14} />
              </Link>
            </div>
          )}
          <p className="legal-sub-note">
            <Info size={15} /> Draft guidance for preview. The society should
            review and approve official policy wording before publication.
          </p>
        </section>
      )}
    </div>
  </main></TranslateTree>;
}
