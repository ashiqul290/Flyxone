import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { InquiryFormCard } from '../components/InquiryFormCard';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection, PackageCard } from '../components/ReusableCards';
import { useCatalog } from '../context/CatalogContext';
import { TourCategory } from '../data/catalogTypes';
import { IMG_KYOTO } from '../data/seedPartA';

const CATEGORIES: ('All' | TourCategory)[] = [
  'All',
  'Family Tours',
  'Couple Tours',
  'Group Tours',
  'Adventure Tours',
  'International Holidays',
  'Luxury Travel',
];

export function TourPackagesPage() {
  const { packageSlug } = useParams<{ packageSlug?: string }>();
  const { catalog } = useCatalog();
  const [activeCategory, setActiveCategory] = useState<'All' | TourCategory>('All');

  if (packageSlug) {
    const pkg = catalog.tourPackages.find((p) => p.slug === packageSlug);
    if (!pkg) {
      return (
        <section className="py-20 max-w-3xl mx-auto px-4 text-center flex flex-col items-center gap-4">
          <PageMeta title="Tour Package Not Found" description="Tour package not found." />
          <h1 className="font-headline text-[28px] font-bold text-on-surface">
            Tour Package Not Found
          </h1>
          <Link to="/tour-packages" className="px-5 py-2.5 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold">
            View All Tour Packages
          </Link>
        </section>
      );
    }

    return (
      <>
        <PageMeta
          title={pkg.title}
          description={`${pkg.destination} ${pkg.category} (${pkg.duration}): itinerary, accommodation, transportation, inclusions, and booking inquiry.`}
        />
        <PageHero
          kicker={`${pkg.destination} · ${pkg.category} · ${pkg.duration}`}
          title={pkg.title}
          subtitle={pkg.summary}
          imageUrl={pkg.imageUrl}
          imageAlt={pkg.title}
          breadcrumbs={[
            { label: 'Travel & Tourism', to: '/travel' },
            { label: 'Tour Packages', to: '/tour-packages' },
            { label: pkg.title },
          ]}
        />

        <section className="py-16 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-surface-container-low rounded-md border border-outline-variant p-5">
                <div>
                  <span className="text-[12px] font-semibold text-secondary block">Destination</span>
                  <span className="font-body text-[15px] font-semibold text-on-surface">{pkg.destination}</span>
                </div>
                <div>
                  <span className="text-[12px] font-semibold text-secondary block">Duration</span>
                  <span className="font-body text-[15px] font-semibold text-on-surface tabular-nums">{pkg.duration}</span>
                </div>
                <div>
                  <span className="text-[12px] font-semibold text-secondary block">Package Pricing</span>
                  <span className="font-headline text-[22px] font-bold text-primary tabular-nums">{pkg.price}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-md border border-outline-variant p-5 bg-surface">
                  <h2 className="font-headline text-[17px] font-semibold text-on-surface mb-1.5">
                    Accommodation
                  </h2>
                  <p className="font-body text-[14px] text-on-surface-variant">{pkg.accommodation}</p>
                </div>
                <div className="rounded-md border border-outline-variant p-5 bg-surface">
                  <h2 className="font-headline text-[17px] font-semibold text-on-surface mb-1.5">
                    Transportation
                  </h2>
                  <p className="font-body text-[14px] text-on-surface-variant">{pkg.transportation}</p>
                </div>
              </div>

              <div>
                <h2 className="font-headline text-[22px] font-semibold text-on-surface mb-3">
                  Itinerary Overview
                </h2>
                <div className="flex flex-col gap-3">
                  {pkg.itinerary.map((item) => (
                    <div key={item.day} className="rounded-md border border-outline-variant p-4 bg-surface-container-low">
                      <div className="font-mono text-[12px] text-secondary font-semibold">{item.day}</div>
                      <div className="font-headline text-[16px] font-semibold text-on-surface mt-0.5">{item.title}</div>
                      <p className="font-body text-[13px] text-on-surface-variant mt-1">{item.details}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface-container-low rounded-md border border-outline-variant p-5">
                  <h3 className="font-headline text-[18px] font-semibold text-on-surface mb-3">
                    Included Services
                  </h3>
                  <ul className="flex flex-col gap-2 font-body text-[14px] text-on-surface-variant">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-[16px] text-success mt-0.5 shrink-0" aria-hidden="true">
                          check_circle
                        </span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-surface rounded-md border border-outline-variant p-5">
                  <h3 className="font-headline text-[18px] font-semibold text-on-surface mb-3">
                    Excluded Services
                  </h3>
                  <ul className="flex flex-col gap-2 font-body text-[14px] text-on-surface-variant">
                    {pkg.exclusions.map((exc) => (
                      <li key={exc} className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-[16px] text-outline mt-0.5 shrink-0" aria-hidden="true">
                          remove_circle_outline
                        </span>
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <InquiryFormCard
                title={`Book ${pkg.title}`}
                subtitle={`${pkg.destination} · ${pkg.duration} · ${pkg.price}`}
                submitLabel="Submit Tour Booking Inquiry"
                submissionType="tour-booking"
                defaultSubject={pkg.title}
                defaultCountry={pkg.destination}
                extraFieldLabel="Travelers, Target Month & Hotel Preferences"
                extraFieldPlaceholder="Example: 2 adults and 1 child, planning for December 2027, need flights included..."
              />
            </div>
          </div>
        </section>

        <CtaSection />
      </>
    );
  }

  const visible =
    activeCategory === 'All'
      ? catalog.tourPackages
      : catalog.tourPackages.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageMeta
        title="International Tour Packages"
        description="Browse curated Family Tours, Couple Tours, Group Tours, Adventure Tours, International Holidays, and Luxury Travel packages."
      />

      <PageHero
        kicker="International Holidays"
        title="Curated Tour Packages Across the Globe"
        subtitle="Filter by travel style—from family escapes and honeymoon retreats to guided group circuits and luxury rail itineraries."
        imageUrl={IMG_KYOTO}
        imageAlt="Kyoto pagoda in autumn"
        breadcrumbs={[{ label: 'Travel & Tourism', to: '/travel' }, { label: 'Tour Packages' }]}
      />

      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded font-body text-[13px] font-semibold transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visible.map((pkg) => (
              <PackageCard
                key={pkg.slug}
                imageUrl={pkg.imageUrl}
                imageAlt={pkg.title}
                kickerLeft={`${pkg.destination} · ${pkg.category}`}
                kickerRight={pkg.duration}
                title={pkg.title}
                description={pkg.summary}
                priceLabel="Package rate"
                priceValue={pkg.price}
                to={`/tour-packages/${pkg.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
