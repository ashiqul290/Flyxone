import { Link, useParams } from 'react-router-dom';
import { InquiryFormCard } from '../components/InquiryFormCard';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection, FaqAccordion } from '../components/ReusableCards';
import { useCatalog } from '../context/CatalogContext';

export function WorkVisaDetailPage() {
  const { countrySlug } = useParams<{ countrySlug: string }>();
  const { catalog } = useCatalog();
  const country = catalog.workCountries.find((c) => c.slug === countrySlug);

  if (!country) {
    return (
      <section className="py-20 max-w-3xl mx-auto px-4 text-center flex flex-col items-center gap-4">
        <PageMeta title="Country Not Found" description="Work visa destination not found." />
        <h1 className="font-headline text-[28px] font-bold text-on-surface">
          Work Visa Destination Not Found
        </h1>
        <Link
          to="/visa/work"
          className="px-5 py-2.5 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold"
        >
          Back to All Work Visa Countries
        </Link>
      </section>
    );
  }

  return (
    <>
      <PageMeta
        title={`${country.name} Work Visa`}
        description={`Work visa categories, eligibility, required documents, and application procedure for ${country.name}.`}
      />

      <PageHero
        kicker={`${country.flag} ${country.region} · Work Visa Guide`}
        title={`${country.name} Work Visa Consultancy`}
        subtitle={country.summary}
        imageUrl={country.imageUrl}
        imageAlt={country.imageAlt}
        breadcrumbs={[
          { label: 'Visa Services', to: '/visa' },
          { label: 'Work Visa', to: '/visa/work' },
          { label: country.name },
        ]}
        actions={
          <a
            href="#apply-form"
            className="px-5 py-2.5 rounded bg-accent text-on-accent font-body text-[14px] font-semibold hover:bg-accent-container transition-colors"
          >
            Apply for {country.name} Work Visa
          </a>
        }
      />

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Columns: Detailed 11 Sections */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* 1. Introduction */}
            <div>
              <h2 className="font-headline text-[24px] font-bold text-on-surface mb-3">
                1. {country.name} Work Visa Overview
              </h2>
              <p className="font-body text-[15px] leading-[25px] text-on-surface-variant">
                {country.introduction}
              </p>
            </div>

            {/* 2. Categories & 3. Job Sectors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-low rounded-md border border-outline-variant p-5">
                <h3 className="font-headline text-[18px] font-semibold text-on-surface mb-3">
                  2. Work Visa Categories
                </h3>
                <ul className="flex flex-col gap-2 font-body text-[14px] text-on-surface-variant">
                  {country.categories.map((cat) => (
                    <li key={cat} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-[16px] text-secondary mt-0.5 shrink-0" aria-hidden="true">
                        badge
                      </span>
                      <span>{cat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-surface-container-low rounded-md border border-outline-variant p-5">
                <h3 className="font-headline text-[18px] font-semibold text-on-surface mb-3">
                  3. Job Sectors &amp; Opportunities
                </h3>
                <ul className="flex flex-col gap-2 font-body text-[14px] text-on-surface-variant">
                  {country.jobSectors.map((sec) => (
                    <li key={sec} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-[16px] text-secondary mt-0.5 shrink-0" aria-hidden="true">
                        work_outline
                      </span>
                      <span>{sec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 4. General Eligibility */}
            <div>
              <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-3">
                4. General Eligibility Requirements
              </h3>
              <ul className="flex flex-col gap-2.5 bg-surface-container-low rounded-md border border-outline-variant p-5">
                {country.eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-[14px] text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-success mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5, 6, 7: Education, Experience, Language Requirements */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-md border border-outline-variant p-4 bg-surface">
                <div className="font-body text-[13px] font-semibold text-secondary mb-1">
                  5. Educational Requirements
                </div>
                <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                  {country.educationReq}
                </p>
              </div>
              <div className="rounded-md border border-outline-variant p-4 bg-surface">
                <div className="font-body text-[13px] font-semibold text-secondary mb-1">
                  6. Experience Requirements
                </div>
                <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                  {country.experienceReq}
                </p>
              </div>
              <div className="rounded-md border border-outline-variant p-4 bg-surface">
                <div className="font-body text-[13px] font-semibold text-secondary mb-1">
                  7. Language Requirements
                </div>
                <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                  {country.languageReq}
                </p>
              </div>
            </div>

            {/* 8. Required Documents */}
            <div>
              <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-3">
                8. Required Documents Checklist
              </h3>
              <ul className="flex flex-col gap-2.5 rounded-md border border-outline-variant p-5 bg-surface">
                {country.requiredDocuments.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 font-body text-[14px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5 shrink-0" aria-hidden="true">
                      description
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 9. Application Procedure */}
            <div>
              <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-3">
                9. Application Procedure
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {country.applicationProcedure.map((step, i) => (
                  <div key={step} className="bg-surface-container-low rounded-md border border-outline-variant p-4 flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-[13px] font-bold tabular-nums shrink-0">
                      {i + 1}
                    </span>
                    <p className="font-body text-[13px] leading-[20px] text-on-surface">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 10. Important Information */}
            <div className="rounded-md bg-accent-container/40 border border-accent/40 p-5 flex flex-col gap-2">
              <h3 className="font-headline text-[17px] font-semibold text-on-surface">
                10. Important Information &amp; Compliance Notice
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-[13px] text-on-surface-variant">
                {country.importantNotes.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>

            {/* 11. Country FAQs */}
            {country.faqs.length > 0 && (
              <div>
                <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-3">
                  11. Frequently Asked Questions
                </h3>
                <FaqAccordion items={country.faqs} />
              </div>
            )}
          </div>

          {/* Right 5 Columns: 12. Apply Now Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-6">
            <InquiryFormCard
              title={`12. Apply for ${country.name} Work Visa`}
              subtitle={`Request a document review and eligibility consultation for ${country.name}.`}
              submitLabel={`Submit ${country.name} Inquiry`}
              submissionType="work-visa"
              defaultSubject={`${country.name} Work Visa Consultation`}
              defaultCountry={country.name}
              extraFieldLabel="Qualification, Experience & Preferred Visa Category"
              extraFieldPlaceholder={`Example: BSc Engineering, 3 years experience, applying for ${country.categories[0]}`}
            />

            <div className="bg-surface-container-low rounded-md border border-outline-variant p-5 flex flex-col gap-3">
              <div className="font-headline text-[16px] font-semibold text-on-surface">
                Explore Other Work Countries
              </div>
              <div className="flex flex-wrap gap-2">
                {catalog.workCountries
                  .filter((c) => c.slug !== country.slug)
                  .slice(0, 6)
                  .map((other) => (
                    <Link
                      key={other.slug}
                      to={`/visa/work/${other.slug}`}
                      className="px-3 py-1.5 rounded bg-surface border border-outline-variant text-[13px] font-body font-medium hover:border-secondary hover:text-secondary"
                    >
                      {other.flag} {other.name}
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
