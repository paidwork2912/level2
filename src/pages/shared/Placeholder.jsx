import { ArrowRight, Landmark } from "lucide-react";
import { Link } from "react-router-dom";
import { TranslateTree } from "../../i18n/LanguageContext";

export default function Placeholder({ title }) {
  return (
    <TranslateTree>
      <main className="placeholder-page">
        <div className="placeholder-hero">
          <span className="eyebrow eyebrow-light">
            <Landmark size={15} /> Bajirao Patil Society
          </span>
          <h2>{title}</h2>
          <p>
            Learn more about our cooperative society and the services we provide
            to our community.
          </p>
        </div>
        <div className="placeholder-content">
          <div className="placeholder-icon">
            <Landmark size={24} />
          </div>
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" /> Coming soon
            </span>
            <h3>We’re preparing this section.</h3>
            <p>
              In the meantime, our team can help you with information about{" "}
              {title.toLowerCase()}.
            </p>
            <Link className="button button-brand" to="/customer-service/enquiry">
              Contact customer service <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>
    </TranslateTree>
  );
}
