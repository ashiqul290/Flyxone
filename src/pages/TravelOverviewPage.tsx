import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection, PackageCard, ServiceCard } from '../components/ReusableCards';
import { useCatalog } from '../context/CatalogContext';
import { IMG_DUBAI_RESORT } from '../data/seedPartA';

export function TravelOverviewPage() {
  const { catalog } = useCatalog();

  return (
    <>
      <PageMeta
        title="Travel & Tourism Overview"
        description="Explore Flyxone travel services: Economy, Standard & Premium Umrah packages, international tour itineraries, flight ticket booking, and global destinations."
      />

      <PageHero
        kicker="Travel & Tourism Division"
        title="Curated Global Travel, Umrah & Flight Ticketing"
        subtitle="From spiritual Umrah journeys in Makkah and Madinah to family holidays and multi-city international airfare coordination."
        imageUrl={IMG_DUBAI_RESORT}
        imageAlt="International coastal resort promenade at sunset"
        breadcrumbs={[{ label: 'Travel & Tourism' }]}
      />

      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              icon="mosque"
              title="Umrah Packages"
              description="Economy, Standard, and Premium 5-star Makkah & Madinah itineraries."
              to="/umrah"
              accent
            />
            <ServiceCard
              icon="flight"
              title="Flight Ticket Booking"
              description="One-way, round-trip & multi-city fare quotes from our ticketing desk."
              to="/flight-booking"
            />
            <ServiceCard
              icon="explore"
              title="International Tour Packages"
              description="Family, couple, group, adventure & luxury holidays worldwide."
              to="/tour-packages"
            />
            <ServiceCard
              icon="public"
              title="All Destinations"
              description="Compare visa, study, and leisure options across all Flyxone countries."
              to="/destinations"
            />
          </div>

          <div className="flex flex-col gap-6 pt-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-headline text-[26px] font-bold text-on-surface">
                  Highlighted Journeys
                </h2>
                <p className="font-body text-[14px] text-on-surface-variant">
                  Ready-to-customize travel and Umrah itineraries.
                </p>
              </div>
              <Link to="/tour-packages" className="font-body text-[14px] font-semibold text-secondary">
                All Packages →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {catalog.umrahPackages[2] && (
                <PackageCard
                  imageUrl={catalog.umrahPackages[2].imageUrl}
                  imageAlt={catalog.umrahPackages[2].title}
                  kickerLeft="Umrah · Premium"
                  kickerRight={catalog.umrahPackages[2].duration}
                  title={catalog.umrahPackages[2].title}
                  description={catalog.umrahPackages[2].summary}
                  priceLabel="Starting from"
                  priceValue={catalog.umrahPackages[2].price}
                  to={`/umrah/${catalog.umrahPackages[2].slug}`}
                  accentTone
                />
              )}
              {catalog.tourPackages.slice(0, 2).map((pkg) => (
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
        </div>
      </section>

      <CtaSection />
    </>
  );
}
