import { useMemo, useState } from "react";
import { ArrowLeft, BadgeCheck, ShieldCheck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { directors } from "./data";
import { TranslateTree, useLanguage } from "../../i18n/LanguageContext";

const filters = ["All profiles", "Office bearers", "Directors"];

export default function BoardOfDirectors() {
  const [filter, setFilter] = useState(filters[0]);
  const { language } = useLanguage();
  const visible = useMemo(
    () =>
      directors.filter((person) => {
        if (filter === "Office bearers") return person.category === "office";
        if (filter === "Directors") return person.category === "director";
        return true;
      }),
    [filter],
  );

  return (
    <TranslateTree>
      <main className="board-page">
        <section className="board-hero">
          <div className="board-hero-inner">
            <Link to="/about/story" className="board-back">
              <ArrowLeft size={14} /> Our story
            </Link>
            <div className="board-hero-grid">
              <div className="board-hero-copy">
                <span className="board-eyebrow">
                  <i /> GOVERNANCE · ACCOUNTABILITY
                </span>
                <h1>
                  Leadership built
                  <br />
                  <em>on shared trust.</em>
                </h1>
                <p>
                  The Board of Directors provides governance and direction for
                  the society, with a responsibility to keep member interests
                  at the heart of its work.
                </p>
                <div className="board-hero-stamp">
                  <UsersRound size={17} />
                  <span>
                    BOARD OF DIRECTORS
                    <small>Current board roster</small>
                  </span>
                </div>
              </div>
              <figure className="board-hero-photo">
                <img
                  src="/public/photo.png"
                  alt="Board roster with the directors' names and photographs"
                />
                <span className="board-photo-shade" />
                <figcaption>
                  <span>BOARD OF DIRECTORS</span>
                  <small>Society roster</small>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="board-directory">
          <div className="board-directory-head">
            <div>
              <span className="board-eyebrow">
                <i /> THE PEOPLE RESPONSIBLE
              </span>
              <h2>Meet the board.</h2>
              <p>
                Meet the office bearers and directors serving the society.
              </p>
            </div>
            <span className="board-count">
              <strong>{String(directors.length).padStart(2, "0")}</strong>
              <small>BOARD MEMBERS</small>
            </span>
          </div>
          <div className="board-filter-row">
            <div
              className="board-filters"
              role="group"
              aria-label="Filter board profiles"
            >
              {filters.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={filter === item ? "active" : ""}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <span>
              <ShieldCheck size={14} /> Governance profiles
            </span>
          </div>
          <div className="board-grid">
            {visible.map((person) => (
              <article
                className={`board-card board-profile-card${person.category === "office" ? " board-office-bearer" : ""}`}
                key={person.photo}
              >
                <img
                  className="board-avatar board-member-photo"
                  src={`/directors/${person.photo}.png`}
                  alt={language === "mr" ? person.nameMr : person.name}
                  loading="lazy"
                />
                <div className="board-profile-shade" />
                <div className="board-profile-content">
                  <span className="board-profile-category">
                    {person.category === "office" ? "OFFICE BEARER" : "BOARD MEMBER"}
                  </span>
                  <h3>
                    {language === "mr" ? person.nameMr : person.name}
                    <BadgeCheck size={17} aria-label="Verified board profile" />
                  </h3>
                  <p className="board-profile-role">
                    {language === "mr" ? person.roleMr : person.role}
                  </p>
                  <p className="board-profile-description">
                    Serving members through responsible cooperative governance.
                  </p>
                  <div className="board-profile-foot">
                    <ShieldCheck size={14} /> Board of Directors
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="board-note">
            <ShieldCheck size={15} /> Profiles and photographs are based on the
            board roster image provided.
          </p>
        </section>
      </main>
    </TranslateTree>
  );
}
