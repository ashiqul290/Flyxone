import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { InquiryFormCard } from '../components/InquiryFormCard';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection, FaqAccordion, TouristAttractionCard } from '../components/ReusableCards';
import { SafeImage } from '../components/SafeImage';
import { useCatalog } from '../context/CatalogContext';
import { TouristAttraction } from '../data/catalogTypes';

export function TouristVisaDetailPage() {
  const { countrySlug } = useParams<{ countrySlug: string }>();
  const { catalog } = useCatalog();
  const [selectedAttraction, setSelectedAttraction] = useState<TouristAttraction | null>(null);

  const dest = catalog.touristDestinations.find((c) => c.slug === countrySlug);
  const attractions = catalog.attractions.filter((a) => a.countrySlug === countrySlug);

  if (!dest) {
    return (
      <section className="py-20 max-w-3xl mx-auto px-4 text-center flex flex-col items-center gap-4">
        <PageMeta title="Destination Not Found" description="Tourist destination not found." />
        <h1 className="font-headline text-[28px] font-bold text-on-surface">
          Tourist Destination Not Found
        </h1>
        <Link
          to="/visa/tourist"
          className="px-5 py-2.5 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold"
        >
          Back to Tourist Destinations
        </Link>
      </section>
    );
  }

  return (
    <>
      <PageMeta
        title={`${dest.name} Tourist Visa & Attractions`}
        description={`Tourist visa requirements, documents, travel tips, and top attractions in ${dest.name}.`}
      />

      <PageHero
        kicker={`${dest.flag} ${dest.region} · Tourist Visa & Travel Guide`}
        title={`${dest.name} Tourist Visa & Top Attractions`}
        subtitle={dest.summary}
        imageUrl={dest.imageUrl}
        imageAlt={dest.imageAlt}
        breadcrumbs={[
          { label: 'Visa Services', to: '/visa' },
          { label: 'Tourist Visa', to: '/visa/tourist' },
          { label: dest.name },
        ]}
        actions={
          <a
            href="#apply-form"
            className="px-5 py-2.5 rounded bg-accent text-on-accent font-body text-[14px] font-semibold hover:bg-accent-container transition-colors"
          >
            Apply for {dest.name} Tourist Visa
          </a>
        }
      />

      {/* Travel Snapshot Strip */}
      <section className="bg-surface-container-low border-b border-outline-variant py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <span className="font-body text-[12px] font-semibold text-secondary block">
              Best Season to Visit
            </span>
            <span className="font-body text-[14px] font-semibold text-on-surface">
              {dest.travelInfo.bestSeason}
            </span>
          </div>
          <div>
            <span className="font-body text-[12px] font-semibold text-secondary block">Currency</span>
            <span className="font-body text-[14px] font-semibold text-on-surface">
              {dest.travelInfo.currency}
            </span>
          </div>
          <div>
            <span className="font-body text-[12px] font-semibold text-secondary block">Timezone</span>
            <span className="font-body text-[14px] font-semibold text-on-surface">
              {dest.travelInfo.timezone}
            </span>
          </div>
          <div>
            <span className="font-body text-[12px] font-semibold text-secondary block">
              Entry Note
            </span>
            <span className="font-body text-[13px] text-on-surface-variant">
              {dest.travelInfo.entryNote}
            </span>
          </div>
        </div>
      </section>

      {/* Popular Tourist Attractions (Destination-Specific) */}
      <section className="py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div>
            <h2 className="font-headline text-[28px] lg:text-[34px] font-bold text-on-surface">
              Popular Tourist Attractions in {dest.name}
            </h2>
            <p className="font-body text-[15px] text-on-surface-variant mt-1">
              Curated landmarks and best places to visit across {dest.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {attractions.map((att) => (
              <TouristAttractionCard
                key={att.id}
                attraction={att}
                onExploreMore={(a) => setSelectedAttraction(a)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Tourist Visa Guide & Application Form */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div>
              <h2 className="font-headline text-[24px] font-bold text-on-surface mb-2">
                {dest.name} Introduction &amp; Tourist Visa Overview
              </h2>
              <p className="font-body text-[15px] leading-[25px] text-on-surface-variant mb-3">
                {dest.introduction}
              </p>
              <p className="font-body text-[15px] leading-[25px] text-on-surface-variant">
                {dest.visaOverview}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-low rounded-md border border-outline-variant p-5">
                <h3 className="font-headline text-[18px] font-semibold text-on-surface mb-3">
                  Visa Categories
                </h3>
                <ul className="flex flex-col gap-2 font-body text-[14px] text-on-surface-variant">
                  {dest.visaCategories.map((cat) => (
                    <li key={cat} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-[16px] text-secondary mt-0.5 shrink-0" aria-hidden="true">
                        luggage
                      </span>
                      <span>{cat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-surface-container-low rounded-md border border-outline-variant p-5">
                <h3 className="font-headline text-[18px] font-semibold text-on-surface mb-3">
                  General Eligibility
                </h3>
                <ul className="flex flex-col gap-2 font-body text-[14px] text-on-surface-variant">
                  {dest.eligibility.map((el) => (
                    <li key={el} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-[16px] text-success mt-0.5 shrink-0" aria-hidden="true">
                        check_circle
                      </span>
                      <span>{el}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-3">
                Required Documents
              </h3>
              <ul className="flex flex-col gap-2.5 rounded-md border border-outline-variant p-5 bg-surface">
                {dest.requiredDocuments.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 font-body text-[14px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5 shrink-0" aria-hidden="true">
                      description
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-3">
                Application Procedure
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dest.applicationProcedure.map((step, i) => (
                  <div key={step} className="bg-surface-container-low rounded-md border border-outline-variant p-4 flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-[13px] font-bold tabular-nums shrink-0">
                      {i + 1}
                    </span>
                    <p className="font-body text-[13px] leading-[20px] text-on-surface">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-low rounded-md border border-outline-variant p-5">
                <h3 className="font-headline text-[17px] font-semibold text-on-surface mb-2">
                  Best Places to Visit
                </h3>
                <ul className="flex flex-col gap-1.5 font-body text-[13px] text-on-surface-variant">
                  {dest.bestPlaces.map((place) => (
                    <li key={place}>• {place}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-surface-container-low rounded-md border border-outline-variant p-5">
                <h3 className="font-headline text-[17px] font-semibold text-on-surface mb-2">
                  Travel Tips
                </h3>
                <ul className="flex flex-col gap-1.5 font-body text-[13px] text-on-surface-variant">
                  {dest.travelTips.map((tip) => (
                    <li key={tip}>• {tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            {dest.faqs.length > 0 && (
              <div>
                <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-3">
                  Frequently Asked Questions
                </h3>
                <FaqAccordion items={dest.faqs} />
              </div>
            )}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <InquiryFormCard
              title={`Apply for ${dest.name} Tourist Visa`}
              subtitle={`Get an embassy checklist and custom itinerary guidance for ${dest.name}.`}
              submitLabel={`Apply for ${dest.name} Visa`}
              submissionType="tourist-visa"
              defaultSubject={`${dest.name} Tourist Visa Inquiry`}
              defaultCountry={dest.name}
              extraFieldLabel="Planned Travel Dates, Group Size & Places of Interest"
              extraFieldPlaceholder={`Example: 2 adults traveling to ${dest.bestPlaces[0]} in November 2027...`}
            />
          </div>
        </div>
      </section>

      {/* Attraction Explore Modal */}
      {selectedAttraction && (
        <div
          className="fixed inset-0 z-50 bg-primary/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedAttraction(null);
          }}
        >
          <div className="bg-surface rounded-lg border border-outline-variant shadow-2xl max-w-lg w-full overflow-hidden">
            <SafeImage
              src={selectedAttraction.imageUrl}
              alt={selectedAttraction.name}
              fallbackTitle={selectedAttraction.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-6 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-body text-[12px] font-semibold text-secondary">
                    {selectedAttraction.highlightTag} · {selectedAttraction.location}
                  </div>
                  <h3 className="font-headline text-[22px] font-semibold text-on-surface">
                    {selectedAttraction.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAttraction(null)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                {selectedAttraction.description}
              </p>
              <div className="font-body text-[13px] text-on-surface">
                <span className="font-semibold">Recommended Time: </span>
                <span className="text-on-surface-variant">{selectedAttraction.bestTime}</span>
              </div>
              <div className="flex items-center justify-end gap-3 pt-2 border-t border-outline-variant">
                <a
                  href="#apply-form"
                  onClick={() => setSelectedAttraction(null)}
                  className="px-5 py-2.5 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors"
                >
                  Include in Trip Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <CtaSection />
    </>
  );
}
