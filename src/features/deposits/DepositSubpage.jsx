import { useLocation, Link } from "react-router-dom";
import {
  ArrowRight,
  Banknote,
  Building2,
  Camera,
  Check,
  FileText,
  Landmark,
  MapPin,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
  Wallet,
} from "lucide-react";
import {
  depositAccounts,
  depositSchemes,
  depositEligibility,
  depositDocuments,
} from "./data";
import { TranslateTree } from "../../i18n/LanguageContext";
import "../shared/ProductSubpages.css";
import "./EligibilityDocuments.css";

const titles = {
  accounts: "Savings & current accounts",
  schemes: "All deposit schemes",
  "term-deposits": "All deposit schemes",
  "eligibility-documents": "Deposit eligibility & documents",
};

const eligibilityIcons = [UsersRound, Wallet, ShieldCheck, Banknote];
const documentIcons = [FileText, MapPin, Camera, Building2, UserRound];

export default function DepositSubpage() {
  const section = useLocation().pathname.split("/").at(-1);
  const title = titles[section] || "Deposit information";
  const isSchemeDirectory =
    section === "schemes" || section === "term-deposits";

  return (
    <TranslateTree>
      <main
        className={`product-subpage${isSchemeDirectory ? " scheme-directory-page" : ""}${section === "eligibility-documents" ? " deposit-eligibility-page" : ""}`}
      >
        <header className="product-sub-hero">
          <div>
            <span>
              <Landmark size={15} />
              {isSchemeDirectory ? "SAVE WITH PURPOSE" : "MEMBER SAVINGS"}
            </span>
            <h1>{title}</h1>
            <p>
              {isSchemeDirectory
                ? "A plan for every goal. Explore deposit options made to support the way you save."
                : "Explore account and deposit information from Bajirao Patil Nagari Sahakari Patsanstha Maryadit."}
            </p>
          </div>
        </header>
        <div className="product-sub-content">
          {section === "accounts" && (
            <>
              <SectionHead
                icon={<Wallet size={19} />}
                eyebrow="EVERYDAY BANKING"
                title="Choose an account for your needs"
              />
              <div className="product-card-grid">
                {depositAccounts.map((item, index) => (
                  <article className={`product-info-card account-info-card account-tone-${index}`} key={item.id}>
                    <div className="account-card-top">
                      <span className="account-card-icon" aria-hidden="true">
                        {item.id === "current" ? <Building2 size={23} /> : <Wallet size={23} />}
                      </span>
                      <span className="product-info-badge">{item.badge}</span>
                      <small>ACCOUNT 0{index + 1}</small>
                    </div>
                    <h2>{item.title}</h2>
                    <p>{item.features}</p>
                    <div className="product-fact">
                      <small>Minimum balance</small>
                      <strong>{item.minimum}</strong>
                    </div>
                    <ul>
                      {item.benefits.map((benefit) => (
                        <li key={benefit}>
                          <Check size={15} />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </>
          )}

          {isSchemeDirectory && (
            <section className="scheme-discovery">
              <div className="scheme-discovery-heading">
                <div>
                  <span className="scheme-heading-kicker">
                    <Sparkles size={14} /> FIND YOUR SAVING STYLE
                  </span>
                  <h2>Explore our deposit schemes</h2>
                  <p>
                    Compare options at a glance, then open a scheme to see how
                    it works.
                  </p>
                </div>
                <span className="scheme-count">
                  <strong>{depositSchemes.length}</strong> ways to save
                </span>
              </div>
              <div className="product-card-grid scheme-directory-grid">
                {depositSchemes.map((item, index) => (
                  <Link
                    className={`product-info-card scheme-directory-card scheme-card-tone-${index % 4}`}
                    to={`/deposits/schemes/${item.id}`}
                    key={item.id}
                  >
                    <span className="scheme-card-orb">
                      <Banknote size={23} />
                    </span>
                    <span className="product-info-badge">{item.badge}</span>
                    <span className="scheme-card-index">
                      OPTION {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <div className="scheme-card-facts">
                      <span>
                        <small>Tenure</small>
                        <strong>{item.tenure}</strong>
                      </span>
                      <span>
                        <small>Interest</small>
                        <strong>{item.rate.split(" (")[0]}</strong>
                      </span>
                    </div>
                    <span className="scheme-card-link">
                      Explore scheme{" "}
                      <span>
                        <ArrowRight size={16} />
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="scheme-interest-cta">
                <div>
                  <span>CAN’T FIND THE RIGHT FIT?</span>
                  <strong>Tell us what you’re saving for.</strong>
                  <p>
                    Our team can help you explore the available deposit
                    options.
                  </p>
                </div>
                <Link to="/customer-service/enquiry">
                  Talk to our team <ArrowRight size={16} />
                </Link>
              </div>
            </section>
          )}

          {section === "eligibility-documents" && (
            <section className="deposit-checklist">
              <SectionHead
                icon={<ShieldCheck size={19} />}
                eyebrow="BEFORE YOU APPLY"
                title="Eligibility & documents checklist"
              />
              <div className="deposit-prep-intro">
                <div className="deposit-prep-copy">
                  <span className="deposit-prep-kicker">
                    YOUR SAVINGS START HERE
                  </span>
                  <h2>Make your first visit count.</h2>
                  <p>
                    A little preparation makes it easier to discuss the right
                    deposit option with your branch.
                  </p>
                  <div className="deposit-prep-stats">
                    <span>
                      <strong>{String(depositEligibility.length).padStart(2, "0")}</strong>
                      eligibility checks
                    </span>
                    <i />
                    <span>
                      <strong>{String(depositDocuments.length).padStart(2, "0")}</strong>
                      document groups
                    </span>
                  </div>
                </div>
                <div className="deposit-prep-art" aria-hidden="true">
                  <span className="deposit-prep-orbit orbit-outer" />
                  <span className="deposit-prep-orbit orbit-inner" />
                  <span className="deposit-prep-core">
                    <ShieldCheck size={58} strokeWidth={1.35} />
                  </span>
                  <span className="deposit-prep-float float-one">
                    <Wallet size={19} />
                  </span>
                  <span className="deposit-prep-float float-two">
                    <Check size={18} />
                  </span>
                  <span className="deposit-prep-float float-three">
                    <FileText size={17} />
                  </span>
                </div>
              </div>
              <div className="deposit-prep-steps">
                <article>
                  <span className="deposit-step-icon">
                    <UsersRound size={18} />
                  </span>
                  <div>
                    <small>STEP 01</small>
                    <strong>Review eligibility</strong>
                    <p>Check who may apply.</p>
                  </div>
                </article>
                <article>
                  <span className="deposit-step-icon">
                    <FileText size={18} />
                  </span>
                  <div>
                    <small>STEP 02</small>
                    <strong>Prepare documents</strong>
                    <p>Bring originals for verification.</p>
                  </div>
                </article>
                <article>
                  <span className="deposit-step-icon">
                    <Landmark size={18} />
                  </span>
                  <div>
                    <small>STEP 03</small>
                    <strong>Confirm at your branch</strong>
                    <p>Ask about product-specific terms.</p>
                  </div>
                </article>
              </div>
              <div className="deposit-requirements-grid">
                <section className="deposit-requirement-panel eligibility-panel">
                  <div className="deposit-requirement-heading">
                    <span>
                      <UsersRound size={20} />
                    </span>
                    <div>
                      <small>FIRST, CHECK</small>
                      <h3>Who may be eligible</h3>
                    </div>
                    <strong>01</strong>
                  </div>
                  <div className="deposit-checklist-items">
                    {depositEligibility.map((item, index) => {
                      const Icon = eligibilityIcons[index];
                      return (
                        <article key={item} style={{ "--item-index": index }}>
                          <span className="deposit-check-item-icon">
                            <Icon size={18} />
                          </span>
                          <p>{item}</p>
                          <small>{String(index + 1).padStart(2, "0")}</small>
                        </article>
                      );
                    })}
                  </div>
                </section>
                <section className="deposit-requirement-panel documents-panel">
                  <div className="deposit-requirement-heading">
                    <span>
                      <FileText size={20} />
                    </span>
                    <div>
                      <small>NEXT, GATHER</small>
                      <h3>Documents to bring</h3>
                    </div>
                    <strong>02</strong>
                  </div>
                  <div className="deposit-checklist-items">
                    {depositDocuments.map((item, index) => {
                      const Icon = documentIcons[index];
                      return (
                        <article key={item} style={{ "--item-index": index }}>
                          <span className="deposit-check-item-icon">
                            <Icon size={18} />
                          </span>
                          <p>{item}</p>
                          <small>{String(index + 1).padStart(2, "0")}</small>
                        </article>
                      );
                    })}
                  </div>
                </section>
              </div>
              <div className="deposit-checklist-footer">
                <span>
                  <Landmark size={19} />
                </span>
                <p>
                  Product-specific eligibility and document requirements may
                  vary. Confirm the latest details with your branch.
                </p>
                <Link to="/branches/directory">
                  Find a branch <ArrowRight size={15} />
                </Link>
              </div>
            </section>
          )}

          {section !== "accounts" &&
            !isSchemeDirectory &&
            section !== "eligibility-documents" && (
              <p>Information will be available here.</p>
            )}
        </div>
      </main>
    </TranslateTree>
  );
}

function SectionHead({ icon, eyebrow, title }) {
  return (
    <TranslateTree>
      <div className="product-sub-heading">
        <span>{icon}</span>
        <div>
          <small>{eyebrow}</small>
          <h2>{title}</h2>
        </div>
      </div>
    </TranslateTree>
  );
}
