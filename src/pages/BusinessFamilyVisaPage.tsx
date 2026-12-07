import { InquiryFormCard } from '../components/InquiryFormCard';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection, FaqAccordion } from '../components/ReusableCards';
import { IMG_OFFICE, IMG_UK } from '../data/seedPartA';

const BUSINESS_DATA = {
  title: 'Business Visa Consultancy',
  kicker: 'Corporate & Trade Travel',
  subtitle:
    'Streamlined visa documentation for founders, executives, buyers, and corporate delegations attending international meetings and trade expos.',
  imageUrl: IMG_OFFICE,
  introduction:
    'International business travel demands clean corporate sponsorship letters, verifiable host invitations, and tight turnaround around exhibition or conference schedules.',
  eligibility: [
    'Active registered company ownership or salaried corporate employment',
    'Official invitation letter from an overseas host company, trade chamber, or event organizer',
    'Clean corporate or personal financial backing covering travel and accommodation',
  ],
  documents: [
    'Valid passport (6+ months validity) and previous business travel visas',
    'Signed host invitation on company letterhead stating dates & purpose',
    'Company Trade License / Certificate of Incorporation & Memorandum',
    'Company & personal 6-month bank statements + tax clearance',
    'Dispatch / introduction letter and confirmed hotel & flight itinerary',
  ],
  procedure: [
    'Review host invitation letter formatting and required embassy specifics',
    'Audit corporate registration, bank statements, and delegation cover letter',
    'Book priority VFS / Embassy biometric appointment',
    'Coordinate corporate airfare & central business district hotel stays',
  ],
  faqs: [
    {
      question: 'Can I work as a salaried employee overseas on a Business Visa?',
      answer: 'No. Business visas are strictly for meetings, trade fairs, contract negotiations, and site visits. Salaried employment requires a dedicated Work Visa.',
    },
    {
      question: 'Can multiple colleagues from the same company apply together?',
      answer: 'Yes. We prepare coordinated corporate delegation files with unified cover letters and itineraries.',
    },
  ],
};

const FAMILY_DATA = {
  title: 'Family Visa Consultancy',
  kicker: 'Family Visit & Dependent Support',
  subtitle:
    'Compassionate, organized visa guidance for visiting relatives abroad, accompanying spouses or children, and parent sponsorship files.',
  imageUrl: IMG_UK,
  introduction:
    'Family visit and dependent applications require careful verification of civil relationship records, host accommodation proofs, and financial maintenance documentation.',
  eligibility: [
    'Verifiable family relationship (spouse, parent, child, or sibling) with the overseas sponsor',
    'Sponsor holding valid legal status (citizen, permanent resident, student, or work permit holder)',
    'Consistent accommodation and financial support documentation',
  ],
  documents: [
    'Valid passports of all family applicants',
    'Sponsor passport/BRP/residence permit copy & signed invitation letter',
    'Marriage certificate, birth certificates, or family register (translated & attested)',
    'Sponsor proof of address (tenancy agreement / mortgage deed) & income',
    'Applicant & sponsor bank statements + travel itinerary',
  ],
  procedure: [
    'Audit civil certificates for translation and Ministry attestation',
    'Format sponsor invitation letter and accommodation declarations',
    'Compile unified family submission pack and schedule biometrics',
    'Arrange family-friendly seating and connecting flight itineraries',
  ],
  faqs: [
    {
      question: 'Do birth and marriage certificates need official translation?',
      answer: 'Yes, if issued in a non-English/non-destination language, embassies require certified translations alongside attested originals.',
    },
    {
      question: 'Can parents apply for a long-stay Super Visa or multi-year visitor visa?',
      answer: 'Depending on the destination (such as Canada, UK, or Australia), eligible parents may apply for multi-year or Super Visa categories when sponsor criteria are met.',
    },
  ],
};

export function BusinessFamilyVisaPage({ mode }: { mode: 'business' | 'family' }) {
  const data = mode === 'business' ? BUSINESS_DATA : FAMILY_DATA;

  return (
    <>
      <PageMeta title={data.title} description={data.subtitle} />

      <PageHero
        kicker={data.kicker}
        title={data.title}
        subtitle={data.subtitle}
        imageUrl={data.imageUrl}
        imageAlt={data.title}
        breadcrumbs={[{ label: 'Visa Services', to: '/visa' }, { label: data.title }]}
      />

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div>
              <h2 className="font-headline text-[24px] font-bold text-on-surface mb-3">
                Service Overview
              </h2>
              <p className="font-body text-[15px] leading-[25px] text-on-surface-variant">
                {data.introduction}
              </p>
            </div>

            <div>
              <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-3">
                Eligibility Information
              </h3>
              <ul className="flex flex-col gap-2.5 bg-surface-container-low rounded-md border border-outline-variant p-5">
                {data.eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-[14px] text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-success mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-3">
                Document Checklist
              </h3>
              <ul className="flex flex-col gap-2.5 rounded-md border border-outline-variant p-5 bg-surface">
                {data.documents.map((doc) => (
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
                {data.procedure.map((step, i) => (
                  <div key={step} className="bg-surface-container-low rounded-md border border-outline-variant p-4 flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-[13px] font-bold tabular-nums shrink-0">
                      {i + 1}
                    </span>
                    <p className="font-body text-[13px] leading-[20px] text-on-surface">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-3">
                Frequently Asked Questions
              </h3>
              <FaqAccordion items={data.faqs} />
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <InquiryFormCard
              title={`Request ${data.title}`}
              subtitle="Share your destination country and background details for a tailored checklist."
              submitLabel="Submit Inquiry"
              submissionType="business-family-visa"
              defaultSubject={data.title}
              extraFieldLabel="Destination Country, Travel Dates & Details"
              extraFieldPlaceholder={
                mode === 'business'
                  ? 'Example: Attending trade fair in Frankfurt, Germany in November 2027...'
                  : 'Example: Visiting daughter in Toronto, Canada for 4 weeks...'
              }
            />
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
