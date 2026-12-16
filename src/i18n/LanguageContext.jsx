import { Children, cloneElement, createContext, isValidElement, useContext, useEffect, useMemo, useState } from "react";
import { messagesByLanguage } from "./resources";

const LanguageContext = createContext(null);
const marathiMessages = messagesByLanguage.mr || {};
const marathiKeysByLength = Object.keys(marathiMessages).sort((a, b) => b.length - a.length);

function translateComposedText(value) {
  let output = "";
  let cursor = 0;
  let changed = false;

  while (cursor < value.length) {
    const match = marathiKeysByLength.find((key) => {
      if (!value.startsWith(key, cursor)) return false;
      const previous = cursor > 0 ? value[cursor - 1] : "";
      const next = value[cursor + key.length] || "";
      return (!previous || !/[A-Za-z0-9]/.test(previous)) && (!next || !/[A-Za-z0-9]/.test(next));
    });

    if (match) {
      output += marathiMessages[match];
      cursor += match.length;
      changed = true;
    } else {
      output += value[cursor];
      cursor += 1;
    }
  }

  return changed ? output : value;
}

export function translate(value, language) {
  if (language !== "mr" || typeof value !== "string") return value;
  const clean = value.trim();
  const normalized = clean.replace(/\s+/g, " ");
  const translated = messagesByLanguage[language]?.[clean] ?? messagesByLanguage[language]?.[normalized];
  if (!translated) {
    const toggleMatch = normalized.match(/^Toggle (.+) pages$/);
    if (toggleMatch) {
      const section = translate(toggleMatch[1], language);
      return `${value.slice(0, value.indexOf(clean))}${section} ची पाने उघडा किंवा बंद करा${value.slice(value.indexOf(clean) + clean.length)}`;
    }

    const mapMatch = normalized.match(/^Google Maps (location|preview) for (.+)$/);
    if (mapMatch) {
      const place = translate(mapMatch[2], language);
      const label = mapMatch[1] === "location" ? "Google नकाशावरील ठिकाण" : "Google नकाशाचे पूर्वदृश्य";
      return `${value.slice(0, value.indexOf(clean))}${label}: ${place}${value.slice(value.indexOf(clean) + clean.length)}`;
    }

    const composed = translateComposedText(normalized);
    if (composed !== normalized) {
      const start = value.indexOf(clean);
      return `${value.slice(0, start)}${composed}${value.slice(start + clean.length)}`;
    }
    return value;
  }
  const start = value.indexOf(clean);
  return `${value.slice(0, start)}${translated}${value.slice(start + clean.length)}`;
}

function translateNode(node, language) {
  if (typeof node === "string") return translate(node, language);
  if (!isValidElement(node)) return node;

  const props = {};
  for (const [key, value] of Object.entries(node.props)) {
    if (key === "children") {
      props.children = Children.map(value, (child) => translateNode(child, language));
    } else if (["aria-label", "placeholder", "title", "alt", "label"].includes(key) && typeof value === "string") {
      props[key] = translate(value, language);
    } else {
      props[key] = value;
    }
  }
  return cloneElement(node, props);
}

export function TranslateTree({ children }) {
  const { language } = useLanguage();
  return translateNode(children, language);
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("bp-language") === "en" ? "en" : "mr";
    } catch {
      return "mr";
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === "mr"
      ? "बाजीराव पाटील नागरी सहकारी पतसंस्था मर्या., मुंबई"
      : "Bajirao Patil Nagari Sahakari Pat-Sanstha Maryadit, Mumbai";
    try {
      localStorage.setItem("bp-language", language);
    } catch {}
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    toggleLanguage: () => setLanguage((current) => current === "mr" ? "en" : "mr"),
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
