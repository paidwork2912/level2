import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  MapPin,
  MapPinned,
  Phone,
  Search,
} from "lucide-react";
import { branches, branchAreas, branchSlug } from "./data";
import GoogleBranchMap from "./GoogleBranchMap";
import {
  TranslateTree,
  translate,
  useLanguage,
} from "../../i18n/LanguageContext";

function directions(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export default function Branches() {
  const { language } = useLanguage();
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("All areas");
  const [active, setActive] = useState(branches[0]);
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return branches.filter((branch) => {
      const matchesArea = area === "All areas" || branch.area === area;
      const matchesQuery =
        !query ||
        [
          branch.name,
          branch.nameMr,
          branch.address,
          branch.addressMr,
          branch.area,
          branch.areaMr,
          ...branch.phone,
          ...branch.phoneMr,
        ].some((value) => value.toLowerCase().includes(query));
      return matchesArea && matchesQuery;
    });
  }, [search, area]);

  useEffect(() => {
    if (
      filtered.length > 0 &&
      !filtered.some((branch) => branch.slug === active?.slug)
    ) {
      setActive(filtered[0]);
    }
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
                Find your nearest branch and contact the team directly for
                account, deposit and loan enquiries.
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
              <Building2 size={15} /> {branches.length} branch locations
            </span>
            <span>
              <MapPinned size={15} /> Mumbai, Thane, Sangli &amp; Kolhapur
            </span>
            <span>
              <Phone size={15} /> Call branches directly
            </span>
          </div>
        </section>

        <section className="all-branches-section" id="all-branches">
          <div className="branch-section-title branch-title-row">
            <div>
              <span className="loan-kicker">
                <span className="eyebrow-dot" /> Our branch network
              </span>
              <h2>Find your nearest branch.</h2>
              <p>
                Search by branch, address or phone number, or filter by area.
              </p>
            </div>
            <span className="branch-total">
              <strong>{String(branches.length).padStart(2, "0")}</strong>{" "}
              branches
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
                    onChange={(event) => setSearch(event.target.value)}
                    aria-label="Search branches or areas"
                  />
                </label>
                <select
                  value={area}
                  onChange={(event) => setFilterArea(event.target.value)}
                  aria-label="Filter branches by area"
                >
                  {branchAreas.map((value) => (
                    <option key={value} value={value}>
                      {value === "All areas"
                        ? translate(value, language)
                        : language === "mr"
                          ? branches.find((branch) => branch.area === value)
                              ?.areaMr
                          : value}
                    </option>
                  ))}
                </select>
              </div>
              <div className="branch-results-count">
                {language === "mr" ? (
                  <>
                    दाखवत आहोत <strong>{filtered.length}</strong> पैकी{" "}
                    {branches.length} शाखा
                  </>
                ) : (
                  <>
                    Showing <strong>{filtered.length}</strong> of{" "}
                    {branches.length} branches
                  </>
                )}
              </div>
              <div className="branch-card-list">
                {filtered.map((branch) => {
                  const name =
                    language === "mr" ? branch.nameMr : branch.name;
                  const address =
                    language === "mr" ? branch.addressMr : branch.address;
                  const phoneNumbers =
                    language === "mr" ? branch.phoneMr : branch.phone;
                  const branchArea =
                    language === "mr" ? branch.areaMr : branch.area;
                  return (
                    <article
                      className={`branch-card ${active?.slug === branch.slug ? "active" : ""}`}
                      key={branch.slug}
                    >
                      <div className="branch-card-top">
                        <span className="branch-card-icon">
                          <MapPin size={18} />
                        </span>
                        <span className="branch-area-tag">{branchArea}</span>
                      </div>
                      <div className="branch-card-title">
                        <h3>
                          <Link to={`/branches/${branchSlug(branch)}`}>
                            {name}
                          </Link>
                        </h3>
                      </div>
                      <p className="branch-card-address">{address}</p>
                      <div className="branch-card-meta">
                        {phoneNumbers.map((phone, index) => (
                          <span key={phone}>
                            <Phone size={13} />
                            <a
                              href={`tel:${branch.phone[index]}`}
                              onClick={(event) => event.stopPropagation()}
                            >
                              {phone}
                            </a>
                          </span>
                        ))}
                      </div>
                      <div className="branch-card-bottom">
                        <button
                          type="button"
                          className="branch-select-link"
                          aria-pressed={active?.slug === branch.slug}
                          onClick={() => setActive(branch)}
                        >
                          View on map
                        </button>
                        <a
                          className="branch-direction-link"
                          href={directions(branch.map)}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                        >
                          Get directions <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </article>
                  );
                })}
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
              <GoogleBranchMap
                branches={branches}
                active={active}
                onSelect={setActive}
              />
              <div className="map-selected">
                <span className="map-selected-icon">
                  <MapPin size={17} />
                </span>
                <span>
                  <small>SELECTED BRANCH</small>
                  <strong>
                    {language === "mr"
                      ? active?.nameMr
                      : active?.name ?? "Choose a branch"}
                  </strong>
                  <em>
                    {language === "mr"
                      ? active?.addressMr
                      : active?.address ??
                        "Select a pin or branch card to view its location."}
                  </em>
                </span>
              </div>
              <p className="map-disclaimer">
                Map pins show approximate area locations. Use the listed
                address or call the branch to confirm directions.
              </p>
            </aside>
          </div>
        </section>
      </main>
    </TranslateTree>
  );
}
