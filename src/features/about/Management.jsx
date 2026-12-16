import { ArrowLeft, Building2, ShieldCheck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { managers } from "./data";
import { TranslateTree } from "../../i18n/LanguageContext";
import "./Management.css";

const initials = (name, index) => name.startsWith("Management Name") ? `0${index + 1}` : name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();

export default function Management() {
  return <TranslateTree><main className="management-page">
    <section className="management-hero"><div className="management-hero-inner">
      <Link to="/about/story" className="management-back"><ArrowLeft size={14}/> Our story</Link>
      <div className="management-hero-copy"><span className="management-eyebrow"><i/> PEOPLE &amp; OPERATIONS</span><h1>Leadership that<br/><em>serves members.</em></h1><p>Meet the management team responsible for supporting the society’s daily operations and member services.</p><div className="management-stamp"><Building2 size={18}/><span>MANAGEMENT TEAM<small>Profile details pending society confirmation</small></span></div></div>
      <div className="management-hero-mark" aria-hidden="true"><span className="management-orbit"/><span className="management-mark-icon"><UsersRound size={43}/></span><small>PEOPLE · SERVICE · TRUST</small></div>
    </div></section>
    <section className="management-directory"><div className="management-directory-head"><div><span className="management-eyebrow"><i/> OPERATIONS &amp; SERVICE</span><h2>Meet the management team.</h2><p>Roles below are sample directory slots. Add approved names and biographies when confirmed by the society.</p></div><span className="management-count"><strong>{String(managers.length).padStart(2,"0")}</strong><small>PROFILE SLOTS</small></span></div>
      <div className="management-grid">{managers.map((person,index)=><article className={`management-card management-tone-${index+1}`} key={person.role}><div className="management-card-top"><span>MANAGEMENT</span><small>{String(index+1).padStart(2,"0")}</small></div><div className="management-avatar">{initials(person.name,index)}</div><span className="management-role">{person.role}</span><h3>Name to be confirmed</h3><p>Approved profile information will be added here.</p><div className="management-card-foot"><ShieldCheck size={14}/> Pending confirmation</div></article>)}</div>
      <p className="management-note"><ShieldCheck size={15}/> Names, photographs and biographies should be published only after the society confirms its current management details.</p>
    </section>
  </main></TranslateTree>;
}
