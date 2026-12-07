import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection, UniversityCard } from '../components/ReusableCards';
import { StudentConsultationForm } from '../components/StudentConsultationForm';
import { useCatalog } from '../context/CatalogContext';
import { UniversityItem } from '../data/catalogTypes';

export function StudentDestinationPage() {
  const { countrySlug } = useParams<{ countrySlug: string }>();
  const { catalog } = useCatalog();
  const [selectedUniModal, setSelectedUniModal] = useState<UniversityItem | null>(null);
  const [formUni, setFormUni] = useState('');

  const dest = catalog.studentDestinations.find((c) => c.slug === countrySlug);
  const universities = catalog.universities.filter((u) => u.countrySlug === countrySlug);

  if (!dest) {
    return (
      <section className="py-20 max-w-3xl mx-auto px-4 text-center flex flex-col items-center gap-4">
        <PageMeta title="Study Destination Not Found" description="Student destination not found." />
        <h1 className="font-headline text-[28px] font-bold text-on-surface">
          Study Destination Not Found
        </h1>
        <Link
          to="/visa/student"
          className="px-5 py-2.5 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold"
        >
          Back to All Study Destinations
        </Link>
      </section>
    );
  }

  return (
    <>
      <PageMeta
        title={`Study in ${dest.name} — Student Visa & Universities`}
        description={`Explore recognized universities in ${dest.name}, admission guidelines, scholarships, language rules, and student visa steps.`}
      />

      <PageHero
        kicker={`${dest.flag} ${dest.region} · Study Destination`}
        title={`Study in ${dest.name} — Universities & Student Visa`}
        subtitle={dest.summary}
        imageUrl={dest.imageUrl}
        imageAlt={dest.imageAlt}
        breadcrumbs={[
          { label: 'Visa Services', to: '/visa' },
          { label: 'Student Visa', to: '/visa/student' },
          { label: dest.name },
        ]}
        actions={
          <a
            href="#student-consultation-form"
            className="px-5 py-2.5 rounded bg-accent text-on-accent font-body text-[14px] font-semibold hover:bg-accent-container transition-colors"
          >
            Apply to {dest.name} Universities
          </a>
        }
      />

      {/* Recognized Universities */}
      <section className="py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-[28px] lg:text-[34px] font-bold text-on-surface">
                Recognized Universities in {dest.name}
              </h2>
              <p className="font-body text-[15px] text-on-surface-variant mt-1">
                Verified official institution links and popular study fields. Visit official
                university sites for current annual tuition and admission rules.
              </p>
            </div>
            <span className="font-mono text-[13px] text-secondary tabular-nums">
              {universities.length} Listed Institutions
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {universities.map((uni) => (
              <UniversityCard
                key={uni.id}
                university={uni}
                onViewDetails={(u) => setSelectedUniModal(u)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Country Student Visa & Admission Information */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div>
              <h2 className="font-headline text-[24px] font-bold text-on-surface mb-2">
                Why Study in {dest.name}?
              </h2>
              <p className="font-body text-[15px] leading-[25px] text-on-surface-variant">
                {dest.introduction}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-md border border-outline-variant bg-surface-container-low p-5">
                <h3 className="font-headline text-[17px] font-semibold text-on-surface mb-2">
                  Admission &amp; Intakes
                </h3>
                <p className="font-body text-[13px] leading-[21px] text-on-surface-variant">
                  {dest.admissionGuidance}
                </p>
              </div>
              <div className="rounded-md border border-outline-variant bg-surface-container-low p-5">
                <h3 className="font-headline text-[17px] font-semibold text-on-surface mb-2">
                  Scholarships &amp; Financial Aid
                </h3>
                <p className="font-body text-[13px] leading-[21px] text-on-surface-variant">
                  {dest.scholarshipInfo}
                </p>
              </div>
              <div className="rounded-md border border-outline-variant bg-surface-container-low p-5">
                <h3 className="font-headline text-[17px] font-semibold text-on-surface mb-2">
                  Tuition Fee Guidance
                </h3>
                <p className="font-body text-[13px] leading-[21px] text-on-surface-variant">
                  {dest.tuitionGuidance}
                </p>
              </div>
              <div className="rounded-md border border-outline-variant bg-surface-container-low p-5">
                <h3 className="font-headline text-[17px] font-semibold text-on-surface mb-2">
                  IELTS &amp; Language Requirements
                </h3>
                <p className="font-body text-[13px] leading-[21px] text-on-surface-variant">
                  {dest.languageRequirements}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-headline text-[20px] font-semibold text-on-surface mb-3">
                Student Visa Application Steps
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dest.visaProcessSteps.map((step, i) => (
                  <div
                    key={step}
                    className="bg-surface-container-low rounded-md border border-outline-variant p-4 flex items-start gap-3"
                  >
                    <span className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline text-[13px] font-bold tabular-nums shrink-0">
                      {i + 1}
                    </span>
                    <p className="font-body text-[13px] leading-[20px] text-on-surface">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface-container-low rounded-md border border-outline-variant p-6">
              <h3 className="font-headline text-[19px] font-semibold text-on-surface mb-3">
                General Eligibility
              </h3>
              <ul className="flex flex-col gap-2 font-body text-[13px] text-on-surface-variant">
                {dest.generalEligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[16px] text-success mt-0.5 shrink-0" aria-hidden="true">
                      check_circle
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface rounded-md border border-outline-variant p-6">
              <h3 className="font-headline text-[19px] font-semibold text-on-surface mb-3">
                Required Documents
              </h3>
              <ul className="flex flex-col gap-2 font-body text-[13px] text-on-surface-variant">
                {dest.requiredDocuments.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[16px] text-secondary mt-0.5 shrink-0" aria-hidden="true">
                      description
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form pre-set to Country */}
      <section className="py-16 bg-surface-container-low">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <StudentConsultationForm
            defaultCountrySlug={dest.slug}
            preselectedUniversity={formUni}
          />
        </div>
      </section>

      {/* University Detail Modal */}
      {selectedUniModal && (
        <div
          className="fixed inset-0 z-50 bg-primary/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedUniModal(null);
          }}
        >
          <div className="bg-surface rounded-lg border border-outline-variant shadow-2xl max-w-lg w-full p-6 sm:p-8 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
              <div>
                <div className="font-mono text-[12px] text-secondary">
                  {selectedUniModal.shortCode} · {selectedUniModal.location}
                </div>
                <h3 className="font-headline text-[22px] font-semibold text-on-surface mt-0.5">
                  {selectedUniModal.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUniModal(null)}
                aria-label="Close details"
                className="w-9 h-9 rounded border border-outline-variant flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
              {selectedUniModal.overview}
            </p>

            <div className="bg-surface-container-low rounded-md border border-outline-variant p-4 flex flex-col gap-2 text-[13px]">
              <div>
                <span className="font-semibold text-on-surface">Popular Fields: </span>
                <span className="text-on-surface-variant">
                  {selectedUniModal.popularFields.join(', ')}
                </span>
              </div>
              <div>
                <span className="font-semibold text-on-surface">Main Intakes: </span>
                <span className="text-on-surface-variant">{selectedUniModal.intakeSeasons}</span>
              </div>
              <div>
                <span className="font-semibold text-on-surface">Consultancy Note: </span>
                <span className="text-on-surface-variant">{selectedUniModal.studyNote}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <a
                href={selectedUniModal.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-secondary hover:underline"
              >
                <span>Visit Official Website</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>

              <a
                href="#student-consultation-form"
                onClick={() => {
                  setFormUni(selectedUniModal.name);
                  setSelectedUniModal(null);
                }}
                className="px-5 py-2.5 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors"
              >
                Inquire About Admission
              </a>
            </div>
          </div>
        </div>
      )}

      <CtaSection />
    </>
  );
}
