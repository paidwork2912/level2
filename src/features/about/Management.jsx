import { ArrowLeft, BadgeCheck, Building2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { managers } from "./data";
import {
  TranslateTree,
  useLanguage,
} from "../../i18n/LanguageContext";
import "./Management.css";

export default function Management() {
  const { language } = useLanguage();

  return (
    <TranslateTree>
      <main className="management-page">
        <section className="management-hero">
          <div className="management-hero-inner">
            <Link to="/about/story" className="management-back">
              <ArrowLeft size={14} /> Our story
            </Link>
            <div className="management-hero-copy">
              <span className="management-eyebrow">
                <i /> PEOPLE &amp; OPERATIONS
              </span>
              <h1>
                Leadership that
                <br />
                <em>serves members.</em>
              </h1>
              <p>
                Meet the management team responsible for supporting the
                society’s daily operations and member services.
              </p>
              <div className="management-stamp">
                <Building2 size={18} />
                <span>
                  MANAGEMENT TEAM
                  <small>Current management roster</small>
                </span>
              </div>
            </div>
            <figure className="management-hero-roster">
              <img
                src="/public/photo.png"
                alt="Management team roster with names, roles and photographs"
              />
            </figure>
          </div>
        </section>
        <section className="management-directory">
          <div className="management-directory-head">
            <div>
              <span className="management-eyebrow">
                <i /> OPERATIONS &amp; SERVICE
              </span>
              <h2>Meet the management team.</h2>
              <p>
                Meet the officers and branch managers serving the society.
              </p>
            </div>
            <span className="management-count">
              <strong>{String(managers.length).padStart(2, "0")}</strong>
              <small>TEAM MEMBERS</small>
            </span>
          </div>
          <div className="management-grid">
            {managers.map((person, index) => (
              <article className="board-card board-profile-card management-profile-card" key={person.photo}>
                <img
                  className="board-avatar board-member-photo"
                  src={`/management/${person.photo}.png`}
                  alt={language === "mr" ? person.nameMr : person.name}
                  loading="lazy"
                />
                <div className="board-profile-shade" />
                <div className="board-profile-content">
                  <span className="board-profile-category">MANAGEMENT</span>
                  <h3>
                    {language === "mr" ? person.nameMr : person.name}
                    <BadgeCheck size={17} aria-label="Management profile" />
                  </h3>
                  <p className="board-profile-role">
                    {language === "mr" ? person.roleMr : person.role}
                  </p>
                  <p className="board-profile-description">
                    Supporting members through dependable service and daily operations.
                  </p>
                  <div className="board-profile-foot">
                    <ShieldCheck size={14} /> Management team
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="management-note">
            <ShieldCheck size={15} /> Names, positions and photographs are based
            on the management roster image provided.
          </p>
        </section>
      </main>
    </TranslateTree>
  );
}
