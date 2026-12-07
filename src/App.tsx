import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { PageMeta } from './components/PageMeta';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { CatalogProvider } from './context/CatalogContext';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { BlogPage } from './pages/BlogPage';
import { BusinessFamilyVisaPage } from './pages/BusinessFamilyVisaPage';
import { ContactPage } from './pages/ContactPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { FaqPage } from './pages/FaqPage';
import { FlightBookingPage } from './pages/FlightBookingPage';
import { HomePage } from './pages/HomePage';
import { LanguageCourseDetailPage, LanguageOverviewPage } from './pages/LanguageTrainingPage';
import { StudentDestinationPage } from './pages/StudentDestinationPage';
import { StudentVisaPage } from './pages/StudentVisaPage';
import { TourPackagesPage } from './pages/TourPackagesPage';
import { TouristVisaDetailPage } from './pages/TouristVisaDetailPage';
import { TouristVisaPage } from './pages/TouristVisaPage';
import { TravelOverviewPage } from './pages/TravelOverviewPage';
import { UmrahPage } from './pages/UmrahPage';
import { VisaOverviewPage } from './pages/VisaOverviewPage';
import { WorkVisaDetailPage } from './pages/WorkVisaDetailPage';
import { WorkVisaPage } from './pages/WorkVisaPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The requested Flyxone page could not be found. Browse our visa consultancy, travel packages, and language training pages."
      />
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-2xl mx-auto px-4 text-center flex flex-col items-center gap-5">
          <span className="font-mono text-[13px] font-semibold uppercase tracking-widest text-secondary">
            404 · Route Not Found
          </span>
          <h1 className="font-headline text-[36px] font-bold text-on-surface">
            We couldn&apos;t find that page
          </h1>
          <p className="font-body text-[16px] text-on-surface-variant">
            The link may be outdated or the destination slug may have moved. Explore our main visa,
            travel, and language academy routes below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-[14px] font-bold text-on-primary hover:bg-primary-dim transition-colors"
            >
              Return Home
            </Link>
            <Link
              to="/visa"
              className="inline-flex items-center gap-2 rounded-md border border-outline bg-surface px-6 py-3 text-[14px] font-bold text-primary hover:bg-surface-container transition-colors"
            >
              Browse Visa Services
            </Link>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 rounded-md border border-outline bg-surface px-6 py-3 text-[14px] font-bold text-primary hover:bg-surface-container transition-colors"
            >
              All Destinations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <CatalogProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-surface text-on-surface">
          <SiteHeader />
          <main className="flex-1">
            <Routes>
              {/* Main Pages */}
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPage />} />
              <Route path="/faq" element={<FaqPage />} />

              {/* Visa Consultancy */}
              <Route path="/visa" element={<VisaOverviewPage />} />
              <Route path="/visa/work" element={<WorkVisaPage />} />
              <Route path="/visa/work/:countrySlug" element={<WorkVisaDetailPage />} />
              <Route path="/visa/student" element={<StudentVisaPage />} />
              <Route path="/visa/student/:countrySlug" element={<StudentDestinationPage />} />
              <Route path="/visa/tourist" element={<TouristVisaPage />} />
              <Route path="/visa/tourist/:countrySlug" element={<TouristVisaDetailPage />} />
              <Route path="/visa/business" element={<BusinessFamilyVisaPage mode="business" />} />
              <Route path="/visa/family" element={<BusinessFamilyVisaPage mode="family" />} />

              {/* Travel & Tourism */}
              <Route path="/travel" element={<TravelOverviewPage />} />
              <Route path="/umrah" element={<UmrahPage />} />
              <Route path="/umrah/:packageSlug" element={<UmrahPage />} />
              <Route path="/flight-booking" element={<FlightBookingPage />} />
              <Route path="/tour-packages" element={<TourPackagesPage />} />
              <Route path="/tour-packages/:packageSlug" element={<TourPackagesPage />} />
              <Route path="/destinations" element={<DestinationsPage />} />

              {/* Language Training */}
              <Route path="/language-training" element={<LanguageOverviewPage />} />
              <Route
                path="/language-training/russian"
                element={<LanguageCourseDetailPage slug="russian" />}
              />
              <Route
                path="/language-training/japanese"
                element={<LanguageCourseDetailPage slug="japanese" />}
              />

              {/* Admin CMS */}
              <Route path="/admin" element={<AdminDashboardPage />} />

              {/* Fallback */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <SiteFooter />
        </div>
      </BrowserRouter>
    </CatalogProvider>
  );
}
