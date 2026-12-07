import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection } from '../components/ReusableCards';
import { SafeImage } from '../components/SafeImage';
import { useCatalog } from '../context/CatalogContext';
import { IMG_GERMANY } from '../data/seedPartA';

export function WorkVisaPage() {
  const { catalog } = useCatalog();
  const [regionFilter, setRegionFilter] = useState('All');

  const regions = ['All', ...Array.from(new Set(catalog.workCountries.map((c) => c.region)))];
  const filtered =
    regionFilter === 'All'
      ? catalog.workCountries
      : catalog.workCountries.filter((c) => c.region === regionFilter);

  return (
    <>
      <PageMeta
        title="Work Visa Consultancy"
        description="Country-wise work visa consultancy across Japan, Russia, Germany, Australia, Canada, UK, Malaysia, UAE, Saudi Arabia, South Korea, Romania, Poland, and Italy."
      />

      <PageHero
        kicker="Work Visa Consultancy"
        title="International Work Visa Corridors & Documentation"
        subtitle="Explore verified employment visa pathways across 13 countries. Each destination page outlines official categories, eligibility standards, required documents, and application steps."
        imageUrl={IMG_GERMANY}
        imageAlt="International business district and work destinations"
        breadcrumbs={[{ label: 'Visa Services', to: '/visa' }, { label: 'Work Visa' }]}
      />

      {/* A. Introduction */}
      <section className="py-12 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex flex-col gap-3">
            <h2 className="font-headline text-[26px] font-bold text-on-surface">
              Transparent Work Visa Guidance
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
              International employment visas require strict alignment between your employer
              sponsorship, attested qualifications, language readiness, and embassy compliance.
              Flyxone never fabricates job quotas or salaries—instead, we guide applicants with
              accurate checklists and pre-departure preparation.
            </p>
          </div>
          <div className="lg:col-span-4 bg-surface-container-low rounded-md border border-outline-variant p-5">
            <div className="font-body text-[13px] font-semibold text-secondary">
              Available Countries
            </div>
            <div className="font-headline text-[28px] font-bold text-primary tabular-nums mt-0.5">
              {catalog.workCountries.length} Countries
            </div>
            <p className="font-body text-[12px] text-on-surface-variant mt-1">
              Click any country below to open its full requirements and application form.
            </p>
          </div>
        </div>
      </section>

      {/* B. Countries Available */}
      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-headline text-[28px] font-bold text-on-surface">
              Work Visa Destinations
            </h2>
            <div className="flex flex-wrap gap-2">
              {regions.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegionFilter(r)}
                  className={`px-3.5 py-2 rounded font-body text-[13px] font-semibold transition-colors cursor-pointer ${
                    regionFilter === r
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filtered.map((country) => (
              <article
                key={country.slug}
                className="bg-surface rounded-md border border-outline-variant overflow-hidden flex flex-col justify-between h-full shadow-sm"
              >
                <div>
                  <SafeImage
                    src={country.imageUrl}
                    alt={country.imageAlt}
                    fallbackTitle={country.name}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline text-[20px] font-semibold text-on-surface flex items-center gap-2">
                        <span aria-hidden="true">{country.flag}</span>
                        <span>{country.name}</span>
                      </h3>
                      <span className="font-mono text-[12px] text-on-surface-variant">
                        {country.region}
                      </span>
                    </div>

                    <div className="text-[12px] font-body text-secondary font-semibold">
                      {country.categories.join(' · ')}
                    </div>

                    <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                      {country.summary}
                    </p>

                    <div className="pt-2 border-t border-outline-variant text-[12px] text-on-surface-variant flex flex-col gap-1">
                      <div>
                        <span className="font-semibold text-on-surface">Eligibility: </span>
                        {country.eligibility[0]}
                      </div>
                      <div>
                        <span className="font-semibold text-on-surface">Key Document: </span>
                        {country.requiredDocuments[1] || country.requiredDocuments[0]}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-outline-variant">
                  <Link
                    to={`/visa/work/${country.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors"
                  >
                    <span>Learn More</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
