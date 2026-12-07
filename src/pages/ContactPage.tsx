import { InquiryFormCard } from '../components/InquiryFormCard';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { useCatalog } from '../context/CatalogContext';
import { IMG_OFFICE } from '../data/seedPartA';

export function ContactPage() {
  const { catalog } = useCatalog();
  const { company } = catalog;

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Contact Flyxone for international visa consultancy, student admissions, Umrah packages, flight booking, and language course enrollment."
      />

      <PageHero
        kicker="Contact Flyxone"
        title="Connect with Our Travel & Visa Advisors"
        subtitle="Reach our desk by phone, email, WhatsApp, or visit our office for one-on-one documentation and travel guidance."
        imageUrl={IMG_OFFICE}
        imageAlt="Flyxone consultation office"
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <h2 className="font-headline text-[26px] font-bold text-on-surface">
              Office &amp; Direct Channels
            </h2>
            <div className="flex flex-col gap-4">
              {[
                { icon: 'location_on', label: 'Consultancy Office', value: company.officeAddress },
                { icon: 'call', label: 'Phone Line', value: company.phone },
                { icon: 'mail', label: 'Email Address', value: company.email },
                { icon: 'schedule', label: 'Office Hours', value: company.officeHours },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-surface rounded-md border border-outline-variant p-5 flex items-start gap-4"
                >
                  <span className="material-symbols-outlined text-[22px] text-secondary mt-0.5 shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div>
                    <div className="font-body text-[13px] font-semibold text-on-surface-variant">
                      {item.label}
                    </div>
                    <div className="font-body text-[15px] font-semibold text-on-surface mt-0.5">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}

              <a
                href={company.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded bg-success text-on-success font-body text-[14px] font-semibold hover:bg-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>Message Flyxone on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryFormCard
              title="Send a Consultation Request"
              subtitle="Tell us which visa, university, Umrah tier, flight, or language course you are inquiring about."
              submitLabel="Submit Consultation Request"
              submissionType="general-inquiry"
              defaultSubject="General Consultation Inquiry"
              extraFieldLabel="Service / Destination & Message"
              extraFieldPlaceholder="Example: Work Visa for Germany, September 2027 Student Intake in UK, or Standard Umrah for 4 travelers..."
            />
          </div>
        </div>
      </section>
    </>
  );
}
