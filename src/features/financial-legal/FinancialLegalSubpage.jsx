import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, BarChart3, BookOpen, Check, Eye, FileText, Info, Landmark, LockKeyhole, ShieldCheck } from "lucide-react";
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
      {content && <>
        <p className="legal-intro">{content.intro}</p>
        <div className="legal-policy-grid">{content.points.map((point,index) => { const labels = section === "privacy-security" ? ["Information we collect","How information is used","Protecting member information","Your requests","Keep credentials private","Check unexpected messages","Monitor account activity","Report concerns promptly"] : ["General information","Product terms","Protect your details","External services","Keyboard access","Clear labels","Request another format","Share feedback"]; return <article key={point}><span>{String(index+1).padStart(2,"0")}</span><div><h3>{labels[index]}</h3><p>{point}</p></div></article>; })}</div>
        {section === "privacy-security" && <div className="legal-security-callout"><ShieldCheck size={20}/><div><strong>Never share your PIN or one-time passcode.</strong><p>The society will not ask for secret credentials to answer a query or process a refund.</p></div></div>}
        {section === "terms-accessibility" && <Link className="legal-feedback-link" to="/customer-service/enquiry">Send accessibility feedback <ArrowRight size={14}/></Link>}
        <p className="legal-sub-note"><Info size={15}/> Draft guidance for preview. The society should review and approve official policy wording before publication.</p>
      </>}
    </div>
  </main></TranslateTree>;
}
