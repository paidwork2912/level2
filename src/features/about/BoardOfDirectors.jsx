import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ShieldCheck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { directors } from "./data";
import { TranslateTree } from "../../i18n/LanguageContext";

const filters = ["All profiles", "Office bearers", "Directors"];
const initialsFor = (role) => role === "Chairperson" ? "C" : role === "Vice Chairperson" ? "V" : "D";

export default function BoardOfDirectors() {
  const [filter, setFilter] = useState(filters[0]);
  const visible = useMemo(() => directors.filter((person) => {
    if (filter === "Office bearers") return person.role !== "Director";
    if (filter === "Directors") return person.role === "Director";
    return true;
  }), [filter]);

  return (
    <TranslateTree><main className="board-page">
      <section className="board-hero">
        <div className="board-hero-inner">
          <Link to="/about/story" className="board-back"><ArrowLeft size={14} /> Our story</Link>
          <div className="board-hero-grid">
            <div className="board-hero-copy"><span className="board-eyebrow"><i /> GOVERNANCE · ACCOUNTABILITY</span><h1>Leadership built<br /><em>on shared trust.</em></h1><p>The Board of Directors provides governance and direction for the society, with a responsibility to keep member interests at the heart of its work.</p><div className="board-hero-stamp"><UsersRound size={17} /><span>BOARD OF DIRECTORS<small>Profiles awaiting verified details</small></span></div></div>
            <figure className="board-hero-photo"><img src="/board-meeting.jpg" alt="Illustrative photo of colleagues in a strategy meeting" /><span className="board-photo-shade" /><figcaption><span>GOVERNANCE IN PRACTICE</span><a href="https://unsplash.com/photos/diverse-business-team-collaborating-in-a-modern-office-_4tpElFQemQ" target="_blank" rel="noreferrer">Illustrative photo · Vitaly Gariev / Unsplash</a></figcaption></figure>
          </div>
        </div>
      </section>

      <section className="board-directory">
        <div className="board-directory-head"><div><span className="board-eyebrow"><i /> THE PEOPLE RESPONSIBLE</span><h2>Meet the board.</h2><p>Current approved names and biographies have not been supplied. These profile slots are clearly marked for verified society information.</p></div><span className="board-count"><strong>{directors.length.toString().padStart(2, "0")}</strong><small>PROFILE SLOTS</small></span></div>
        <div className="board-filter-row"><div className="board-filters" role="group" aria-label="Filter board profiles">{filters.map((item) => <button type="button" key={item} className={filter === item ? "active" : ""} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><span><ShieldCheck size={14} /> Governance profiles</span></div>
        <div className="board-grid">{visible.map((person, index) => <article className={`board-card${person.role !== "Director" ? " board-office-bearer" : ""}`} key={person.initials}>
          <div className="board-card-top"><span className="board-card-label">{person.role === "Director" ? "BOARD MEMBER" : "OFFICE BEARER"}</span><span className="board-card-number">{String(directors.indexOf(person) + 1).padStart(2, "0")}</span></div>
          <div className={`board-avatar avatar-${index % 4}`}><span>{initialsFor(person.role)}</span><i /></div>
          <h3>Name to be confirmed</h3><p>{person.role}</p>
          <div className="board-card-foot"><span>Replace with approved profile</span><ArrowRight size={15} /></div>
        </article>)}</div>
        <p className="board-note"><ShieldCheck size={15} /> Names, photographs and biographies should be added only after the society confirms its current Board of Directors.</p>
      </section>
    </main></TranslateTree>
  );
}
