import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection } from '../components/ReusableCards';
import { useCatalog } from '../context/CatalogContext';
import { IMG_OFFICE } from '../data/seedPartA';

export function AboutPage() {
  const { catalog } = useCatalog();
  const { company } = catalog;

  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about Flyxone International Consultancy—our story, mission, vision, core values, advisory team, working process, and commitment to ethical global travel."
      />

      {/* 1. About Flyxone Hero */}
      <PageHero
        kicker="About Flyxone"
        title="Ethical International Travel, Visa & Language Consultancy"
        subtitle={company.tagline + ' — built on transparent documentation, honest eligibility guidance, and dedicated human support.'}
        imageUrl={IMG_OFFICE}
        imageAlt="Flyxone international consultancy office"
        breadcrumbs={[{ label: 'About Us' }]}
        actions={
          <>
            <Link
              to="/visa"
              className="px-5 py-2.5 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary-container transition-colors"
            >
              Explore Our Services
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded border border-on-primary/30 text-on-primary font-body text-[14px] font-semibold hover:bg-primary-container transition-colors"
            >
              Schedule Consultation
            </Link>
          </>
        }
      />

      {/* 2. Company Introduction & Stats */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h2 className="font-headline text-[28px] lg:text-[36px] font-bold tracking-[-0.5px] text-on-surface">
              Company Introduction
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-on-surface-variant">
              {company.story}
            </p>
            <div className="pt-2">
              <h3 className="font-headline text-[22px] font-semibold text-on-surface mb-2">
                Our Story
              </h3>
              <p className="font-body text-[15px] leading-[25px] text-on-surface-variant">
                From helping university applicants verify complex embassy financial rules to
                coordinating multi-generational Umrah groups and training learners in Russian and
                Japanese before departure, Flyxone operates as a unified mobility desk rather than
                a disconnected booking counter.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {company.stats.map((st) => (
              <div
                key={st.label}
                className="bg-surface-container-low rounded-md border border-outline-variant p-5 flex flex-col gap-1.5"
              >
                <span className="font-headline text-[30px] font-bold text-primary tabular-nums">
                  {st.value}
                </span>
                <span className="font-body text-[14px] font-semibold text-on-surface">
                  {st.label}
                </span>
                <span className="font-body text-[12px] leading-[18px] text-on-surface-variant">
                  {st.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 & 5. Mission & Vision */}
      <section className="py-16 lg:py-20 bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-md bg-primary-container p-8 flex flex-col gap-3">
            <span className="material-symbols-outlined text-[28px] text-accent" aria-hidden="true">
              flag
            </span>
            <h2 className="font-headline text-[24px] font-semibold text-on-primary">Our Mission</h2>
            <p className="font-body text-[15px] leading-[24px] text-on-primary-container">
              {company.mission}
            </p>
          </div>

          <div className="rounded-md bg-primary-container p-8 flex flex-col gap-3">
            <span className="material-symbols-outlined text-[28px] text-accent" aria-hidden="true">
              visibility
            </span>
            <h2 className="font-headline text-[24px] font-semibold text-on-primary">Our Vision</h2>
            <p className="font-body text-[15px] leading-[24px] text-on-primary-container">
              {company.vision}
            </p>
          </div>
        </div>
      </section>

      {/* 6. Core Values */}
      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="max-w-2xl">
            <h2 className="font-headline text-[28px] lg:text-[34px] font-bold text-on-surface">
              Our Core Values
            </h2>
            <p className="font-body text-[15px] text-on-surface-variant mt-1">
              Principles guiding every visa checklist, itinerary, and classroom session.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {company.coreValues.map((val, i) => (
              <div
                key={val.title}
                className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-2"
              >
                <span className="font-mono text-[13px] text-secondary tabular-nums">
                  0{i + 1}
                </span>
                <h3 className="font-headline text-[18px] font-semibold text-on-surface">
                  {val.title}
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 & 8. Our Services & Why Choose Flyxone */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="flex flex-col gap-5">
            <h2 className="font-headline text-[28px] font-bold text-on-surface">Our Services</h2>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
              Navigate directly to any specialized division for complete requirements and forms:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: 'Work Visa Consultancy', to: '/visa/work' },
                { label: 'Student Visa & Universities', to: '/visa/student' },
                { label: 'Tourist Visa & Attractions', to: '/visa/tourist' },
                { label: 'Business & Family Visas', to: '/visa/business' },
                { label: 'Umrah Packages', to: '/umrah' },
                { label: 'Flight Ticket Booking', to: '/flight-booking' },
                { label: 'International Tour Packages', to: '/tour-packages' },
                { label: 'Russian & Japanese Academy', to: '/language-training' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="p-3.5 rounded border border-outline-variant bg-surface-container-low hover:border-secondary hover:text-secondary font-body text-[14px] font-semibold flex items-center justify-between transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="font-headline text-[28px] font-bold text-on-surface">
              Why Choose Flyxone?
            </h2>
            <ul className="flex flex-col gap-4">
              {[
                ['Structured Documentation Audits', 'Every embassy file is checked item-by-item before appointment scheduling.'],
                ['Direct Advisor Continuity', 'Speak with named specialists across visa, ticketing, Umrah, and language tracks.'],
                ['Verified Academic & Travel Planning', 'Authentic university listings, realistic hotel distances, and honest travel timelines.'],
                ['Zero Unverified Approval Promises', 'We uphold complete transparency—embassies and universities hold sole decision authority.'],
              ].map(([heading, body]) => (
                <li
                  key={heading}
                  className="p-4 rounded-md border border-outline-variant bg-surface-container-low flex items-start gap-3"
                >
                  <span className="material-symbols-outlined text-[20px] text-secondary mt-0.5 shrink-0" aria-hidden="true">
                    verified
                  </span>
                  <div>
                    <div className="font-headline text-[16px] font-semibold text-on-surface">
                      {heading}
                    </div>
                    <p className="font-body text-[13px] leading-[20px] text-on-surface-variant mt-0.5">
                      {body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Our Professional Team */}
      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="max-w-2xl">
            <h2 className="font-headline text-[28px] lg:text-[34px] font-bold text-on-surface">
              Our Professional Team
            </h2>
            <p className="font-body text-[15px] text-on-surface-variant mt-1">
              Experienced visa advisors, education counselors, travel coordinators, and certified language instructors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {company.team.map((member) => (
              <article
                key={member.name}
                className="bg-surface rounded-md border border-outline-variant p-6 flex flex-col gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-[15px] font-bold">
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-headline text-[17px] font-semibold text-on-surface">
                    {member.name}
                  </h3>
                  <div className="font-body text-[13px] font-semibold text-secondary mt-0.5">
                    {member.role}
                  </div>
                </div>
                <p className="font-body text-[13px] text-on-surface-variant pt-2 border-t border-outline-variant">
                  {member.specialty}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10 & 11. Working Process & Customer Commitment */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-6">
            <h2 className="font-headline text-[28px] lg:text-[34px] font-bold text-on-surface">
              Our Working Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { num: '1', title: 'Initial Assessment', desc: 'Evaluate your travel goal, destination rules, and timeline.' },
                { num: '2', title: 'Checklist & Preparation', desc: 'Organize attested documents, itineraries, or language classes.' },
                { num: '3', title: 'Application & Filing', desc: 'Coordinate embassy appointments, admissions, or travel bookings.' },
                { num: '4', title: 'Departure Readiness', desc: 'Pre-departure orientation, flight confirmation, and ongoing support.' },
              ].map((step) => (
                <div
                  key={step.num}
                  className="bg-surface-container-low rounded-md border border-outline-variant p-5 flex flex-col gap-2"
                >
                  <div className="w-9 h-9 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-headline text-[15px] font-bold tabular-nums">
                    {step.num}
                  </div>
                  <h3 className="font-headline text-[17px] font-semibold text-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-8 flex flex-col gap-3">
            <h2 className="font-headline text-[22px] font-semibold text-on-surface">
              Our Customer Commitment
            </h2>
            <p className="font-body text-[15px] leading-[25px] text-on-surface-variant max-w-4xl">
              {company.commitment}
            </p>
          </div>
        </div>
      </section>

      {/* 12. Contact CTA */}
      <CtaSection
        title="Speak Directly with a Flyxone Advisor"
        subtitle="Visit our office or send your inquiry online to receive a clear, tailored consultation."
        primaryLabel="Contact Our Team"
        primaryTo="/contact"
      />
    </>
  );
}
