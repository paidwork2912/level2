import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  Newspaper,
  Search,
  X,
} from "lucide-react";
import {
  newsItems,
  holidayCalendar,
  downloads,
  vacancies,
  recruitmentUpdates,
} from "./data";
import { TranslateTree, translate, useLanguage } from "../../i18n/LanguageContext";
import "./NewsSubpage.css";

const mainTabs = ["News & Updates", "Downloads", "Careers"];
const newsFilters = [
  "All updates",
  "Notices",
  "Scheme Updates",
  "Holidays",
  "Events",
];
const downloadFilters = ["All documents", "Circulars", "Forms", "Policies"];

function downloadSample(item, language = "en") {
  const content = `${translate(item.title, language)}\n\n${translate(item.description, language)}\n\n${translate("This is a mock document generated for the frontend preview. Please contact the society for an official copy.", language)}`;
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${item.id}-mock.txt`;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function DetailModal({ item, kind, onClose }) {
  const { language } = useLanguage();
  if (!item) return null;
  return (
    <TranslateTree>
      <div
        className="news-modal-backdrop"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <section
          className="news-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
        >
          <button
            className="news-modal-close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={19} />
          </button>
          <span className="news-modal-icon">
            {kind === "career" ? (
              <BriefcaseBusiness size={21} />
            ) : (
              <FileText size={21} />
            )}
          </span>
          <span className="loan-kicker">
            {kind === "career" ? "CAREER OPPORTUNITY" : "DOCUMENT PREVIEW"}
          </span>
          <h2 id="news-modal-title">
            {kind === "career" ? item.role : item.title}
          </h2>
          {kind === "career" ? (
            <>
              <div className="career-modal-facts">
                <span>
                  <small>Location</small>
                  <strong>{item.location}</strong>
                </span>
                <span>
                  <small>Qualification</small>
                  <strong>{item.qualification}</strong>
                </span>
                <span>
                  <small>Experience</small>
                  <strong>{item.experience}</strong>
                </span>
                <span>
                  <small>Employment</small>
                  <strong>{item.type}</strong>
                </span>
              </div>
              <p>{item.description}</p>
              <div className="news-modal-note">
                This is a sample vacancy for preview. Verify current openings
                and application instructions with the society.
              </div>
              <Link
                className="button button-brand"
                to="/branches/directory"
                onClick={onClose}
              >
                Contact a branch <ArrowRight size={15} />
              </Link>
            </>
          ) : (
            <>
              <div className="document-preview-meta">
                <span>{item.category}</span>
                <span>{item.date}</span>
                <span>{item.size}</span>
              </div>
              <div className="document-preview-page">
                <div className="document-preview-logo">BP</div>
                <span>BAJIRAO PATIL NAGARI SAHAKARI PAT-SANSTHA</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p className="preview-watermark">
                  MOCK PREVIEW · NOT AN OFFICIAL DOCUMENT
                </p>
              </div>
              <button
                className="button button-brand"
                onClick={() => downloadSample(item, language)}
              >
                Download mock file <Download size={15} />
              </button>
            </>
          )}
        </section>
      </div>
    </TranslateTree>
  );
}

function NewsFeed() {
  const { language } = useLanguage();
  const [filter, setFilter] = useState("All updates");
  const filtered =
    filter === "All updates"
      ? newsItems
      : newsItems.filter((item) => item.category === filter);
  return (
    <TranslateTree>
      <>
        <div
          className="news-subfilters"
          role="tablist"
          aria-label="Filter news updates"
        >
          {newsFilters.map((item) => (
            <button
              className={filter === item ? "active" : ""}
              aria-selected={filter === item}
              role="tab"
              key={item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        {filter === "Holidays" ? (
          <div className="holiday-calendar">
            <div className="holiday-heading">
              <span className="news-mini-icon">
                <CalendarDays size={19} />
              </span>
              <div>
                <span>HOLIDAY CALENDAR</span>
                <h3>Branch holiday schedule</h3>
              </div>
            </div>
            <div className="news-data-table">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Holiday</th>
                    <th>Branch status</th>
                  </tr>
                </thead>
                <tbody>
                  {holidayCalendar.map((item) => (
                    <tr key={item.day}>
                      <td>{item.date}</td>
                      <td>
                        <strong>{item.day}</strong>
                      </td>
                      <td>
                        <span className="holiday-status">{item.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="news-data-note">
              Holiday dates are illustrative. Check the latest notice from your
              local branch.
            </p>
          </div>
        ) : (
          <div className="news-feed">
            {filtered.map((item, i) => (
              <article className="news-feed-card" key={item.id}>
                <span className={`news-feed-number news-number-${i + 1}`}>
                  0{i + 1}
                </span>
                <div className="news-feed-content">
                  <div className="news-feed-meta">
                    <span>{item.category}</span>
                    <i />
                    {item.date}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="news-feed-tag">{item.tag}</span>
                </div>
                <ArrowUpRight className="news-feed-arrow" size={19} />
              </article>
            ))}
            {filtered.length === 0 && (
              <div className="news-empty">No updates in this category yet.</div>
            )}
          </div>
        )}
      </>
    </TranslateTree>
  );
}

function DownloadsPanel() {
  const [filter, setFilter] = useState("All documents");
  const [preview, setPreview] = useState(null);
  const filtered =
    filter === "All documents"
      ? downloads
      : downloads.filter((item) => item.category === filter);
  return (
    <TranslateTree>
      <>
        <div
          className="news-subfilters"
          role="tablist"
          aria-label="Filter documents"
        >
          {downloadFilters.map((item) => (
            <button
              className={filter === item ? "active" : ""}
              aria-selected={filter === item}
              role="tab"
              key={item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="download-list">
          {filtered.map((item) => (
            <article className="download-card" key={item.id}>
              <span className="download-file-icon">
                <FileText size={21} />
              </span>
              <div className="download-file-info">
                <span>
                  {item.category} <i /> {item.date}
                </span>
                <h3>{item.title}</h3>
                <small>{item.size}</small>
              </div>
              <div className="download-file-actions">
                <button onClick={() => setPreview(item)}>
                  <ExternalLink size={14} /> Preview
                </button>
                <button
                  className="download-primary"
                  onClick={() => downloadSample(item, language)}
                >
                  <ArrowDownToLine size={15} /> Download
                </button>
              </div>
            </article>
          ))}
          {filtered.length === 0 && (
            <div className="news-empty">No documents in this category yet.</div>
          )}
        </div>
        <p className="download-disclaimer">
          Mock repository. Download actions create a sample text file; these are
          not official society forms or circulars.
        </p>
        <DetailModal
          item={preview}
          kind="document"
          onClose={() => setPreview(null)}
        />
      </>
    </TranslateTree>
  );
}

function CareersPanel() {
  const [selected, setSelected] = useState(null);
  return (
    <TranslateTree>
      <>
        <div className="careers-heading">
          <div>
            <span className="loan-kicker">
              <span className="eyebrow-dot" /> Join our team
            </span>
            <h2>Open vacancies</h2>
            <p>Explore sample roles. Confirm live openings before applying.</p>
          </div>
          <span className="vacancy-count">
            {vacancies.length} preview roles
          </span>
        </div>
        <div className="vacancy-grid">
          {vacancies.map((item) => (
            <article className="vacancy-card" key={item.id}>
              <div className="vacancy-card-top">
                <span>
                  <BriefcaseBusiness size={20} />
                </span>
                <small>{item.type}</small>
              </div>
              <h3>{item.role}</h3>
              <div className="vacancy-facts">
                <span>
                  <strong>Location</strong>
                  {item.location}
                </span>
                <span>
                  <strong>Qualification</strong>
                  {item.qualification}
                </span>
                <span>
                  <strong>Experience</strong>
                  {item.experience}
                </span>
              </div>
              <button
                className="vacancy-detail-button"
                onClick={() => setSelected(item)}
              >
                Apply / View Details <ArrowRight size={15} />
              </button>
            </article>
          ))}
        </div>
        <div className="recruitment-updates">
          <div className="recruitment-heading">
            <span className="news-mini-icon">
              <Bell size={18} />
            </span>
            <div>
              <span>KEEP INFORMED</span>
              <h3>Recruitment updates</h3>
            </div>
          </div>
          {recruitmentUpdates.map((item) => (
            <article key={item.title}>
              <span>{item.date}</span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
        <DetailModal
          item={selected}
          kind="career"
          onClose={() => setSelected(null)}
        />
      </>
    </TranslateTree>
  );
}

export default function News({ section = "overview" }) {
  const [active, setActive] = useState(section === "updates" ? mainTabs[0] : section === "downloads" ? mainTabs[1] : section === "careers" ? mainTabs[2] : mainTabs[0]);
  const content =
    active === "News & Updates" ? (
      <NewsFeed />
    ) : active === "Downloads" ? (
      <DownloadsPanel />
    ) : (
      <CareersPanel />
    );
  return (
    <TranslateTree>
      <main className="news-page">
        <section className="news-hero">
          <div className="news-hero-pattern" />
          <div className="news-hero-inner">
            <div>
              <span className="eyebrow eyebrow-light">
                <Newspaper size={15} /> Society bulletin
              </span>
              <h1>
                {section === "updates" ? <>News &amp; <em>updates.</em></> : section === "downloads" ? <>Forms &amp; <em>documents.</em></> : section === "careers" ? <>Careers &amp; <em>opportunities.</em></> : <>
                Updates, resources
                <br /> &amp; <em>opportunities.</em>
                </>}
              </h1>
              <p>
                {section === "updates" ? "Society notices, scheme information, holidays and community events." : section === "downloads" ? "Browse available forms, circulars and policy documents." : section === "careers" ? "Explore opportunities and recruitment updates from the society." : "Find the latest society notices, useful documents and career information in one place."}
              </p>
            </div>
            <div className="news-hero-art">
              <span className="news-art-orbit orbit-one" />
              <span className="news-art-orbit orbit-two" />
              <span className="news-art-icon">
                <Newspaper size={49} />
              </span>
              <span className="news-art-chip">
                <FileText size={15} /> Your society bulletin
              </span>
            </div>
          </div>
        </section>
        {section === "overview" ? (
        <section className="news-hub news-overview-hub">
          <div className="news-overview-grid">
            <Link to="/news-downloads-careers/updates"><span><Newspaper size={21}/></span><div><small>{newsItems.length} sample items</small><h2>News &amp; updates</h2><p>Society notices, scheme information, holidays and community events.</p></div><ArrowRight size={17}/></Link>
            <Link to="/news-downloads-careers/downloads"><span><FileText size={21}/></span><div><small>{downloads.length} sample documents</small><h2>Downloads</h2><p>Browse sample circulars, forms and policy documents.</p></div><ArrowRight size={17}/></Link>
            <Link to="/news-downloads-careers/careers"><span><BriefcaseBusiness size={21}/></span><div><small>{vacancies.length} preview roles</small><h2>Careers</h2><p>Explore sample vacancies and recruitment information.</p></div><ArrowRight size={17}/></Link>
          </div>
        </section>
        ) : <section className="news-hub">
          {section === "overview" && <div className="news-main-tabs" role="tablist" aria-label="News and resources">{mainTabs.map((tab, i) => <button key={tab} role="tab" aria-selected={active === tab} className={active === tab ? "active" : ""} onClick={() => setActive(tab)}><span>{i === 0 ? <Newspaper size={17}/> : i === 1 ? <Download size={17}/> : <BriefcaseBusiness size={17}/>}</span>{tab}<ChevronDown className="tab-chevron" size={14}/></button>)}</div>}
          <div className="news-panel">
            {active !== "Careers" && (
              <div className="news-panel-heading">
                <div>
                  <span className="loan-kicker">
                    <span className="eyebrow-dot" />{" "}
                    {active === "Downloads"
                      ? "Document library"
                      : "From the society"}
                  </span>
                  <h2>
                    {active === "Downloads" ? "Downloads" : "News & updates"}
                  </h2>
                  <p>
                    {active === "Downloads"
                      ? "Browse sample circulars, forms and policy documents."
                      : "Notices, scheme information, holidays and community events."}
                  </p>
                </div>
                <span className="news-total">
                  <Search size={14} />{" "}
                  {active === "Downloads" ? downloads.length : newsItems.length}{" "}
                  items
                </span>
              </div>
            )}
            {content}
          </div>
        </section>}
        {section === "overview" && <section className="news-cta">
          <div>
            <span className="eyebrow eyebrow-light">Have a question?</span>
            <h2>Our team is here to help.</h2>
            <p>
              Contact your nearest branch for current notices, official
              documents and recruitment information.
            </p>
          </div>
          <Link className="button button-white" to="/branches/directory">
            Find a branch <ArrowRight size={15} />
          </Link>
          <span className="news-cta-mark">BP</span>
        </section>}
      </main>
    </TranslateTree>
  );
}
