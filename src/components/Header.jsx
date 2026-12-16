import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Phone,
  Building2,
  Globe,
  ShieldCheck,
  Send,
} from "lucide-react";
import { navigation } from "../data/navigation";
import { useLanguage, TranslateTree } from "../i18n/LanguageContext";

const branchDropdownItems = (children) => children;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const { language, toggleLanguage } = useLanguage();
  return (
    <TranslateTree>
      <>
        <div className="topbar">
          <div className="topbar-inner">
            <div className="topbar-details">
              <span>
                <Building2 size={15} />
                <span>Reg No: MUM/WN/RSR/CR/8998/2003-2004</span>
              </span>
              <i />
              <span>
                <Phone size={15} />
                <span>Admin Office:</span>{" "}
                <a href="tel:9271204673">9271204673</a> /{" "}
                <a href="tel:9271204675">9271204675</a>
              </span>
            </div>
            <div className="topbar-actions">
              <button
                className="language"
                onClick={toggleLanguage}
                aria-label={
                  language === "mr"
                    ? "Switch language to English"
                    : "भाषा मराठी करा"
                }
              >
                <Globe size={14} />
                {language === "mr" ? "English" : "मराठी"}
              </button>
              <a href="/customer-service/enquiry">
                <ShieldCheck size={14} /> Staff Login
              </a>
            </div>
          </div>
        </div>
        <header className="site-header">
          <div className="masthead">
            <Link
              className="brand-seal"
              to="/"
              aria-label="Bajirao Patil Society home"
            >
              <img src="/logo.png" alt="Bajirao Patil Society emblem" />
              <span>स्थापना : २५ जुलै २००३</span>
            </Link>
            <Link to="/" className="masthead-title">
              <h1>बाजीराव पाटील</h1>
              <p className="org">नागरी सहकारी पतसंस्था मर्या., मुंबई</p>
              <p className="reg">
                रजि. नं. : एम.यू.एम./डब्ल्यू.एन./आर.एस.आर./सी.आर./८९९८/२००३-२००४
              </p>
            </Link>
            <div className="founder">
              <img src="/photo.png" alt="Society founder" />
            </div>
            <span className="masthead-corner" />
          </div>
          <div className="navigation-wrap">
            <nav className="desktop-nav" aria-label="Main navigation">
              {navigation.map((item, i) => (
                <div
                  className={`nav-item${item.children ? " has-dropdown" : ""}`}
                  key={item.path}
                  onMouseEnter={() =>
                    item.children && setOpenDropdown(item.path)
                  }
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocus={() =>
                    item.children && setOpenDropdown(item.path)
                  }
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenDropdown(null);
                    }
                  }}
                >
                  {item.children ? (
                    <button
                      className={`nav-parent-button${i === 2 ? " nav-featured" : ""}`}
                      aria-expanded={openDropdown === item.path}
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === item.path ? null : item.path,
                        )
                      }
                    >
                      {item.label}
                      <span className="nav-parent-chevron" />
                    </button>
                  ) : (
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      className={({ isActive }) =>
                        `${isActive ? "active " : ""}${i === 2 ? "nav-featured" : ""}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                  {item.children && (
                    <div
                      className={`nav-dropdown${openDropdown === item.path ? " is-open" : ""}`}
                    >
                      {(item.path === "/branches"
                        ? branchDropdownItems(item.children)
                        : item.children
                      ).map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          onClick={() => setOpenDropdown(null)}
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <Link className="nav-enquire" to="/customer-service/enquiry">
              <Send size={15} /> Enquire Now
            </Link>
            <button
              className="menu-toggle"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
          {open && (
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <div className="mobile-nav-group" key={item.path}>
                  <div className="mobile-nav-parent">
                    {item.children ? (
                      <button
                        className="mobile-nav-section"
                        aria-expanded={openDropdown === item.path}
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === item.path ? null : item.path,
                          )
                        }
                      >
                        {item.label}
                      </button>
                    ) : (
                      <NavLink
                        to={item.path}
                        end={item.path === "/"}
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                      </NavLink>
                    )}
                    {item.children && (
                      <button
                        aria-label={`Toggle ${item.label} pages`}
                        aria-expanded={openDropdown === item.path}
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === item.path ? null : item.path,
                          )
                        }
                      >
                        {openDropdown === item.path ? "−" : "+"}
                      </button>
                    )}
                  </div>
                  {item.children && openDropdown === item.path && (
                    <div className="mobile-subnav">
                      {(item.path === "/branches"
                        ? branchDropdownItems(item.children)
                        : item.children
                      ).map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          onClick={() => {
                            setOpen(false);
                            setOpenDropdown(null);
                          }}
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                className="mobile-enquire"
                to="/customer-service/enquiry"
                onClick={() => setOpen(false)}
              >
                Contact / Enquiry
              </Link>
              <button className="mobile-language" onClick={toggleLanguage}>
                <Globe size={15} />
                {language === "mr" ? "English" : "मराठी"}
              </button>
            </nav>
          )}
        </header>
      </>
    </TranslateTree>
  );
}
