import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { CtaSection, FaqAccordion, PackageCard, ServiceCard } from '../components/ReusableCards';
import { SafeImage } from '../components/SafeImage';
import { useCatalog } from '../context/CatalogContext';
import { SubmissionRecord } from '../data/catalogTypes';
import { IMG_HERO } from '../data/seedPartA';

const SERVICE_QUICK_LINKS = [
  { icon: 'work', title: 'Work Visa Consultancy', description: 'Employment visa documentation across 13 international corridors.', to: '/visa/work', accent: false },
  { icon: 'school', title: 'Student Visa Consultancy', description: 'University selection, admissions & student visa across 12 destinations.', to: '/visa/student', accent: false },
  { icon: 'luggage', title: 'Tourist Visa Consultancy', description: 'Itineraries, embassy checklists & attraction guides for 15 countries.', to: '/visa/tourist', accent: false },
  { icon: 'business_center', title: 'Business Visa Consultancy', description: 'Corporate delegations, trade fairs & invitation documentation.', to: '/visa/business', accent: false },
  { icon: 'family_restroom', title: 'Family Visa Consultancy', description: 'Family visit, dependent accompaniment & sponsorship guidance.', to: '/visa/family', accent: false },
  { icon: 'mosque', title: 'Umrah Packages', description: 'Economy, Standard & Premium Makkah & Madinah arrangements.', to: '/umrah', accent: true },
  { icon: 'flight', title: 'International Flight Booking', description: 'One-way, round-trip & multi-city ticketing desk requests.', to: '/flight-booking', accent: false },
  { icon: 'explore', title: 'International Tour Packages', description: 'Family, couple, group, adventure & luxury holiday itineraries.', to: '/tour-packages', accent: false },
  { icon: 'translate', title: 'Russian Language Training', description: 'Beginner A1 to Advanced B2 proficiency & TORFL readiness.', to: '/language-training/russian', accent: false },
  { icon: 'menu_book', title: 'Japanese Language Training', description: 'Hiragana, Katakana, Kanji & JLPT N5–N3 certification.', to: '/language-training/japanese', accent: false },
];

export function HomePage() {
  const { catalog, submitInquiry } = useCatalog();

  const [service, setService] = useState('Work Visa Consultancy');
  const [destination, setDestination] = useState('Japan');
  const [travelMonth, setTravelMonth] = useState('2027-03');
  const [contactInput, setContactInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [logged, setLogged] = useState<SubmissionRecord | null>(null);

  const handleQuickSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const trimmed = contactInput.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const digits = trimmed.replace(/[^\d]/g, '');

    if (!isEmail && digits.length < 7) {
      setErrorMsg('Please enter a valid email address or phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitInquiry({
        type: 'general-inquiry',
        fullName: isEmail ? trimmed.split('@')[0] : 'Quick Inquiry Visitor',
        phone: isEmail ? '' : trimmed,
        email: isEmail ? trimmed : '',
        subject: `${service} — ${destination}`,
        country: destination,
        details: { travelMonth },
      });
      setLogged(saved);
      setContactInput('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not log inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Your Gateway to the World"
        description="Flyxone is your trusted partner for international travel, visa consultancy, student admissions, Umrah packages, flight booking, and Russian & Japanese language training."
      />

      {/* Hero Section */}
      <section className="relative bg-primary text-on-primary overflow-hidden">
        <SafeImage
          src={IMG_HERO}
          alt="Commercial aircraft wing soaring over golden clouds at dusk toward an international city skyline"
          fallbackTitle="Flyxone International Travel"
          fallbackIcon="flight_takeoff"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-primary/80" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 self-start text-accent">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  flight_takeoff
                </span>
                <span className="font-mono text-[13px] tracking-wide">
                  Flyxone International Consultancy
                </span>
              </div>

              <h1 className="font-headline text-[34px] leading-[40px] lg:text-[52px] lg:leading-[60px] tracking-[-0.5px] lg:tracking-[-1px] font-bold text-on-primary text-balance">
                Your Journey to the World Starts with Flyxone
              </h1>

              <p className="font-body text-[17px] lg:text-[18px] leading-[28px] text-on-primary-container max-w-prose text-pretty">
                Your trusted partner for international travel, visa consultancy, immigration
                assistance, education opportunities and language training.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/visa"
                  className="inline-flex items-center justify-center px-5 py-3 rounded bg-secondary text-on-secondary hover:bg-primary-container transition-colors font-body text-[14px] font-semibold whitespace-nowrap"
                >
                  Explore Visa Services
                </Link>
                <Link
                  to="/travel"
                  className="inline-flex items-center justify-center px-5 py-3 rounded bg-accent text-on-accent hover:bg-accent-container transition-colors font-body text-[14px] font-semibold whitespace-nowrap"
                >
                  Explore Travel &amp; Umrah
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-5 py-3 rounded border border-on-primary/30 text-on-primary hover:bg-primary-container transition-colors font-body text-[14px] font-semibold whitespace-nowrap"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Quick Consultation Panel */}
            <div className="lg:col-span-5">
              <div className="bg-surface text-on-surface rounded-lg border border-outline-variant shadow-xl p-6 sm:p-8 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-4">
                  <div>
                    <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
                      Plan Your Global Journey
                    </h2>
                    <p className="font-body text-[13px] text-on-surface-variant">
                      Submit your travel, visa, flight, or course inquiry
                    </p>
                  </div>
                  <span
                    className="material-symbols-outlined text-[24px] text-secondary shrink-0"
                    aria-hidden="true"
                  >
                    travel_explore
                  </span>
                </div>

                <form onSubmit={handleQuickSubmit} noValidate className="flex flex-col gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-body text-[14px] font-semibold text-on-surface">
                      Service Category
                    </span>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[15px] text-on-surface focus:outline-none focus:border-secondary"
                    >
                      <option value="Work Visa Consultancy">Work Visa Consultancy</option>
                      <option value="Student Visa Consultancy">Student Visa Consultancy</option>
                      <option value="Tourist Visa Consultancy">Tourist Visa Consultancy</option>
                      <option value="Umrah Packages">Umrah Packages</option>
                      <option value="Flight Ticket Booking">Flight Ticket Booking</option>
                      <option value="International Tour Packages">International Tour Packages</option>
                      <option value="Language Training">Language Training (Russian / Japanese)</option>
                    </select>
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-body text-[14px] font-semibold text-on-surface">
                        Preferred Destination
                      </span>
                      <select
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[15px] text-on-surface focus:outline-none focus:border-secondary"
                      >
                        {['Japan', 'Russia', 'Germany', 'Australia', 'Canada', 'United Kingdom', 'Malaysia', 'Saudi Arabia', 'United Arab Emirates', 'South Korea'].map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-body text-[14px] font-semibold text-on-surface">
                        Target Travel Month
                      </span>
                      <input
                        type="month"
                        value={travelMonth}
                        onChange={(e) => setTravelMonth(e.target.value)}
                        className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[15px] text-on-surface focus:outline-none focus:border-secondary"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-body text-[14px] font-semibold text-on-surface">
                      Your Phone or Email
                    </span>
                    <input
                      type="text"
                      required
                      value={contactInput}
                      onChange={(e) => setContactInput(e.target.value)}
                      placeholder="e.g. +880 1711-000482 or name@domain.com"
                      className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[15px] text-on-surface focus:outline-none focus:border-secondary"
                    />
                  </label>

                  {errorMsg && (
                    <div role="alert" className="rounded bg-error-container text-on-error-container px-3.5 py-2 font-body text-[13px]">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-secondary text-on-secondary hover:bg-primary transition-colors font-body text-[14px] font-semibold cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      send
                    </span>
                    <span>{submitting ? 'Submitting...' : 'Request Free Consultation'}</span>
                  </button>
                </form>

                {logged && (
                  <div role="status" className="rounded bg-success-container text-on-success-container p-3.5 font-body text-[13px]">
                    <div className="font-semibold flex items-center justify-between gap-2">
                      <span>Consultation Logged</span>
                      <span className="font-mono tabular-nums">{logged.id}</span>
                    </div>
                    <p className="mt-0.5">
                      {logged.subject} ({travelMonth}) received. A Flyxone advisor will follow up shortly.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Service Pathways (links directly to dedicated pages) */}
      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-[28px] lg:text-[36px] font-bold tracking-[-0.5px] text-on-surface">
                Our Specialized Services
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                Explore dedicated guidance portals across visa consultancy, international holidays, Umrah arrangements, air ticketing, and language academies.
              </p>
            </div>
            <Link
              to="/visa"
              className="inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-secondary hover:text-primary"
            >
              <span>View All Visa Pathways</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {SERVICE_QUICK_LINKS.map((item) => (
              <ServiceCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
                to={item.to}
                accent={item.accent}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations Preview */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-[28px] lg:text-[36px] font-bold tracking-[-0.5px] text-on-surface">
                Popular Destinations
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                Select a destination to view dedicated tourist attractions, work pathways, or university listings.
              </p>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-secondary hover:text-primary"
            >
              <span>Browse All Destinations</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
            {catalog.touristDestinations.slice(0, 10).map((dest) => (
              <article
                key={dest.slug}
                className="bg-surface rounded-md border border-outline-variant overflow-hidden flex flex-col justify-between h-full shadow-sm hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div>
                  <SafeImage
                    src={dest.imageUrl}
                    alt={dest.imageAlt}
                    fallbackTitle={dest.name}
                    className="w-full h-36 object-cover"
                  />
                  <div className="p-4 flex flex-col gap-1.5">
                    <h3 className="font-headline text-[16px] font-semibold text-on-surface flex items-center gap-1.5">
                      <span aria-hidden="true">{dest.flag}</span>
                      <span>{dest.name}</span>
                    </h3>
                    <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                      {dest.region} · {dest.bestPlaces.slice(0, 2).join(', ')}
                    </p>
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <Link
                    to={`/visa/tourist/${dest.slug}`}
                    className="block text-center w-full py-2 px-3 rounded border border-outline-variant text-on-surface font-body text-[14px] font-semibold hover:bg-surface-container-low transition-colors"
                  >
                    Explore Destination
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages Preview */}
      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-[28px] lg:text-[36px] font-bold tracking-[-0.5px] text-on-surface">
                Featured Umrah &amp; Tour Packages
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                Explore complete Umrah tiers and international tour itineraries on our dedicated travel pages.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/umrah" className="font-body text-[14px] font-semibold text-secondary hover:text-primary">
                All Umrah Tiers
              </Link>
              <Link to="/tour-packages" className="font-body text-[14px] font-semibold text-secondary hover:text-primary">
                All Tour Packages
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {catalog.umrahPackages[2] && (
              <PackageCard
                imageUrl={catalog.umrahPackages[2].imageUrl}
                imageAlt={catalog.umrahPackages[2].title}
                kickerLeft="Saudi Arabia · Umrah"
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
      </section>

      {/* Language Academy Preview */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-[28px] lg:text-[36px] font-bold tracking-[-0.5px] text-on-surface">
                Language Training Academy
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                Dedicated Russian and Japanese certification tracks preparing students and workers for life abroad.
              </p>
            </div>
            <Link
              to="/language-training"
              className="inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-secondary hover:text-primary"
            >
              <span>Explore Academy</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {catalog.languagePrograms.map((prog) => (
              <article
                key={prog.slug}
                className="bg-surface-container-low rounded-md border border-outline-variant p-8 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-headline text-[24px] font-semibold text-on-surface">
                      {prog.title}
                    </h3>
                    <span className="font-mono text-[13px] font-medium text-secondary whitespace-nowrap">
                      {prog.levels.length} Levels
                    </span>
                  </div>
                  <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                    {prog.introduction}
                  </p>
                </div>

                <Link
                  to={`/language-training/${prog.slug}`}
                  className="self-start inline-flex items-center gap-2 px-6 py-3 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors"
                >
                  <span>View Curriculum &amp; Enroll</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quick FAQ & CTA */}
      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-[28px] lg:text-[34px] font-bold text-on-surface">
                Common Questions
              </h2>
              <p className="font-body text-[15px] text-on-surface-variant mt-1">
                Key answers on consultancy compliance, Umrah tiers, and flight requests.
              </p>
            </div>
            <Link to="/faq" className="font-body text-[14px] font-semibold text-secondary hover:text-primary">
              Full FAQ Center →
            </Link>
          </div>

          <FaqAccordion
            items={[
              {
                question: 'Does Flyxone guarantee visa approval or university admission?',
                answer:
                  'No. Final visa, immigration, employment, and admission decisions rest solely with official government authorities and institutions. Flyxone provides thorough documentation guidance and honest consultation.',
              },
              {
                question: 'How does flight ticket booking work on Flyxone?',
                answer:
                  'Submit your departure city, destination, travel dates, and cabin class on our Flight Booking page. Our ticketing desk prepares real-time fare options for your confirmation.',
              },
              {
                question: 'How can I explore specific Work, Student, or Tourist Visa countries?',
                answer:
                  'Every country under Work Visa (13 countries), Student Visa (12 destinations + university lists), and Tourist Visa (15 destinations + attractions) has its own dedicated page accessible from the top navigation.',
              },
            ]}
          />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
