import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Phone } from "lucide-react";
import { branches, branchSlug } from "./data";
import {
  TranslateTree,
  useLanguage,
} from "../../i18n/LanguageContext";
import "./BranchDetails.css";

export default function BranchDetails() {
  const { slug } = useParams();
  const { language } = useLanguage();
  const branch = branches.find((item) => branchSlug(item) === slug);

  if (!branch) {
    return (
      <TranslateTree>
        <main className="branch-detail-page">
          <h1>Branch not found</h1>
          <Link to="/branches/directory">Browse all locations</Link>
        </main>
      </TranslateTree>
    );
  }

  const name = language === "mr" ? branch.nameMr : branch.name;
  const address = language === "mr" ? branch.addressMr : branch.address;
  const phones = language === "mr" ? branch.phoneMr : branch.phone;
  const query = encodeURIComponent(branch.map);

  return (
    <TranslateTree>
      <main className="branch-detail-page">
        <section className="branch-detail-hero">
          <div className="branch-detail-hero-inner">
            <Link
              to="/branches/directory"
              className="branch-detail-back"
            >
              <ArrowLeft size={15} /> All locations
            </Link>
            <span className="branch-detail-demo">BRANCH DETAILS</span>
            <h1>{name}</h1>
            <p>{address}</p>
          </div>
        </section>
        <section className="branch-detail-content">
          <section className="branch-detail-card">
            <span className="branch-detail-kicker">LOCATION &amp; CONTACT</span>
            <h2>Visit this branch</h2>
            <p>
              <MapPin size={17} />
              {address}
            </p>
            {phones.map((phone, index) => (
              <p key={phone}>
                <Phone size={17} />
                <a href={`tel:${branch.phone[index]}`}>{phone}</a>
              </p>
            ))}
          </section>
          <section className="branch-detail-map">
            <div>
              <span className="branch-detail-kicker">GOOGLE MAPS</span>
              <h2>Find this location</h2>
            </div>
            <iframe
              title={`Google Maps location for ${name}`}
              src={`https://maps.google.com/maps?q=${query}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </section>
        </section>
      </main>
    </TranslateTree>
  );
}
