import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Landmark,
  PiggyBank,
  HandCoins,
  Headset,
  ShieldCheck,
  Bell,
  CalendarDays,
  ChevronRight,
  Shield,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";
import { alerts, schemes, rates, services, announcements } from "./data";
import { TranslateTree } from "../../i18n/LanguageContext";
import { useEffect, useRef, useState } from "react";
import "./Home.css";

const icons = { Landmark, PiggyBank, HandCoins, Headset };
export default function Home({ introComplete }) {
  const homeRef = useRef(null);
  const [noticeOpen, setNoticeOpen] = useState(false);

  useEffect(() => {
    if (!introComplete || window.sessionStorage.getItem("home-notice-dismissed") === "true") return;
    const timer = window.setTimeout(() => setNoticeOpen(true), 2000);
    return () => window.clearTimeout(timer);
  }, [introComplete]);

  useEffect(() => {
    if (!noticeOpen) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setNoticeOpen(false);
        window.sessionStorage.setItem("home-notice-dismissed", "true");
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [noticeOpen]);

  const dismissNotice = () => {
    window.sessionStorage.setItem("home-notice-dismissed", "true");
    setNoticeOpen(false);
  };

  useEffect(() => {
    const root = homeRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("home-animated");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    root.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <TranslateTree>
      <main ref={homeRef} className="home-page">
        {noticeOpen && (
          <div
            className="home-notice-backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) dismissNotice();
            }}
          >
            <section
              className="home-notice-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Society notice"
            >
              <button
                className="home-notice-close"
                type="button"
                aria-label="Close notice"
                onClick={dismissNotice}
              >
                <span aria-hidden="true">×</span>
              </button>
              <img
                src="/NOTICE%20PANEL%20PHOTO%20.png"
                alt="Bajirao Patil Nagari Sahakari Patsanstha Mumbai notice"
              />
            </section>
          </div>
        )}
        <div className="alert-strip" data-reveal>
          <div className="alert-inner">
            <span className="alert-label">
              <Bell size={15} /> Important Alerts
            </span>
            <div className="alert-messages">
              {alerts.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </div>
            <Link to="/news-downloads-careers/updates">
              All notices <ArrowRight size={14} />
            </Link>
          </div>
        </div>
        <section className="hero" data-reveal>
          <div className="hero-pattern" />
          <div className="hero-inner">
            <div className="hero-content">
              <span className="eyebrow hero-eyebrow">
                <ShieldCheck size={15} /> Trusted cooperative service since 2003
              </span>
              <h2>
                Your trusted partner for <em>financial growth.</em>
              </h2>
              <p>
                Attractive deposit options and flexible loan services, backed by
                transparent management and courteous local support.
              </p>
              <div className="hero-highlight-grid">
                <div><span><PiggyBank size={17}/></span><p>Deposit plans<strong>Options for regular saving</strong></p></div>
                <div><span><HandCoins size={17}/></span><p>Loan support<strong>Speak with a local team</strong></p></div>
                <div><span><MapPin size={17}/></span><p>Branch network<strong>11 local branches</strong></p></div>
              </div>
              <div className="hero-actions">
                <Link className="button button-gold" to="/deposits/accounts">
                  Explore deposit schemes <ArrowRight size={17} />
                </Link>
                <Link className="button button-outline" to="/loans/products">
                  Discover our loans
                </Link>
              </div>
              <div className="hero-note">
                <span className="hero-note-icon">
                  <Landmark size={17} />
                </span>
                <span>
                  <strong>Community first, since 2003</strong>
                  <small>Here for your financial journey</small>
                </span>
              </div>
            </div>
            <div className="hero-feature-card">
              <span className="hero-feature-badge">MEMBER SAVINGS</span>
              <div className="hero-feature-main">
                <span className="hero-feature-icon"><PiggyBank size={28}/></span>
                <small>PLANS FOR YOUR NEXT CHAPTER</small>
                <h3>{schemes[0].title}</h3>
                <p>{schemes[0].detail}</p>
                <Link to="/deposits/term-deposits" className="hero-feature-link">Explore deposit options <ArrowRight size={15}/></Link>
              </div>
              <div className="hero-feature-secondary"><span><Landmark size={17}/></span><div><small>ALSO AVAILABLE</small><strong>{schemes[1].title}</strong></div><ArrowUpRight size={16}/></div>
              <p className="hero-feature-note">Ask a branch to confirm current schemes and terms.</p>
            </div>
          </div>
        </section>
        <section className="institution-stats" aria-label="Society at a glance" data-reveal>
          <div><strong>2003</strong><span>Established</span></div><i />
          <div><strong>11</strong><span>Local branches</span></div><i />
          <div><strong>Mumbai</strong><span>Community roots</span></div><i />
          <div><strong>Member first</strong><span>Cooperative purpose</span></div>
        </section>
        <section className="festive-schemes-section" data-reveal>
          <div className="festive-schemes-inner">
            <header className="festive-schemes-heading">
              <span className="festive-kicker">Special &amp; festive deposit schemes</span>
              <h2>Festive &amp; High Return Deposit Schemes</h2>
              <p>High-yielding limited-period deposit options specially crafted for maximum returns.</p>
              <Link className="festive-calculator-link" to="/deposits/calculator">Estimate your returns <ArrowUpRight size={15}/></Link>
            </header>
            <div className="festive-scheme-grid">
              <article className="festive-scheme-card festive-scheme-diwali">
                <header className="festive-scheme-card-head">
                  <span className="festive-card-tag">Festive</span>
                  <h3>Diplakshmi Deposit Scheme</h3>
                  <p>Special Dussehra &amp; Diwali Offer</p>
                </header>
                <div className="festive-scheme-card-body">
                  <div className="festive-tenure"><small>Tenure</small><strong>For 222 Days</strong></div>
                  <div className="festive-rate"><small>Interest Rate (p.a.)</small><strong>8.50%</strong></div>
                  <div className="festive-validity"><CalendarDays size={13}/> Offer dates and current terms available at your branch</div>
                  <Link className="festive-cta festive-cta-red" to="/deposits/schemes/dip-lakshmi">View scheme details <ArrowRight size={15}/></Link>
                </div>
              </article>

              <article className="festive-scheme-card festive-scheme-jawan">
                <div className="festive-popular"><Star size={12} fill="currentColor"/> Most popular scheme <Star size={12} fill="currentColor"/></div>
                <header className="festive-scheme-card-head">
                  <h3>Jay Jawan Silver Jubilee Scheme</h3>
                  <p>On the occasion of Silver Jubilee journey</p>
                </header>
                <div className="festive-scheme-card-body">
                  <div className="festive-tenure"><small>Tenure</small><strong>For 555 Days</strong></div>
                  <div className="festive-rate festive-rate-gold"><small>Interest Rate (p.a.)</small><strong>9.50%</strong></div>
                  <div className="festive-validity"><Shield size={13}/> Indicative rate • Confirm current terms at a branch</div>
                  <Link className="festive-cta festive-cta-gold" to="/deposits/schemes/jay-jawan">View scheme details <ArrowRight size={15}/></Link>
                </div>
              </article>

              <article className="festive-scheme-card festive-scheme-monthly">
                <header className="festive-scheme-card-head">
                  <h3>Special Monthly Deposit Scheme</h3>
                  <p>Special privilege for seniors, widows &amp; differently abled</p>
                </header>
                <div className="festive-scheme-card-body">
                  <div className="festive-tenure"><small>Tenure</small><strong>36 Months (3 Years)</strong></div>
                  <div className="festive-rate-pair">
                    <div><small>General Rate</small><strong>9.00%</strong></div>
                    <div><small>Seniors / Widows</small><strong>9.50%</strong></div>
                  </div>
                  <div className="festive-validity"><CalendarDays size={13}/> Ask your branch to confirm eligibility and rates</div>
                  <Link className="festive-cta festive-cta-navy" to="/deposits/schemes/monthly-special">View scheme details <ArrowRight size={15}/></Link>
                </div>
              </article>
            </div>
            <p className="festive-scheme-disclaimer">Illustrative scheme information for this website preview. Rates, dates, eligibility and terms are subject to confirmation by the society.</p>
          </div>
        </section>
        <section className="rates-section" data-reveal>
          <div className="rates-layout">
            <div className="rates-copy">
              <span className="eyebrow eyebrow-light">
                <span className="eyebrow-dot" /> Plan your savings
              </span>
              <h2>Interest that helps your savings grow.</h2>
              <p>
                Compare indicative term deposit rates. Contact a branch to
                confirm current rates, eligibility and scheme conditions.
              </p>
              <Link className="button button-gold" to="/deposits/term-deposits">
                Explore deposit options <ArrowRight size={16} />
              </Link>
              <small className="rates-disclaimer">
                Rates shown are sample placeholders for this frontend preview.
              </small>
            </div>
            <div className="rate-card">
              <div className="rate-card-heading">
                <div>
                  <span>TERM DEPOSITS</span>
                  <h3>Interest rate highlights</h3>
                </div>
                <span className="rate-icon">
                  <PiggyBank size={22} />
                </span>
              </div>
              <div className="rates-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Term</th>
                      <th>General</th>
                      <th>Senior citizens</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rates.map((r) => (
                      <tr key={r.tenure}>
                        <td>{r.tenure}</td>
                        <td>{r.general}</td>
                        <td>{r.senior}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="rate-card-foot">
                <span>
                  <span className="status-dot" /> Indicative rates
                </span>
                <Link to="/deposits/term-deposits">
                  Rate details <ChevronRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="section services-section" data-reveal>
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" /> How we can help
              </span>
              <h2>Financial services, made local.</h2>
              <p>Practical services with a personal touch at every step.</p>
            </div>
            <Link className="text-link" to="/customer-service/faqs">
              All services <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="service-grid">
            {services.map((s) => {
              const Icon = icons[s.icon];
              return (
                <Link
                  className="service-card"
                  key={s.title}
                  to={
                    s.title.includes("Loan")
                      ? "/loans/products"
                      : s.title.includes("Deposit")
                        ? "/deposits/accounts"
                        : "/customer-service/faqs"
                  }
                >
                  <span className="service-icon">
                    <Icon size={22} />
                  </span>
                  <span className="service-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.detail}</p>
                </Link>
              );
            })}
          </div>
        </section>
        <section className="announcements-section" data-reveal>
          <div className="section announcements-layout">
            <div className="announcement-intro">
              <span className="eyebrow">
                <span className="eyebrow-dot" /> Stay informed
              </span>
              <h2>News &amp; announcements</h2>
              <p>Updates and helpful information from your society.</p>
              <Link className="text-link" to="/news-downloads-careers/updates">
                See all updates <ArrowRight size={16} />
              </Link>
            </div>
            <div className="announcement-list">
              {announcements.map((a, i) => (
                <Link
                  className="announcement-card"
                  to="/news-downloads-careers/updates"
                  key={a.title}
                >
                  <span className={`announcement-index index-${i + 1}`}>
                    0{i + 1}
                  </span>
                  <span className="announcement-content">
                    <small>
                      <CalendarDays size={13} /> {a.date} <i /> {a.label}
                    </small>
                    <strong>{a.title}</strong>
                  </span>
                  <ArrowUpRight className="announcement-arrow" size={18} />
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="locator-section" data-reveal>
          <div className="locator-inner">
            <div className="locator-symbol">
              <MapPin size={27} />
            </div>
            <div className="locator-copy">
              <span className="eyebrow eyebrow-light">
                Closer to your community
              </span>
              <h2>Find your nearest branch.</h2>
              <p>Our team is ready to welcome you at one of our 11 branches.</p>
            </div>
            <Link className="button button-white" to="/branches/directory">
              Explore branches <ArrowRight size={17} />
            </Link>
            <span className="locator-decoration">BP</span>
          </div>
        </section>
      </main>
    </TranslateTree>
  );
}
