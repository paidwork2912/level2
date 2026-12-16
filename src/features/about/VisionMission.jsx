import { useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, Eye, HandCoins, HeartHandshake, Landmark, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { values } from "./data";
import { TranslateTree } from "../../i18n/LanguageContext";

const panels = [
  { index: "01", kind: "mission", color: "wine", item: values[1], icon: HandCoins, label: "SERVICE WITH INTEGRITY", more: "We aim to make financial services understandable and accessible, with members able to ask about requirements and current approved terms before choosing a product.", caption: "PURPOSE, PUT INTO PRACTICE", photo: "/mission-team.jpg", alt: "Business team discussing a financial plan", author: "Vitaly Gariev", source: "https://unsplash.com/photos/business-people-collaborating-in-a-modern-office-meeting-VRT8k7BJ7wk" },
  { index: "02", kind: "vision", color: "saffron", item: values[0], icon: Eye, label: "A CLEARER FINANCIAL FUTURE", more: "Confidence grows when people can understand their options and plan with a trusted local cooperative institution beside them.", caption: "A FUTURE IN VIEW", photo: "/vision-savings.jpg", alt: "Hands holding a jar of savings", author: "Towfiqu barbhuiya", source: "https://unsplash.com/photos/a-woman-holding-a-jar-with-savings-written-on-it-yIIFNiEKkYI" },
  { index: "03", kind: "values", color: "teal", item: values[2], icon: HeartHandshake, label: "PEOPLE AT THE CENTRE", more: "Trust, mutual support and responsibility shape how the society connects members with accounts, deposits, lending support and branch guidance.", caption: "GROWING TOGETHER", photo: "/values-finance.jpg", alt: "A couple reviewing household financial papers together", author: "Vitaly Gariev", source: "https://unsplash.com/photos/elderly-couple-reviewing-documents-at-home-hnRs_icKhCI" },
];

function PrincipleArtwork({ panel, Icon }) {
  return <TranslateTree><figure className={`principle-artwork art-${panel.kind}`}>
    <img src={panel.photo} alt={panel.alt} loading="lazy" />
    <span className="principle-photo-wash" />
    <span className="principle-art-icon"><Icon size={23} strokeWidth={1.6} /></span>
    <figcaption><span>{panel.caption}</span><a href={panel.source} target="_blank" rel="noreferrer">Photo by {panel.author} · Unsplash</a></figcaption>
  </figure></TranslateTree>;
}

export default function VisionMission() {
  const [expanded, setExpanded] = useState(null);

  return (
    <TranslateTree><main className="purpose-page">
      <section className="purpose-hero">
        <div className="purpose-hero-orbit orbit-one" />
        <div className="purpose-hero-orbit orbit-two" />
        <div className="purpose-hero-inner">
          <Link to="/about/story" className="purpose-back"><ArrowLeft size={14} /> Our story</Link>
          <div className="purpose-hero-grid">
            <div className="purpose-hero-copy">
              <span className="purpose-eyebrow"><i /> DIRECTION · COMMITMENT · PEOPLE</span>
              <h1>Vision with purpose.<br /><em>Mission in motion.</em></h1>
              <p>A clear direction for the society. A daily commitment to members. Explore the principles that guide how Bajirao Patil Society serves its community.</p>
            </div>
            <div className="purpose-emblem-stage" aria-label="Society vision, mission and values compass">
              <span className="purpose-orbit orbit-a" /><span className="purpose-orbit orbit-b" />
              <span className="purpose-orbit-label label-top">VISION</span><span className="purpose-orbit-label label-right">MISSION</span><span className="purpose-orbit-label label-bottom">VALUES</span>
              <div className="purpose-logo"><img src="/logo.png" alt="Bajirao Patil Society emblem" /></div>
              <span className="purpose-spark spark-a"><Sparkles size={17} /></span><span className="purpose-spark spark-b"><i /></span>
            </div>
          </div>
        </div>
      </section>

      <section className="purpose-panels" aria-label="Our mission, vision and values">
        {panels.map((panel, index) => {
          const Icon = panel.icon;
          const isExpanded = expanded === index;
          return <article className={`purpose-panel panel-${panel.color}${index % 2 ? " panel-reverse" : ""}`} key={panel.kind}>
            <div className="purpose-panel-copy">
              <span className="purpose-panel-index">{panel.index} <i /> {panel.label}</span>
              <h2>Our {panel.kind}</h2>
              <h3>{panel.item.title}</h3>
              <p>{panel.item.detail}</p>
              <button className="purpose-panel-toggle" type="button" aria-expanded={isExpanded} onClick={() => setExpanded(isExpanded ? null : index)}>{isExpanded ? "Close commitment" : "How we put this into practice"}<ChevronDown size={16} /></button>
              {isExpanded && <p className="purpose-panel-more">{panel.more}</p>}
            </div>
            <PrincipleArtwork panel={panel} Icon={Icon} />
          </article>;
        })}
      </section>

      <footer className="purpose-footer"><span><Landmark size={18} /></span><p>Vision sets the direction. Mission guides the work. Members and community remain at the heart of both.</p><Link to="/about/story">Read our story <ArrowRight size={15} /></Link></footer>
    </main></TranslateTree>
  );
}
