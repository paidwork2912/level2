import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Clock3,
  ExternalLink,
  Mail,
  MapPin,
  MapPinned,
  Navigation,
  Phone,
  Search,
  X,
} from "lucide-react";
import { branches, branchAreas, headOffice, branchSlug } from "./data";
import GoogleBranchMap from "./GoogleBranchMap";
import { TranslateTree } from "../../i18n/LanguageContext";
import { translate, useLanguage } from "../../i18n/LanguageContext";

function directions(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export default function Branches() {
  const { language } = useLanguage();
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("All areas");
  const [active, setActive] = useState(branches[0]);
  const filtered = useMemo(
    () =>
      branches.filter((branch) => {
        const matchesArea = area === "All areas" || branch.area === area;
        const query = search.trim().toLowerCase();
        const matchesQuery =
          !query ||
          [branch.name, branch.code, branch.address, branch.area].some(
            (value) =>
              value.toLowerCase().includes(query) ||
              translate(value, "mr").toLowerCase().includes(query),
          );
        return matchesArea && matchesQuery;
      }),
    [search, area, language],
  );
  useEffect(() => {
    if (
      filtered.length > 0 &&
      !filtered.some((branch) => branch.code === active?.code)
    )
      setActive(filtered[0]);
  }, [filtered, active]);
  const setFilterArea = (value) => {
    setArea(value);
    const first = branches.find(
      (branch) => value === "All areas" || branch.area === value,
    );
    if (first) setActive(first);
  };
  return (
    <TranslateTree>
      <main className="branches-page">
        <section className="branches-hero">
          <div className="branches-hero-pattern" />
          <div className="branches-hero-inner">
            <div>
              <span className="eyebrow eyebrow-light">
                <MapPinned size={15} /> Here in your community
              </span>
              <h1>
                Local service.
                <br />
                <em>Close to home.</em>
              </h1>
              <p>
                Find the branch that works for you. Our team is ready to help
                with your account, deposits and loan enquiries.
              </p>
              <a className="button button-gold" href="#all-branches">
                Find a branch <ArrowRight size={16} />
              </a>
            </div>
            <div className="branches-hero-mark">
              <div className="branches-radar radar-one" />
              <div className="branches-radar radar-two" />
              <span>
                <MapPin size={48} />
              </span>
              <small>Serving our community</small>
            </div>
          </div>
          <div className="branches-hero-foot">
            <span>
              <Building2 size={15} /> Administrative Head Office
            </span>
            <span>
              <MapPinned size={15} /> {branches.length} branch locations
            </span>
            <span>
              <Phone size={15} /> Local phone support
            </span>
          </div>
        </section>
        <section className="head-office-section">
          <div className="branch-section-title">
            <span className="loan-kicker">
              <span className="eyebrow-dot" /> Visit us
            </span>
            <h2>Administrative Head Office</h2>
            <p>
              Our central team can direct you to the right service and branch
              contact.
            </p>
          </div>
          <article className="head-office-card">
            <div className="head-office-visual">
              <span className="head-office-visual-icon">
                <Building2 size={36} />
              </span>
              <span className="head-office-pill">HEAD OFFICE</span>
              <span className="head-office-watermark">BP</span>
            </div>
            <div className="head-office-content">
              <div className="head-office-heading">
                <div>
                  <span className="branch-code">{headOffice.code}</span>
                  <h3>{headOffice.name}</h3>
                </div>
                <a
                  className="directions-button"
                  href={directions(`${headOffice.address}, Mumbai`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions <ExternalLink size={14} />
                </a>
              </div>
              <p className="branch-address">
                <MapPin size={16} />
                {headOffice.address}
              </p>
              <div className="head-office-details">
                <span>
                  <Phone size={15} />
                  <span>
                    {headOffice.phone.map((phone) => (
                      <a href={`tel:${phone.replaceAll(" ", "")}`} key={phone}>
                        {phone}
                      </a>
                    ))}
                  </span>
                </span>
                <span>
                  <Mail size={15} />
                  <a href={`mailto:${headOffice.email}`}>{headOffice.email}</a>
                </span>
                <span>
                  <Clock3 size={15} />
                  <span>{headOffice.hours}</span>
                </span>
              </div>
              <small className="branch-mock-note">
                Address, email and operating hours are mock placeholders.
                Confirm before visiting.
              </small>
            </div>
          </article>
        </section>
        <section className="all-branches-section" id="all-branches">
          <div className="branch-section-title branch-title-row">
            <div>
              <span className="loan-kicker">
                <span className="eyebrow-dot" /> Our branch network
              </span>
              <span className="branch-demo-label">DEMO DIRECTORY · SAMPLE LOCATIONS AND CONTACTS</span>
              <h2>Find your nearest branch.</h2>
              <p>
                Search by name or area, then open directions for a location.
              </p>
            </div>
            <span className="branch-total">
                <strong>{String(branches.length).padStart(2, "0")}</strong> branches
            </span>
          </div>
          <div className="branch-directory-layout">
            <div className="branch-list-panel">
              <div className="branch-filters">
                <label className="branch-search">
                  <Search size={16} />
                  <input
                    type="search"
                    placeholder="Search branches or areas"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="Search branches or areas"
                  />
                </label>
                <select
                  value={area}
                  onChange={(e) => setFilterArea(e.target.value)}
                  aria-label="Filter branches by area"
                >
                  {branchAreas.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>
              <div className="branch-results-count">
                Showing <strong>{filtered.length}</strong> of {branches.length}{" "}
                branches
              </div>
              <div className="branch-card-list">
                {filtered.map((branch) => (
                  <article
                    className={`branch-card ${active?.code === branch.code ? "active" : ""}`}
                    key={branch.code}
                  >
                    <div className="branch-card-top">
                      <span className="branch-card-icon">
                        <MapPin size={18} />
                      </span>
                      <span className="branch-area-tag">{branch.area}</span>
                    </div>
                    <div className="branch-card-title">
                      <h3><Link to={`/branches/${branchSlug(branch)}`}>{branch.name}</Link></h3>
                      <span>{branch.code}</span>
                    </div>
                    <p className="branch-card-address">{branch.address}</p>
                    <div className="branch-card-meta">
                      <span>
                        <Phone size={13} />
                        <a
                          href={`tel:${branch.phone.replaceAll(" ", "")}`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {branch.phone}
                        </a>
                      </span>
                      <span>
                        <Clock3 size={13} />
                        {branch.hours}
                      </span>
                      <span>
                        <Building2 size={13} />
                        IFSC: {branch.ifsc}
                      </span>
                    </div>
                    <div className="branch-card-bottom">
                      <a
                        href={`mailto:${branch.email}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {branch.email}
                      </a>
                      <button
                        type="button"
                        className="branch-select-link"
                        aria-pressed={active?.code === branch.code}
                        onClick={() => setActive(branch)}
                      >
                        View on map
                      </button>
                      <a
                        className="branch-direction-link"
                        href={directions(`${branch.map}, Maharashtra`)}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Get directions <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
              {filtered.length === 0 && (
                <div className="branch-empty">
                  <Search size={22} />
                  <strong>No branches match that search.</strong>
                  <span>Try another branch name or area.</span>
                </div>
              )}
            </div>
            <aside className="branch-map-panel">
              <div className="branch-map-head">
                <div>
                  <span className="loan-kicker">
                    <MapPin size={13} /> LOCATOR
                  </span>
                  <h3>Branch map</h3>
                </div>
                <span className="map-mock-label">GOOGLE MAPS</span>
              </div>
              <GoogleBranchMap branches={branches} active={active} onSelect={setActive} />
              <div className="map-selected">
                <span className="map-selected-icon">
                  <MapPin size={17} />
                </span>
                <span>
                  <small>SELECTED BRANCH</small>
                  <strong>{active?.name ?? "Choose a branch"}</strong>
                  <em>
                    {active?.address ??
                      "Select a pin or branch card to view its location."}
                  </em>
                </span>
              </div>
              <p className="map-disclaimer">Pins indicate approximate area locations because the branch directory currently contains demo addresses. Replace with verified branch coordinates before relying on them for a visit.</p>
            </aside>
          </div>
        </section>
      </main>
    </TranslateTree>
  );
}
