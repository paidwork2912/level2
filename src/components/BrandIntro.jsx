import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";

export default function BrandIntro({ onComplete }) {
  const { language } = useLanguage();
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const outro = window.setTimeout(() => setLeaving(true), 3450);
    const dismiss = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 4000);
    return () => {
      window.clearTimeout(outro);
      window.clearTimeout(dismiss);
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`brand-intro${leaving ? " is-leaving" : ""}`}
      role="status"
      aria-label={language === "mr" ? "तुमचा विश्वास, आमचे कर्तव्य" : "Your trust, our duty"}
    >
      <div className="brand-intro-content">
        <div className="brand-intro-mark">
          <span className="brand-intro-ring" />
          <img src="/logo.png" alt="" />
        </div>
        <p className="brand-intro-title" lang={language}>
          {language === "mr" ? "तुमचा विश्वास, आमचे कर्तव्य" : "Your trust, our duty"}
        </p>
        <span className="brand-intro-rule" />
      </div>
    </div>
  );
}
