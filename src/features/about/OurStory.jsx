import { useEffect, useRef } from "react";
import { ArrowLeft, CalendarDays, HandCoins, Landmark, MapPin, PiggyBank, WalletCards } from "lucide-react";
import { Link } from "react-router-dom";
import { historyTimeline } from "./data";
import { TranslateTree } from "../../i18n/LanguageContext";

const chapterIcons = { Landmark, WalletCards, PiggyBank, HandCoins, MapPin };

export default function OurStory() {
  const storyRef = useRef(null);

  useEffect(() => {
    const root = storyRef.current;
    const targets = root?.querySelectorAll("[data-story-reveal]");
    if (!targets?.length) return;
    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("story-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("story-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -35px 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <TranslateTree><main className="our-story-page" ref={storyRef}>
      <section className="our-story-hero">
        <div className="our-story-hero-inner">
          <Link to="/about/vision-mission" className="our-story-back"><ArrowLeft size={14} /> Vision &amp; mission</Link>
          <span className="our-story-watermark" aria-hidden="true">2003</span>
          <div className="our-story-hero-grid">
            <div className="our-story-intro" data-story-reveal>
              <span className="our-story-eyebrow"><i /> THE COOPERATIVE JOURNEY</span>
              <h1>A place to save.<br /><em>A partner for what’s next.</em></h1>
              <p>Since 2003, Bajirao Patil Nagari Sahakari Pat-Sanstha Maryadit has connected members in Mumbai with everyday accounts, ways to save, lending options and local financial guidance.</p>
              <div className="our-story-meta"><span><CalendarDays size={15} /> 25 July 2003</span><span><MapPin size={15} /> Mumbai, Maharashtra</span></div>
            </div>
            <figure className="our-story-portrait" data-story-reveal><img src="/photo.png" alt="Portrait of the society’s founder" /><span className="our-story-portrait-index">BP · 01</span><figcaption><span>ROOTED IN COOPERATION</span><strong>Serving the community since 2003</strong></figcaption><span className="our-story-emblem"><img src="/logo.png" alt="Bajirao Patil Society emblem" /></span></figure>
          </div>
        </div>
      </section>

      <section className="our-story-journey">
        <header className="our-story-journey-heading" data-story-reveal><div><span className="our-story-eyebrow"><i /> THE MEMBER FINANCIAL JOURNEY</span><h2>From first account<br /><em>to future plans.</em></h2></div><p>A member’s relationship with a cooperative financial institution can begin with a simple account, grow through regular saving and continue with guidance when a bigger financial step comes into view.</p></header>
        <div className="our-story-timeline">
          <span className="our-story-timeline-line" aria-hidden="true" />
          {historyTimeline.map((event, index) => {
            const Icon = chapterIcons[event.icon];
            return (
              <article
                data-story-reveal
                className={`our-story-chapter${index % 2 ? " chapter-reverse" : ""}${index === 0 ? " chapter-emblem" : ""}`}
                key={event.year}
              >
                <div className="our-story-date">{event.year}</div>
                <span className="our-story-marker">
                  <Icon size={19} />
                </span>
                <div className="our-story-chapter-copy">
                  <span>CHAPTER 0{index + 1}</span>
                  <h3>{event.title}</h3>
                  <p>{event.detail}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="our-story-principle" data-story-reveal><span><Landmark size={20} /></span><p>Accounts, deposits, credit and branch guidance belong to one connected story: helping members make informed financial choices through a local cooperative institution.</p><b>EST. 2003</b></section>
    </main></TranslateTree>
  );
}
