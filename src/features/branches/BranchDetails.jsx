import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { branches, branchSlug, demoManagers, headOffice } from "./data";
import { TranslateTree } from "../../i18n/LanguageContext";
import "./BranchDetails.css";

const demoPhotos = [
  { src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80"  },
  { src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80" },
  { src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80" },
];

export default function BranchDetails({ headOffice: isHeadOffice = false }) {
  const { slug } = useParams();
  const location = isHeadOffice ? headOffice : branches.find((branch) => branchSlug(branch) === slug);
  if (!location) return <TranslateTree><main className="branch-detail-page"><h1>Branch not found</h1><Link to="/branches/directory">Browse all locations</Link></main></TranslateTree>;
  const query = encodeURIComponent(location.map || location.address);
  return (
    <TranslateTree><main className="branch-detail-page">
      <section className="branch-detail-hero">
        <div className="branch-detail-hero-inner">
          <Link to="/branches/directory" className="branch-detail-back"><ArrowLeft size={15} /> All locations</Link>
          <span className="branch-detail-demo">DEMO LOCATION PROFILE</span>
          <h1>{location.name}</h1>
          <p>{location.address}</p>
        </div>
      </section>
      <section className="branch-detail-content">
        <div className="branch-photo-grid">
          {demoPhotos.map((photo) => <figure key={photo.src}><img src={photo.src} alt={photo.alt} /><figcaption>Demo photo · Replace with actual branch photo</figcaption></figure>)}
        </div>
        <div className="branch-detail-columns">
          <section className="branch-detail-card">
            <span className="branch-detail-kicker">LOCATION & CONTACT</span>
            <h2>Visit {isHeadOffice ? "our office" : "this branch"}</h2>
            <p><MapPin size={17} />{location.address}</p>
            <p><Phone size={17} />{(location.phone || []).map ? location.phone.map((phone) => <a key={phone} href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a>) : <a href={`tel:${location.phone.replaceAll(" ", "")}`}>{location.phone}</a>}</p>
            <p><Mail size={17} /><a href={`mailto:${location.email}`}>{location.email}</a></p>
            <p><Clock3 size={17} />{location.hours}</p>
            <dl><div><dt>Location code</dt><dd>{location.code}</dd></div><div><dt>Service area</dt><dd>{location.area || "Mumbai"}</dd></div>{location.ifsc && <div><dt>IFSC</dt><dd>{location.ifsc}</dd></div>}</dl>
          </section>
          <section className="branch-detail-card branch-manager-card">
            <span className="branch-detail-kicker">TEAM</span><h2>Branch management</h2>
            {demoManagers.map((manager, index) => <div className="branch-manager-person" key={manager.name}><div className="branch-manager-avatar">{index === 0 ? "BM" : "AM"}</div><div><h3>{manager.name}</h3><p>{manager.role}</p></div></div>)}
            <span className="branch-detail-demo">DEMO STAFF · REPLACE BEFORE LAUNCH</span>
          </section>
        </div>
        <section className="branch-detail-map">
          <div><span className="branch-detail-kicker">GOOGLE MAPS</span><h2>Find this location</h2></div>
          <iframe title={`Google Maps location for ${location.name}`} src={`https://maps.google.com/maps?q=${query}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </section>
        <p className="branch-detail-notice">Demo content: branch names, locations, contact information, photos and staff shown here are sample data. Confirm and replace with verified details before publishing.</p>
      </section>
    </main></TranslateTree>
  );
}
