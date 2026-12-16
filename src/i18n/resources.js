const englishFiles = import.meta.glob("./locales/en/**/*.json", { eager: true, import: "default" });
const marathiFiles = import.meta.glob("./locales/mr/**/*.json", { eager: true, import: "default" });

function loadLocale(files, locale) {
  const namespaces = Object.fromEntries(
    Object.entries(files).map(([file, messages]) => [
      file.replace(`./locales/${locale}/`, "").replace(/\.json$/, ""),
      messages,
    ]),
  );

  return {
    namespaces,
    messages: Object.assign({}, ...Object.values(namespaces)),
  };
}

// Namespaced JSON files are the shared resource format for the React app now
// and a future API/backend translation catalog later.
export const localeResources = {
  en: loadLocale(englishFiles, "en"),
  mr: loadLocale(marathiFiles, "mr"),
};

export const messagesByLanguage = Object.fromEntries(
  Object.entries(localeResources).map(([locale, resource]) => [locale, resource.messages]),
);
