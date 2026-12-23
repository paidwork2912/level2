import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BrandIntro from "./components/BrandIntro";
import { navigation } from "./data/navigation";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";

const Home = lazy(() => import("./features/home/Home"));
const OurStory = lazy(() => import("./features/about/OurStory"));
const VisionMission = lazy(() => import("./features/about/VisionMission"));
const BoardOfDirectors = lazy(() => import("./features/about/BoardOfDirectors"));
const Management = lazy(() => import("./features/about/Management"));
const AboutMilestones = lazy(() => import("./features/about/AboutMilestones"));
const Branches = lazy(() => import("./features/branches/Branches"));
const BranchDetails = lazy(() => import("./features/branches/BranchDetails"));
const News = lazy(() => import("./features/updates/News"));
const CustomerService = lazy(() => import("./features/customer-service/CustomerService"));
const FinancialLegalSubpage = lazy(() => import("./features/financial-legal/FinancialLegalSubpage"));
const DepositSubpage = lazy(() => import("./features/deposits/DepositSubpage"));
const DepositSchemePage = lazy(() => import("./features/deposits/DepositSchemePage"));
const DepositCalculator = lazy(() => import("./features/deposits/DepositCalculator"));
const LoanSubpage = lazy(() => import("./features/loans/LoanSubpage"));
const Placeholder = lazy(() => import("./pages/shared/Placeholder"));
const TopicPage = lazy(() => import("./pages/shared/TopicPage"));
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function RouteLoading() {
  const { language } = useLanguage();
  return <main className="route-loading" aria-live="polite"><span className="route-loading-mark"><img src="/logo.png" alt="" /></span><strong>{language === "mr" ? "पृष्ठ लोड होत आहे…" : "Preparing your page"}</strong><i aria-hidden="true" /></main>;
}

const page = (element) => (
  <Suspense
    fallback={<RouteLoading />}
  >
    {element}
  </Suspense>
);

function AppRoutes({ introComplete }) {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="route-transition">
    <Routes>
          <Route path="/" element={page(<Home introComplete={introComplete} />)} />
          <Route path="/about" element={<Navigate to="/about/story" replace />} />
          <Route path="/about-us" element={<Navigate to="/about/story" replace />} />
          <Route path="/deposits" element={<Navigate to="/deposits/accounts" replace />} />
          <Route path="/loan" element={<Navigate to="/loans/products" replace />} />
          <Route path="/loans" element={<Navigate to="/loans/products" replace />} />
          <Route path="/branches" element={<Navigate to="/branches/directory" replace />} />
          <Route path="/news-downloads-careers" element={<Navigate to="/news-downloads-careers/updates" replace />} />
          <Route path="/news-downlaods-carrer" element={<Navigate to="/news-downloads-careers/updates" replace />} />
          <Route path="/customer-service" element={<Navigate to="/customer-service/faqs" replace />} />
          <Route path="/customer-servicees" element={<Navigate to="/customer-service/faqs" replace />} />
          <Route path="/financial-legal" element={<Navigate to="/financial-legal/annual-reports" replace />} />
          <Route path="/financial-legal/privacy" element={<Navigate to="/financial-legal/privacy-security" replace />} />
          <Route path="/financial-legal/security" element={<Navigate to="/financial-legal/privacy-security" replace />} />
          <Route path="/financial-legal/terms" element={<Navigate to="/financial-legal/terms-accessibility" replace />} />
          <Route path="/financial-legal/accessibility" element={<Navigate to="/financial-legal/terms-accessibility" replace />} />
          <Route path="/about/at-a-glance" element={<Navigate to="/about/story" replace />} />
          <Route path="/about/story" element={page(<OurStory />)} />
          <Route path="/about/vision-mission" element={page(<VisionMission />)} />
          <Route path="/about/board" element={page(<BoardOfDirectors />)} />
          <Route path="/about/management" element={page(<Management />)} />
          <Route path="/about/milestones" element={page(<AboutMilestones />)} />
          <Route path="/deposits/accounts" element={page(<DepositSubpage />)} />
          <Route path="/deposits/term-deposits" element={<Navigate to="/deposits/schemes" replace />} />
          <Route path="/deposits/schemes" element={page(<DepositSubpage />)} />
          <Route path="/deposits/schemes/:slug" element={page(<DepositSchemePage />)} />
          <Route path="/deposits/calculator" element={page(<DepositCalculator />)} />
          <Route path="/deposits/eligibility-documents" element={page(<DepositSubpage />)} />
          <Route path="/deposits/eligibility" element={<Navigate to="/deposits/eligibility-documents" replace />} />
          <Route path="/deposits/documents" element={<Navigate to="/deposits/eligibility-documents" replace />} />
          <Route path="/deposits/interest-rates" element={<Navigate to="/deposits/calculator" replace />} />
          <Route path="/deposits/charges-faqs" element={<Navigate to="/deposits/term-deposits" replace />} />
          <Route path="/loans/products" element={page(<LoanSubpage />)} />
          <Route path="/loans/emi-calculator" element={page(<LoanSubpage />)} />
          <Route path="/loans/eligibility-documents" element={page(<LoanSubpage />)} />
          <Route path="/loans/eligibility" element={<Navigate to="/loans/eligibility-documents" replace />} />
          <Route path="/loans/documents" element={<Navigate to="/loans/eligibility-documents" replace />} />
          <Route path="/loan/document" element={<Navigate to="/loans/eligibility-documents" replace />} />
          <Route path="/loans/rates-charges" element={page(<LoanSubpage />)} />
          <Route path="/loans/faqs" element={<Navigate to="/loans/products" replace />} />
          <Route path="/branches/directory" element={page(<Branches />)} />
          <Route path="/branches/head-office" element={<Navigate to="/branches/vikhroli" replace />} />
          <Route path="/branches/:slug" element={page(<BranchDetails />)} />
          <Route path="/news-downloads-careers/updates" element={page(<News section="updates" />)} />
          <Route path="/news-downloads-careers/downloads" element={page(<News section="downloads" />)} />
          <Route path="/news-downloads-careers/careers" element={page(<News section="careers" />)} />
          <Route path="/customer-service/faqs" element={page(<CustomerService section="faqs" />)} />
          <Route path="/customer-service/enquiry" element={page(<CustomerService section="enquiry" />)} />
          <Route path="/customer-service/grievance" element={page(<CustomerService section="grievance" />)} />
          {navigation
            .slice(1)
            .flatMap((section) => section.children || [])
            .filter((topic) => !["/about/story", "/about/vision-mission", "/about/board", "/about/management", "/about/milestones", "/customer-service/faqs", "/customer-service/enquiry", "/customer-service/grievance", "/news-downloads-careers/updates", "/news-downloads-careers/downloads", "/news-downloads-careers/careers"].includes(topic.path) && !topic.path.startsWith("/branches/") && !topic.path.startsWith("/deposits/") && !topic.path.startsWith("/loans/"))
            .map((topic) => (
              <Route
                key={topic.path}
                path={topic.path}
                element={page(topic.path.startsWith("/financial-legal/") ? <FinancialLegalSubpage /> : <TopicPage />)}
              />
            ))}
          <Route
            path="*"
            element={page(<Placeholder title="Page not found" />)}
          />
    </Routes>
    </div>
  );
}

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const handleIntroComplete = useCallback(() => setIntroComplete(true), []);

  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <BrandIntro onComplete={handleIntroComplete} />
        <Header />
        <AppRoutes introComplete={introComplete} />
        <Footer />
      </BrowserRouter>
    </LanguageProvider>
  );
}
