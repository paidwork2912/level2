import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Landmark } from "lucide-react";
import { navigation } from "../../data/navigation";
import {
  historyTimeline,
  values,
  directors,
  managers,
  achievements,
  glanceStats,
} from "../../features/about/data";
import {
  depositAccounts,
  termDeposits,
  depositRates,
  depositCharges,
  depositEligibility,
  depositDocuments,
  depositFaqs,
} from "../../features/deposits/data";
import {
  loanProducts,
  eligibility,
  documents,
  loanRates,
  loanCharges,
  loanFaqs,
} from "../../features/loans/data";
import { headOffice, branches } from "../../features/branches/data";
import { newsItems, downloads, vacancies } from "../../features/updates/data";
import {
  serviceFaqs,
  enquiryTopics,
  escalationLevels,
} from "../../features/customer-service/data";
import {
  annualReports,
  disclosures,
  legalContent,
} from "../../features/financial-legal/data";
import { TranslateTree } from "../../i18n/LanguageContext";

function getPage(path) {
  const parent = navigation.find((item) =>
    item.children?.some((child) => child.path === path),
  );
  const page = parent?.children.find((child) => child.path === path);
  if (!page) return null;
  let intro = `Information about ${page.label.toLowerCase()} from Bajirao Patil Society.`;
  let rows = [];
  if (path === "/about/story")
    rows = historyTimeline.map((item) => `${item.year} · ${item.title}: ${item.detail}`);
  else if (path === "/about/vision-mission")
    rows = values.map((item) => `${item.label}: ${item.title}. ${item.detail}`);
  else if (path === "/about/board")
    rows = directors.map((item) => `${item.name} · ${item.role}`);
  else if (path === "/about/management")
    rows = managers.map((item) => `${item.name} · ${item.role}`);
  else if (path === "/about/milestones")
    rows = achievements.map((item) => `${item.value} · ${item.label}: ${item.detail}`);
  else if (path === "/about/at-a-glance")
    rows = glanceStats.map((item) => `${item.label}: ${item.value}`);
  else if (path === "/deposits/accounts")
    rows = depositAccounts.map((item) => `${item.title} · ${item.features}`);
  else if (path === "/deposits/term-deposits")
    rows = termDeposits.map((item) => `${item.title} · ${item.detail}`);
  else if (path === "/deposits/eligibility") rows = depositEligibility;
  else if (path === "/deposits/documents") rows = depositDocuments;
  else if (path === "/deposits/interest-rates")
    rows = depositRates.map(
      (item) =>
        `${item.term}: General ${item.general}, senior citizens ${item.senior}`,
    );
  else if (path === "/deposits/charges-faqs")
    rows = [
      ...depositCharges.map(
        (item) => `${item.item}: ${item.amount} — ${item.note}`,
      ),
      ...depositFaqs.map((item) => `${item.q} ${item.a}`),
    ];
  else if (path === "/loans/products")
    rows = loanProducts.map(
      (item) => `${item.name} · ${item.summary} ${item.detail}`,
    );
  else if (path === "/loans/emi-calculator") {
    intro =
      "Estimate a monthly repayment using the loan amount, interest rate and repayment period. Use the interactive calculator on the Loans page.";
    rows = [
      "Loan amount, approved rate and tenure determine the estimated monthly repayment.",
      "Final repayment terms are set by the society after application review.",
    ];
  } else if (path === "/loans/eligibility") rows = eligibility;
  else if (path === "/loans/documents")
    rows = documents.flatMap((group) => [`${group.title}:`, ...group.items]);
  else if (path === "/loans/rates-charges")
    rows = [
      ...loanRates.map(
        (item) => `${item.product}: ${item.rate} · ${item.basis}`,
      ),
      ...loanCharges.map(
        (item) => `${item.charge}: ${item.amount} · ${item.note}`,
      ),
    ];
  else if (path === "/loans/faqs")
    rows = loanFaqs.map((item) => `${item.question} ${item.answer}`);
  else if (path === "/branches/directory")
    rows = branches.map(
      (item) => `${item.name} · ${item.address} · ${item.phone}`,
    );
  else if (path === "/branches/head-office")
    rows = [
      headOffice.name,
      headOffice.address,
      `Phone: ${headOffice.phone.join(" / ")}`,
      `Email: ${headOffice.email}`,
      `Hours: ${headOffice.hours}`,
    ];
  else if (path === "/branches/map")
    rows = branches.map((item) => `${item.name}: ${item.map}`);
  else if (path === "/news-downloads-careers/updates")
    rows = newsItems.map(
      (item) => `${item.category} · ${item.title}: ${item.summary}`,
    );
  else if (path === "/news-downloads-careers/downloads")
    rows = downloads.map((item) => `${item.title} · ${item.description}`);
  else if (path === "/news-downloads-careers/careers")
    rows = vacancies.map(
      (item) => `${item.role} · ${item.type} · ${item.location}`,
    );
  else if (path === "/customer-service/faqs")
    rows = serviceFaqs.map((item) => `${item.question} ${item.answer}`);
  else if (path === "/customer-service/enquiry") {
    intro =
      "For general assistance, contact the administrative office or use the enquiry form on the Customer Service page.";
    rows = enquiryTopics;
  } else if (path === "/customer-service/grievance")
    rows = escalationLevels.map(
      (item) =>
        `${item.level} · ${item.title}: ${item.description} Contact: ${item.contact} · ${item.phone}`,
    );
  else if (path === "/financial-legal/annual-reports")
    rows = annualReports.map(
      (item) => `${item.year} · ${item.title} (${item.size})`,
    );
  else if (path === "/financial-legal/disclosures")
    rows = disclosures.map(
      (item) => `${item.title} · ${item.period}: ${item.detail}`,
    );
  else {
    const legalKey = path.split("/").at(-1);
    const key = legalKey === "terms" ? "terms" : legalKey;
    const content = legalContent[key];
    if (content) {
      intro = content.intro;
      rows = content.points;
    }
  }
  return { parent, page, intro, rows };
}

export default function TopicPage() {
  const { pathname } = useLocation();
  const data = getPage(pathname);
  if (!data) return null;
  return (
    <TranslateTree>
      <main className="topic-page">
        <header className="topic-hero">
          <Link to={data.parent.children?.[0]?.path ?? data.parent.path} className="topic-back">
            <ArrowLeft size={15} /> {data.parent.label}
          </Link>
          <span className="eyebrow eyebrow-light">
            <Landmark size={15} /> Society information
          </span>
          <h1>{data.page.label}</h1>
          <p>{data.intro}</p>
        </header>
        <section className="topic-content">
          {pathname === "/about/milestones" ? (
            <div className="milestone-timeline" aria-label="Society milestones">
              {achievements.map((item, index) => (
                <article className="milestone-entry" key={`${item.label}-${index}`}>
                  <span className="milestone-marker" aria-hidden="true">
                    <Check size={15} />
                  </span>
                  <div className="milestone-card">
                    <span className="milestone-value">{item.value}</span>
                    <div>
                      <h2>{item.label}</h2>
                      <p>{item.detail}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
          <div className="topic-list">
            {data.rows.map((row, index) => (
              <article key={`${index}-${row}`}>
                <span>
                  <Check size={15} />
                </span>
                <p>{row}</p>
              </article>
            ))}
            {data.rows.length === 0 && (
              <p>More information will be available here.</p>
            )}
          </div>
          )}
          <Link className="topic-parent-link" to={data.parent.children?.[0]?.path ?? data.parent.path}>
            Back to {data.parent.label}
            <ArrowRight size={16} />
          </Link>
        </section>
      </main>
    </TranslateTree>
  );
}
