import { Link, useParams } from 'react-router-dom';
import { InquiryFormCard } from '../components/InquiryFormCard';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection } from '../components/ReusableCards';
import { SafeImage } from '../components/SafeImage';
import { useCatalog } from '../context/CatalogContext';
import { IMG_SAUDI, IMG_UMRAH } from '../data/seedPartA';

export function UmrahPage() {
  const { packageSlug } = useParams<{ packageSlug?: string }>();
  const { catalog } = useCatalog();

  if (packageSlug) {
    const pkg = catalog.umrahPackages.find((p) => p.slug === packageSlug);
    if (!pkg) {
      return (
        <section className="py-20 max-w-3xl mx-auto px-4 text-center flex flex-col items-center gap-4">
          <PageMeta title="Umrah Package Not Found" description="Umrah package not found." />
          <h1 className="font-headline text-[28px] font-bold text-on-surface">
            Umrah Package Not Found
          </h1>
          <Link to="/umrah" className="px-5 py-2.5 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold">
            View All Umrah Packages
          </Link>
        </section>
      );
    }

    return (
      <>
        <PageMeta
          title={pkg.title}
          description={`${pkg.tier} Umrah package: ${pkg.duration}. Makkah and Madinah hotel details, flights, inclusions, and booking inquiry.`}
        />
        <PageHero
          kicker={`Umrah ${pkg.tier} Tier · ${pkg.duration}`}
          title={pkg.title}
          subtitle={pkg.summary}
          imageUrl={pkg.imageUrl}
          imageAlt={pkg.title}
          breadcrumbs={[
            { label: 'Travel & Tourism', to: '/travel' },
            { label: 'Umrah Packages', to: '/umrah' },
            { label: pkg.tier },
          ]}
        />

        <section className="py-16 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-surface-container-low rounded-md border border-outline-variant p-5">
                <div>
                  <span className="text-[12px] font-semibold text-secondary block">Package Price</span>
                  <span className="font-headline text-[24px] font-bold text-primary tabular-nums">{pkg.price}</span>
                </div>
                <div>
                  <span className="text-[12px] font-semibold text-secondary block">Duration</span>
                  <span className="font-body text-[15px] font-semibold text-on-surface tabular-nums">{pkg.duration}</span>
                </div>
                <div>
                  <span className="text-[12px] font-semibold text-secondary block">Availability</span>
                  <span className="font-body text-[14px] font-semibold text-on-surface">{pkg.availability}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-md border border-outline-variant p-5 bg-surface">
                  <h2 className="font-headline text-[17px] font-semibold text-on-surface mb-1.5">
                    Makkah Hotel
                  </h2>
                  <p className="font-body text-[14px] text-on-surface-variant">{pkg.makkahHotel}</p>
                </div>
                <div className="rounded-md border border-outline-variant p-5 bg-surface">
                  <h2 className="font-headline text-[17px] font-semibold text-on-surface mb-1.5">
                    Madinah Hotel
                  </h2>
                  <p className="font-body text-[14px] text-on-surface-variant">{pkg.madinahHotel}</p>
                </div>
                <div className="rounded-md border border-outline-variant p-5 bg-surface">
                  <h2 className="font-headline text-[17px] font-semibold text-on-surface mb-1.5">
                    Flight Information
                  </h2>
                  <p className="font-body text-[14px] text-on-surface-variant">{pkg.flightInfo}</p>
                </div>
                <div className="rounded-md border border-outline-variant p-5 bg-surface">
                  <h2 className="font-headline text-[17px] font-semibold text-on-surface mb-1.5">
                    Ground Transportation
                  </h2>
                  <p className="font-body text-[14px] text-on-surface-variant">{pkg.transportation}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface-container-low rounded-md border border-outline-variant p-5">
                  <h3 className="font-headline text-[18px] font-semibold text-on-surface mb-3">
                    Package Inclusions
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
                    Package Exclusions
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

              <div>
                <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-3">
                  Day-by-Day Schedule
                </h3>
                <div className="flex flex-col gap-3">
                  {pkg.itinerary.map((step) => (
                    <div key={step.day} className="rounded-md border border-outline-variant p-4 bg-surface-container-low">
                      <div className="font-mono text-[12px] text-secondary font-semibold">{step.day}</div>
                      <div className="font-headline text-[16px] font-semibold text-on-surface mt-0.5">{step.title}</div>
                      <p className="font-body text-[13px] text-on-surface-variant mt-1">{step.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <InquiryFormCard
                title={`Book ${pkg.tier} Umrah Package`}
                subtitle={`Starting from ${pkg.price} · ${pkg.duration}.`}
                submitLabel="Submit Umrah Booking Inquiry"
                submissionType="umrah-booking"
                defaultSubject={pkg.title}
                defaultCountry="Saudi Arabia"
                extraFieldLabel="Number of Pilgrims, Room Preference & Target Month"
                extraFieldPlaceholder="Example: 4 adults (1 family room), planning for Ramadan / Shawwal..."
              />
            </div>
          </div>
        </section>

        <CtaSection />
      </>
    );
  }

  return (
    <>
      <PageMeta
        title="Umrah Packages"
        description="Economy, Standard, and Premium Makkah & Madinah Umrah packages with verified hotel distances, flights, transport, and transparent inclusions."
      />

      <PageHero
        kicker="Umrah Travel Desk"
        title="Makkah & Madinah Umrah Packages"
        subtitle="Coordinated spiritual journeys across Economy, Standard, and Premium 5-star Haram-view tiers with clear hotel distances and dedicated ground assistance."
        imageUrl={IMG_SAUDI}
        imageAlt="Masjid al-Haram in Makkah illuminated at night"
        breadcrumbs={[{ label: 'Travel & Tourism', to: '/travel' }, { label: 'Umrah Packages' }]}
        actions={
          <a
            href="#apply-form"
            className="px-5 py-2.5 rounded bg-accent text-on-accent font-body text-[14px] font-semibold hover:bg-accent-container transition-colors"
          >
            Request Custom Family Umrah
          </a>
        }
      />

      {/* Economy / Standard / Premium Packages */}
      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="max-w-2xl">
            <h2 className="font-headline text-[28px] lg:text-[36px] font-bold text-on-surface">
              Economy, Standard &amp; Premium Umrah Tiers
            </h2>
            <p className="font-body text-[15px] text-on-surface-variant mt-1">
              Pricing and departure availability are maintained transparently by our Umrah operations team.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {catalog.umrahPackages.map((pkg) => (
              <article
                key={pkg.slug}
                className="bg-surface rounded-md border border-outline-variant overflow-hidden flex flex-col justify-between h-full shadow-sm"
              >
                <div>
                  <SafeImage
                    src={pkg.imageUrl}
                    alt={pkg.title}
                    fallbackTitle={pkg.title}
                    fallbackIcon="mosque"
                    className="w-full h-52 object-cover"
                  />
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-semibold text-primary">{pkg.tier} Tier</span>
                      <span className="font-mono text-on-surface-variant tabular-nums">{pkg.duration}</span>
                    </div>
                    <h3 className="font-headline text-[21px] font-semibold text-on-surface">
                      {pkg.title}
                    </h3>
                    <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                      {pkg.summary}
                    </p>

                    <div className="pt-3 border-t border-outline-variant flex flex-col gap-2 text-[12px] text-on-surface-variant">
                      <div><strong className="text-on-surface">Makkah:</strong> {pkg.makkahHotel}</div>
                      <div><strong className="text-on-surface">Madinah:</strong> {pkg.madinahHotel}</div>
                      <div><strong className="text-on-surface">Transport:</strong> {pkg.transportation}</div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[12px] text-on-surface-variant block">{pkg.availability}</span>
                    <span className="font-headline text-[22px] font-bold text-primary tabular-nums">
                      {pkg.price}
                    </span>
                  </div>
                  <Link
                    to={`/umrah/${pkg.slug}`}
                    className="px-4 py-2.5 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors whitespace-nowrap"
                  >
                    Package Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Umrah Overview, Inclusions & Exclusions + Inquiry Form */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="font-headline text-[26px] font-bold text-on-surface">
              Umrah Logistics &amp; Ground Support
            </h2>
            <p className="font-body text-[15px] leading-[25px] text-on-surface-variant">
              Every Flyxone Umrah departure includes complete visa processing, verified hotel
              vouchers in Makkah and Madinah, air-conditioned ground transportation, and Rawdah
              Nusuk permit scheduling guidance.
            </p>

            <div className="rounded-md border border-outline-variant overflow-hidden">
              <SafeImage
                src={IMG_UMRAH}
                alt="Masjid an-Nabawi in Madinah at dawn"
                fallbackTitle="Masjid an-Nabawi"
                className="w-full h-56 object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-surface-container-low rounded-md border border-outline-variant p-4">
                <h3 className="font-headline text-[16px] font-semibold text-on-surface mb-2">
                  Standard Inclusions
                </h3>
                <ul className="text-[13px] text-on-surface-variant flex flex-col gap-1.5">
                  <li>• Umrah Visa &amp; Health Insurance</li>
                  <li>• Makkah &amp; Madinah Hotel Stays</li>
                  <li>• Return International Airfare</li>
                  <li>• Historical Ziyarat Tours</li>
                </ul>
              </div>
              <div className="bg-surface-container-low rounded-md border border-outline-variant p-4">
                <h3 className="font-headline text-[16px] font-semibold text-on-surface mb-2">
                  Optional Customizations
                </h3>
                <ul className="text-[13px] text-on-surface-variant flex flex-col gap-1.5">
                  <li>• Double / Family Private Rooms</li>
                  <li>• Haramain High-Speed Rail Seats</li>
                  <li>• Business Class Airline Upgrades</li>
                  <li>• Extended Madinah / Makkah Nights</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <InquiryFormCard
              title="Umrah Booking Inquiry Form"
              subtitle="Request current group departure dates or a bespoke family Umrah quote."
              submitLabel="Request Umrah Quote"
              submissionType="umrah-booking"
              defaultSubject="Custom Umrah Package Inquiry"
              defaultCountry="Saudi Arabia"
              extraFieldLabel="Preferred Tier, Number of Travelers & Departure Month"
              extraFieldPlaceholder="Example: Standard or Premium Tier, 3 adults & 1 child, departing January 2027..."
            />
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
