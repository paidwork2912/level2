import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Banknote, Check, FileText, ShieldCheck } from "lucide-react";
import { depositSchemes } from "./data";
import { TranslateTree } from "../../i18n/LanguageContext";
import "../shared/ProductSubpages.css";

export default function DepositSchemePage() {
  const { slug } = useParams();
  const scheme = depositSchemes.find((item) => item.id === slug);
  if (!scheme) return <TranslateTree><main className="product-subpage"><div className="product-sub-content"><h1>Scheme not found</h1><Link to="/deposits/term-deposits">Browse all deposit schemes</Link></div></main></TranslateTree>;

  const facts = [
    ["Tenure", scheme.tenure],
    ["Interest rate", scheme.rate],
    ["Minimum deposit / installment", scheme.minimum],
    ["Contribution pattern", scheme.contribution],
    ["Payout / maturity", scheme.payout],
  ];

  return <TranslateTree><main className="product-subpage scheme-detail-page">
    <header className="product-sub-hero"><div><span><Banknote size={15}/> DEPOSIT SCHEME</span><h1>{scheme.title}</h1><p>{scheme.summary}</p></div></header>
    <div className="product-sub-content">
      <Link className="scheme-back-link" to="/deposits/term-deposits"><ArrowLeft size={16}/> All deposit schemes</Link>
      <section className="scheme-detail-overview"><div><span className="product-info-badge">{scheme.badge}</span><h2>Scheme overview</h2><p>{scheme.description}</p></div><div className="scheme-detail-facts">{facts.map(([label, value])=><article key={label}><small>{label}</small><strong>{value}</strong></article>)}</div></section>
      <div className="deposit-requirements-grid scheme-requirements-grid">
        <section className="scheme-requirement-card"><h2><ShieldCheck size={19}/> Eligibility &amp; minimum criteria</h2><p>{scheme.eligibility}</p><p>{scheme.criteria}</p></section>
        <section className="scheme-requirement-card"><h2><FileText size={19}/> Documents to prepare</h2><p>{scheme.documents}</p><ul>{["Bring original documents for verification.", "Ask the branch whether additional forms or proofs apply to this scheme."].map((x)=><li key={x}><Check size={15}/>{x}</li>)}</ul></section>
      </div>
      <aside className="scheme-detail-note"><strong>Confirm before you deposit</strong><p>Rates, minimum amounts, offer availability and scheme conditions can change. Please obtain the current approved terms from the society before opening a deposit.</p><Link to="/branches/directory">Find a branch <ArrowRight size={15}/></Link></aside>
      <div className="scheme-detail-actions"><Link className="button button-gold" to="/customer-service/enquiry">Ask about this scheme <ArrowRight size={16}/></Link><Link to="/deposits/calculator">Estimate a deposit return</Link></div>
    </div>
  </main></TranslateTree>;
}
