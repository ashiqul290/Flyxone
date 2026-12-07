import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection, ServiceCard } from '../components/ReusableCards';
import { useCatalog } from '../context/CatalogContext';
import { IMG_HERO } from '../data/seedPartA';

export function VisaOverviewPage() {
  const { catalog } = useCatalog();

  return (
    <>
      <PageMeta
        title="Visa Services Overview"
        description="Explore Flyxone visa consultancy across Work, Student, Tourist, Business, and Family visa categories."
      />

      <PageHero
        kicker="Visa Consultancy"
        title="Comprehensive Global Visa Consultancy"
        subtitle="Select your visa pathway to inspect country-by-country eligibility, university directories, document checklists, and application procedures."
        imageUrl={IMG_HERO}
        imageAlt="Global aviation and visa pathways"
        breadcrumbs={[{ label: 'Visa Services' }]}
      />

      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="max-w-2xl">
            <h2 className="font-headline text-[28px] lg:text-[36px] font-bold text-on-surface">
              Choose Your Visa Category
            </h2>
            <p className="font-body text-[15px] text-on-surface-variant mt-1">
              Each division maintains up-to-date checklists and dedicated country pages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {catalog.services.map((srv) => (
              <ServiceCard
                key={srv.id}
                icon={srv.icon}
                title={srv.title}
                description={srv.shortDesc}
                to={srv.route}
              />
            ))}
          </div>

          <div className="bg-surface rounded-lg border border-outline-variant p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="font-headline text-[28px] font-bold text-primary tabular-nums">
                {catalog.workCountries.length} Countries
              </div>
              <div className="font-body text-[14px] font-semibold text-secondary mt-0.5">
                Work Visa Corridors
              </div>
              <p className="font-body text-[13px] text-on-surface-variant mt-1">
                Detailed employment categories, education &amp; language criteria, and checklists.
              </p>
              <Link to="/visa/work" className="inline-block mt-3 font-body text-[13px] font-semibold text-secondary hover:underline">
                Browse Work Visas →
              </Link>
            </div>

            <div>
              <div className="font-headline text-[28px] font-bold text-primary tabular-nums">
                {catalog.studentDestinations.length} Destinations
              </div>
              <div className="font-body text-[14px] font-semibold text-secondary mt-0.5">
                Student Visa &amp; Universities
              </div>
              <p className="font-body text-[13px] text-on-surface-variant mt-1">
                Includes {catalog.universities.length}+ recognized universities and full admission guidance.
              </p>
              <Link to="/visa/student" className="inline-block mt-3 font-body text-[13px] font-semibold text-secondary hover:underline">
                Browse Study Destinations →
              </Link>
            </div>

            <div>
              <div className="font-headline text-[28px] font-bold text-primary tabular-nums">
                {catalog.touristDestinations.length} Destinations
              </div>
              <div className="font-body text-[14px] font-semibold text-secondary mt-0.5">
                Tourist Visas &amp; Attractions
              </div>
              <p className="font-body text-[13px] text-on-surface-variant mt-1">
                Includes destination-specific landmarks, best seasons, and travel checklists.
              </p>
              <Link to="/visa/tourist" className="inline-block mt-3 font-body text-[13px] font-semibold text-secondary hover:underline">
                Browse Tourist Visas →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
