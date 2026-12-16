import { ArrowLeft, ArrowRight, CalendarDays, HeartHandshake, Landmark, MapPinned, MoveUpRight, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { TranslateTree } from "../../i18n/LanguageContext";
import "./AboutMilestones.css";

const milestones = [
  {
    number: "01",
    date: "25 July 2003",
    value: "2003",
    label: "A cooperative society is established",
    detail: "Bajirao Patil Nagari Sahakari Pat-Sanstha Maryadit was established in Mumbai, bringing a member-focused cooperative financial institution to the community.",
    icon: CalendarDays,
    type: "foundation",
  },
  {
    number: "02",
    date: "Since 2003",
    value: "23+ years",
    label: "Growing with the community",
    detail: "The society continues to serve members with savings and lending services, supported by local teams who help people understand their options.",
    icon: UsersRound,
    type: "service",
  },
  {
    number: "03",
    date: "Today",
    value: "11 branches",
    label: "Local access across the service area",
    detail: "A network of branches gives members access to in-person assistance for accounts, deposits, loan applications and everyday service needs.",
    icon: MapPinned,
    type: "network",
  },
  {
    number: "04",
    date: "Our continuing purpose",
    value: "Member first",
    label: "Cooperation at the heart of every step",
    detail: "The society’s cooperative purpose keeps members and community values at the centre of its financial services and relationships.",
    icon: HeartHandshake,
    type: "purpose",
  },
];

export default function AboutMilestones() {
  return (
    <TranslateTree>
      <main className="about-milestones-page">
        <header className="milestones-hero">
          <div className="milestones-hero-inner">
            <Link to="/about/story" className="milestones-back"><ArrowLeft size={15}/> About us</Link>
            <div className="milestones-hero-copy">
              <span className="milestones-eyebrow"><Landmark size={15}/> Society journey</span>
              <h1>Milestones that mark <em>our journey.</em></h1>
              <p>From our establishment in Mumbai to serving members through a growing local network, explore the moments and values that shape our cooperative society.</p>
              <div className="milestones-hero-facts"><span><strong>2003</strong><small>Established</small></span><i/><span><strong>11</strong><small>Local branches</small></span><i/><span><strong>Member first</strong><small>Cooperative purpose</small></span></div>
            </div>
            <span className="milestones-watermark" aria-hidden="true">BP</span>
          </div>
        </header>

        <section className="milestones-journey" aria-labelledby="milestones-title">
          <div className="milestones-section-heading">
            <div><span className="milestones-section-kicker">Our story in moments</span><h2 id="milestones-title">A journey built around members</h2></div>
            <p>Each milestone reflects our commitment to accessible local service, responsible growth and the cooperative spirit.</p>
          </div>

          <div className="milestones-timeline">
            <span className="milestones-rail" aria-hidden="true"/>
            {milestones.map((item, index) => {
              const Icon = item.icon;
              return (
                <article className={`milestones-item milestones-item-${item.type}${index % 2 ? " is-reversed" : ""}`} key={item.number}>
                  <div className="milestones-date"><span>{item.number}</span><strong>{item.date}</strong></div>
                  <span className="milestones-node" aria-hidden="true"><Icon size={16}/></span>
                  <div className="milestones-card">
                    <div className="milestones-card-top"><span>{item.number} / 04</span><Icon size={17}/></div>
                    <strong className="milestones-value">{item.value}</strong>
                    <h3>{item.label}</h3>
                    <p>{item.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <aside className="milestones-closing">
          <span><HeartHandshake size={20}/></span>
          <div><strong>Our next milestone starts with you.</strong><p>Visit a branch to learn more about membership, savings and services.</p></div>
          <Link to="/branches/directory">Find a branch <MoveUpRight size={15}/></Link>
        </aside>
        <div className="milestones-page-back"><Link to="/about/story"><ArrowLeft size={15}/> Read our story <ArrowRight size={15}/></Link></div>
      </main>
    </TranslateTree>
  );
}
