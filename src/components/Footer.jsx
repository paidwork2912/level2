import { Link } from "react-router-dom";
import { navigation } from "../data/navigation";
import { TranslateTree } from "../i18n/LanguageContext";

export default function Footer() {
  const importantLinks = [
    { label: "Board of directors", path: "/about/board" },
    { label: "Deposit calculator", path: "/deposits/calculator" },
    { label: "Head office", path: "/branches/head-office" },
    { label: "EMI calculator", path: "/loans/emi-calculator" },
    { label: "Annual reports", path: "/financial-legal/annual-reports" },
  ];

  return (
    <TranslateTree>
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-about">
            <div className="footer-brand">
              <img src="/logo.png" alt="" />
              <strong>
                Bajirao Patil Nagari Sahakari
                <br />
                Pat-Sanstha Maryadit
              </strong>
            </div>
            <p>
              Serving our community with trusted cooperative financial services
              since 2003.
            </p>
            <p className="footer-contact">
              Admin Office
              <br />
              <a href="tel:9271204673">9271204673</a> ·{" "}
              <a href="tel:9271204675">9271204675</a>
            </p>
          </div>
          <div>
            <h3>Important Links</h3>
            <ul>
              {importantLinks.map((n) => (
                <li key={n.path}>
                  <Link to={n.path}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            {/* <h3>Financial &amp; Legal</h3> */}
            <ul>
              {/* {navigation[6].children.map((n) => (
                <li key={n.path}>
                  <Link to={n.path}>{n.label}</Link>
                </li>
              ))} */}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Bajirao Patil Nagari Sahakari
            Pat-Sanstha Maryadit
          </span>
          <span>Registered cooperative credit society · Mumbai</span>
        </div>
      </footer>
    </TranslateTree>
  );
}
