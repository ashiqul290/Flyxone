import { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CountryCard, CtaSection } from '../components/ReusableCards';
import { useCatalog } from '../context/CatalogContext';
import { IMG_JAPAN } from '../data/seedPartA';

type DestTab = 'tourist' | 'student' | 'work';

export function DestinationsPage() {
  const { catalog } = useCatalog();
  const [tab, setTab] = useState<DestTab>('tourist');

  return (
    <>
      <PageMeta
        title="All Destinations"
        description="Browse all Flyxone destinations across Tourist Visas, Student Admissions & Universities, and Work Visa corridors."
      />

      <PageHero
        kicker="Global Network"
        title="All Flyxone Destinations"
        subtitle="Switch between Tourist, Student, and Work visa corridors to view country-specific checklists, universities, and local attractions."
        imageUrl={IMG_JAPAN}
        imageAlt="Tokyo skyline at dusk"
        breadcrumbs={[{ label: 'Travel & Tourism', to: '/travel' }, { label: 'All Destinations' }]}
      />

      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="inline-flex self-start p-1 rounded-md bg-surface border border-outline-variant">
            {(
              [
                { key: 'tourist', label: `Tourist Destinations (${catalog.touristDestinations.length})` },
                { key: 'student', label: `Study Destinations (${catalog.studentDestinations.length})` },
                { key: 'work', label: `Work Visa Countries (${catalog.workCountries.length})` },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`px-4 py-2 rounded font-body text-[13px] font-semibold transition-colors cursor-pointer ${
                  tab === item.key
                    ? 'bg-secondary text-on-secondary'
                    : 'text-on-surface hover:text-secondary'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab === 'tourist' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {catalog.touristDestinations.map((dest) => (
                <CountryCard
                  key={dest.slug}
                  name={dest.name}
                  flag={dest.flag}
                  imageUrl={dest.imageUrl}
                  imageAlt={dest.imageAlt}
                  subtitle={dest.summary}
                  tags={dest.bestPlaces.slice(0, 3)}
                  to={`/visa/tourist/${dest.slug}`}
                  actionLabel="View Tourist Guide"
                />
              ))}
            </div>
          )}

          {tab === 'student' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {catalog.studentDestinations.map((dest) => (
                <CountryCard
                  key={dest.slug}
                  name={dest.name}
                  flag={dest.flag}
                  imageUrl={dest.imageUrl}
                  imageAlt={dest.imageAlt}
                  subtitle={dest.summary}
                  tags={[dest.region, 'University Listings Included']}
                  to={`/visa/student/${dest.slug}`}
                  actionLabel="View Universities"
                />
              ))}
            </div>
          )}

          {tab === 'work' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {catalog.workCountries.map((dest) => (
                <CountryCard
                  key={dest.slug}
                  name={dest.name}
                  flag={dest.flag}
                  imageUrl={dest.imageUrl}
                  imageAlt={dest.imageAlt}
                  subtitle={dest.summary}
                  tags={dest.categories}
                  to={`/visa/work/${dest.slug}`}
                  actionLabel="View Work Visa"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
