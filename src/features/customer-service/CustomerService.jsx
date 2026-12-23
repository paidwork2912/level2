import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Headset,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
  ShieldCheck,
  MessageSquareText,
  ShieldAlert,
} from "lucide-react";
import {
  serviceFaqs,
  enquiryTopics,
  escalationLevels,
} from "./data";
import { branches } from "../branches/data";
import { TranslateTree, translate } from "../../i18n/LanguageContext";
import "./CustomerService.css";

const faqCategories = [
  "All topics",
  "Accounts",
  "Deposits",
  "Loans",
  "Digital / General",
];
export default function CustomerService({ section = "overview" }) {
  const [category, setCategory] = useState("All topics");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const visibleFaqs = useMemo(
    () =>
      serviceFaqs.filter((item) => {
        const matchCategory =
          category === "All topics" || item.category === category;
        const query = search.trim().toLowerCase();
        const localized =
          `${translate(item.question, "mr")} ${translate(item.answer, "mr")} ${translate(item.category, "mr")}`.toLowerCase();
        return (
          matchCategory &&
          (!query ||
            `${item.question} ${item.answer} ${item.category}`
              .toLowerCase()
              .includes(query) ||
            localized.includes(query))
        );
      }),
    [category, search],
  );
  function submitEnquiry(event) {
    event.preventDefault();
    setSubmitted(true);
    setFormKey((key) => key + 1);
    event.currentTarget.reset();
  }
  return (
    <TranslateTree>
      <main className="customer-page">
        {section !== "overview" && <section className="customer-topic-hero"><span className="eyebrow eyebrow-light"><Headset size={15}/> Member support</span><h1>{section === "faqs" ? "Frequently asked questions" : section === "enquiry" ? "Send us an enquiry" : "Grievance escalation"}</h1><p>{section === "faqs" ? "Find clear answers to common questions about accounts, deposits, loans and member services." : section === "enquiry" ? "Share your question with the society. Required details help the team direct your enquiry." : "Follow the available steps to raise and escalate a service concern."}</p></section>}
        {section === "overview" && <>
        <section className="customer-hero">
          <div className="customer-hero-pattern" />
          <div className="customer-hero-inner">
            <div>
              <span className="eyebrow eyebrow-light">
                <Headset size={15} /> We’re here to help
              </span>
              <h1>
                Good service starts
                <br />
                with <em>a conversation.</em>
              </h1>
              <p>
                Find helpful answers, send a general enquiry or learn how to
                raise a service concern.
              </p>
              <a href="#general-enquiry" className="button button-gold">
                Send an enquiry <ArrowRight size={15} />
              </a>
            </div>
            <div className="customer-hero-art">
              <span className="customer-orbit orbit-one" />
              <span className="customer-orbit orbit-two" />
              <span className="customer-hero-icon">
                <Headset size={46} />
              </span>
              <span className="customer-hero-chip">
                <ShieldCheck size={14} /> Member support
              </span>
            </div>
          </div>
        </section>
        <section className="customer-overview-links" aria-label="Customer service options">
          <Link to="/customer-service/faqs"><span><HelpCircle size={20}/></span><div><h2>Frequently asked questions</h2><p>Search answers about accounts, deposits, loans and member services.</p></div><ArrowRight size={18}/></Link>
          <Link to="/customer-service/enquiry"><span><MessageSquareText size={20}/></span><div><h2>General enquiry</h2><p>Send a question and select the relevant topic or branch.</p></div><ArrowRight size={18}/></Link>
          <Link to="/customer-service/grievance"><span><ShieldAlert size={20}/></span><div><h2>Grievance escalation</h2><p>Review the available steps for raising a service concern.</p></div><ArrowRight size={18}/></Link>
        </section>
        </>}

        {(section === "all" || section === "faqs") && <>
        <section className="customer-faq-section">
          <div className="customer-section-heading">
            <div>
              <span className="loan-kicker">
                <span className="eyebrow-dot" /> Helpful answers
              </span>
              <h2>Frequently asked questions</h2>
              <p>
                Search common questions or choose a topic to narrow the list.
              </p>
            </div>
            <span className="faq-result-count">
              {visibleFaqs.length} answers
            </span>
          </div>
          <div className="customer-faq-tools">
            <label className="customer-faq-search">
              <Search size={16} />
              <input
                type="search"
                placeholder="Search a question"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search frequently asked questions"
              />
            </label>
            <div
              className="customer-faq-categories"
              role="tablist"
              aria-label="FAQ categories"
            >
              {faqCategories.map((item) => (
                <button
                  key={item}
                  role="tab"
                  aria-selected={category === item}
                  className={category === item ? "active" : ""}
                  onClick={() => {
                    setCategory(item);
                    setOpen(null);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="customer-faq-list">
            {visibleFaqs.map((item, index) => (
              <article
                className={`customer-faq ${open === item.question ? "is-open" : ""}`}
                key={item.question}
              >
                <button
                  aria-expanded={open === item.question}
                  onClick={() =>
                    setOpen(open === item.question ? null : item.question)
                  }
                >
                  <span className="customer-faq-category">{item.category}</span>
                  <strong>{item.question}</strong>
                  <ChevronDown size={18} />
                </button>
                {open === item.question && <p>{item.answer}</p>}
              </article>
            ))}
            {visibleFaqs.length === 0 && (
              <div className="customer-no-faq">
                No matching questions. Try a different search or topic.
              </div>
            )}
          </div>
        </section>
        </>}

        {(section === "all" || section === "enquiry") && <>
        <section className="customer-enquiry-section" id="general-enquiry">
          <div className="customer-enquiry-layout">
            <div className="customer-enquiry-intro">
              <span className="loan-kicker">
                <span className="eyebrow-dot" /> General enquiry
              </span>
              <h2>How can we help you?</h2>
              <p>
                Share a general question and we’ll show an on-screen
                confirmation. This preview does not send or store your message.
              </p>
              <div className="customer-contact-card">
                <span>
                  <Phone size={16} />
                </span>
                <div>
                  <small>CALL ADMIN OFFICE</small>
                  <a href="tel:9271204673">9271204673</a>
                  <a href="tel:9271204675">9271204675</a>
                </div>
              </div>
              <Link className="text-link" to="/branches/directory">
                Find branch contact details <ArrowRight size={15} />
              </Link>
            </div>
            <div className="customer-form-card">
              <div className="customer-form-heading">
                <span className="customer-form-icon">
                  <Send size={17} />
                </span>
                <div>
                  <h3>Send us an enquiry</h3>
                  <p>Fields marked * are required.</p>
                </div>
              </div>
              {submitted && (
                <div
                  className="enquiry-confirmation"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 size={19} />
                  <span>
                    <strong>Enquiry received for this preview.</strong>
                    <small>
                      No message was sent. Please contact the society directly
                      for assistance.
                    </small>
                  </span>
                </div>
              )}
              <form
                key={formKey}
                onSubmit={submitEnquiry}
                className="customer-form"
              >
                <div className="customer-form-grid">
                  <label>
                    Full name *
                    <input
                      name="name"
                      autoComplete="name"
                      required
                      minLength="2"
                      placeholder="Your name"
                    />
                  </label>
                  <label>
                    Email address *
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder="you@example.com"
                    />
                  </label>
                  <label>
                    Phone number *
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      required
                      pattern="[0-9+() -]{7,20}"
                      title="Enter a phone number using 7 to 20 digits, spaces, or + ( ) -"
                      placeholder="Your contact number"
                    />
                  </label>
                  <label>
                    Branch / Topic *
                    <select name="topic" required defaultValue="">
                      <option value="" disabled>
                        Select a branch or topic
                      </option>
                      <optgroup label="Topics">
                        {enquiryTopics.map((topic) => (
                          <option key={topic}>{topic}</option>
                        ))}
                      </optgroup>
                      <optgroup label="Branches">
                        {branches.map((branch) => (
                          <option key={branch.slug}>
                            {branch.nameMr} / {branch.name}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </label>
                  <label className="form-message">
                    Message *
                    <textarea
                      name="message"
                      required
                      minLength="10"
                      maxLength="1000"
                      rows="4"
                      placeholder="How can we assist you?"
                    />
                  </label>
                </div>
                <div className="customer-form-foot">
                  <span>
                    <ShieldCheck size={14} /> Please don’t include account
                    passwords or PINs.
                  </span>
                  <button className="button button-brand" type="submit">
                    Submit enquiry <ArrowRight size={15} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
        </>}

        {(section === "all" || section === "grievance") && <>
        <section className="escalation-section">
          <div className="customer-section-heading">
            <div>
              <span className="loan-kicker">
                <span className="eyebrow-dot" /> Service support
              </span>
              <h2>Grievance escalation path</h2>
              <p>
                If your concern needs further attention, follow these contact
                levels.
              </p>
            </div>
            <span className="escalation-icon">
              <Clock3 size={19} />
            </span>
          </div>
          <div className="escalation-grid">
            {escalationLevels.map((item) => (
              <article className="escalation-card" key={item.level}>
                <div className="escalation-card-head">
                  <span>{item.level}</span>
                  <small>
                    {item.level === "01"
                      ? "FIRST CONTACT"
                      : item.level === "02"
                        ? "NEXT LEVEL"
                        : "FURTHER SUPPORT"}
                  </small>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="escalation-contact">
                  <span>
                    <MapPin size={14} />
                    {item.contact}
                  </span>
                  <span>
                    <Phone size={14} />
                    {item.phone}
                  </span>
                  <span>
                    <Mail size={14} />
                    {item.email}
                  </span>
                </div>
                <div className="response-time">
                  <Clock3 size={14} />
                  {item.response}
                </div>
              </article>
            ))}
          </div>
          <p className="escalation-disclaimer">
            Contact details and response targets above are illustrative
            placeholders, not an approved service commitment. Verify the current
            grievance policy and official contact information before
            publication.
          </p>
        </section>
        </>}
      </main>
    </TranslateTree>
  );
}
