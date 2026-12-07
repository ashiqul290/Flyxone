import { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CountryCard, CtaSection } from '../components/ReusableCards';
import { useCatalog } from '../context/CatalogContext';
import { IMG_THAILAND } from '../data/seedPartA';

export function TouristVisaPage() {
  const { catalog } = useCatalog();
  const [region, setRegion] = useState('All');

  const regions = ['All', ...Array.from(new Set(catalog.touristDestinations.map((d) => d.region)))];
  const visible =
    region === 'All'
      ? catalog.touristDestinations
      : catalog.touristDestinations.filter((d) => d.region === region);

  return (
    <>
      <PageMeta
        title="Tourist Visa & Travel Destinations"
        description="Tourist visa consultancy and popular attractions across 15 destinations including Japan, Thailand, Malaysia, Singapore, UAE, Turkey, Switzerland, France, Italy, UK, Australia, Canada, Maldives, Indonesia, and South Korea."
      />

      <PageHero
        kicker="Tourist Visa & Travel Planning"
        title="Global Tourist Visa Consultancy & Attractions"
        subtitle="Select your travel destination to explore embassy visa requirements, document checklists, travel seasons, and must-visit local landmarks."
        imageUrl={IMG_THAILAND}
        imageAlt="Turquoise bay and limestone cliffs"
        breadcrumbs={[{ label: 'Visa Services', to: '/visa' }, { label: 'Tourist Visa' }]}
      />

      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-headline text-[28px] font-bold text-on-surface">
                15 Popular Travel Destinations
              </h2>
              <p className="font-body text-[14px] text-on-surface-variant mt-1">
                Every destination features tailored visa guidance and local attraction highlights.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {regions.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegion(r)}
                  className={`px-3.5 py-2 rounded font-body text-[13px] font-semibold transition-colors cursor-pointer ${
                    region === r
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visible.map((dest) => (
              <CountryCard
                key={dest.slug}
                name={dest.name}
                flag={dest.flag}
                imageUrl={dest.imageUrl}
                imageAlt={dest.imageAlt}
                subtitle={dest.summary}
                tags={dest.bestPlaces.slice(0, 3)}
                to={`/visa/tourist/${dest.slug}`}
                actionLabel="Explore Visa & Attractions"
              />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
