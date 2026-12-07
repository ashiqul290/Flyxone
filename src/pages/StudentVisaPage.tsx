import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CountryCard, CtaSection } from '../components/ReusableCards';
import { StudentConsultationForm } from '../components/StudentConsultationForm';
import { useCatalog } from '../context/CatalogContext';
import { IMG_CAMPUS } from '../data/seedPartA';

export function StudentVisaPage() {
  const { catalog } = useCatalog();

  return (
    <>
      <PageMeta
        title="Student Visa & International Education"
        description="International education consultancy across 12 study destinations with recognized university listings, admission guidance, scholarship tips, and student visa filing."
      />

      <PageHero
        kicker="International Education Consultancy"
        title="Student Visa & Global University Admissions"
        subtitle="Explore recognized universities, admission timelines, scholarship options, and embassy student visa checklists across 12 premier study destinations."
        imageUrl={IMG_CAMPUS}
        imageAlt="Historic university quadrangle courtyard"
        breadcrumbs={[{ label: 'Visa Services', to: '/visa' }, { label: 'Student Visa' }]}
        actions={
          <a
            href="#student-consultation-form"
            className="px-5 py-2.5 rounded bg-accent text-on-accent font-body text-[14px] font-semibold hover:bg-accent-container transition-colors"
          >
            Apply for Student Visa
          </a>
        }
      />

      {/* A. Study Destinations */}
      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="max-w-2xl">
            <h2 className="font-headline text-[28px] lg:text-[36px] font-bold text-on-surface">
              Study Destinations &amp; University Directories
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-on-surface-variant mt-1">
              Select any country below to explore recognized universities, popular study fields,
              and country-specific student visa steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {catalog.studentDestinations.map((dest) => {
              const uniCount = catalog.universities.filter(
                (u) => u.countrySlug === dest.slug
              ).length;
              return (
                <CountryCard
                  key={dest.slug}
                  name={dest.name}
                  flag={dest.flag}
                  imageUrl={dest.imageUrl}
                  imageAlt={dest.imageAlt}
                  subtitle={dest.summary}
                  tags={[dest.region, `${uniCount} Listed Universities`]}
                  to={`/visa/student/${dest.slug}`}
                  actionLabel="View Universities & Visa"
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* C. Student Visa Information */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="max-w-2xl">
            <h2 className="font-headline text-[28px] lg:text-[34px] font-bold text-on-surface">
              International Education &amp; Visa Guidance
            </h2>
            <p className="font-body text-[15px] text-on-surface-variant mt-1">
              Structured support from course shortlisting through embassy biometrics—without
              fabricated tuition guarantees or unverified admission claims.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: 'fact_check',
                title: 'Admission & University Selection',
                desc: 'Compare public and private institutions based on your GPA, preferred language of instruction, and official entry criteria.',
              },
              {
                icon: 'menu_book',
                title: 'Course Selection & Intakes',
                desc: 'Align Bachelor’s, Master’s, PhD, or foundation tracks with Spring (Jan/Apr) and Fall (Sep/Oct) application deadlines.',
              },
              {
                icon: 'workspace_premium',
                title: 'Scholarship & Tuition Guidance',
                desc: 'Guidance on external scholarships (Chevening, DAAD, MEXT, GKS) and checking exact tuition fees on official university portals.',
              },
              {
                icon: 'translate',
                title: 'IELTS & Language Requirements',
                desc: 'Benchmark planning for IELTS/TOEFL/PTE plus in-house Russian and Japanese Academy training before departure.',
              },
              {
                icon: 'folder_open',
                title: 'General Eligibility & Documents',
                desc: 'Audit academic transcripts, SOPs, sponsor bank solvency, blocked accounts (Germany), or 28-day funds (UK).',
              },
              {
                icon: 'flight_takeoff',
                title: 'Student Visa Filing & Pre-Departure',
                desc: 'Step-by-step preparation for CAS, I-20, COE, eVAL, or Study Permit biometrics plus student flight ticketing.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-surface-container-low rounded-md border border-outline-variant p-6 flex flex-col gap-3"
              >
                <span className="material-symbols-outlined text-[24px] text-secondary" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="font-headline text-[18px] font-semibold text-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-primary text-on-primary p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="font-headline text-[20px] font-semibold">
                Need Russian or Japanese Preparation Before Study?
              </h3>
              <p className="font-body text-[14px] text-on-primary-container mt-1">
                Join our Language Training Academy for JLPT N5–N3 or Beginner-to-Advanced Russian.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/language-training/japanese"
                className="px-4 py-2.5 rounded bg-accent text-on-accent font-body text-[13px] font-semibold"
              >
                Japanese Course
              </Link>
              <Link
                to="/language-training/russian"
                className="px-4 py-2.5 rounded border border-on-primary/30 text-on-primary font-body text-[13px] font-semibold"
              >
                Russian Course
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* D. Student Consultation Form */}
      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <StudentConsultationForm />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
