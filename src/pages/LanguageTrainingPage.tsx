import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection } from '../components/ReusableCards';
import { useCatalog } from '../context/CatalogContext';
import { SubmissionRecord } from '../data/catalogTypes';
import { IMG_LANGUAGE } from '../data/seedPartA';

export function LanguageOverviewPage() {
  const { catalog } = useCatalog();

  return (
    <>
      <PageMeta
        title="Language Training Academy"
        description="Structured Russian (A1–B2) and Japanese (Hiragana, Katakana, Kanji & JLPT N5–N3) language courses online and in-person."
      />

      <PageHero
        kicker="Flyxone Language Academy"
        title="Russian & Japanese Language Training"
        subtitle="Build authentic speaking, reading, writing, and exam fluency before departing for university study, work placements, or travel."
        imageUrl={IMG_LANGUAGE}
        imageAlt="Flyxone language academy classroom"
        breadcrumbs={[{ label: 'Language Training' }]}
      />

      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {catalog.languagePrograms.map((prog) => (
            <article
              key={prog.slug}
              className="bg-surface rounded-lg border border-outline-variant p-8 flex flex-col justify-between gap-6 shadow-sm"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-headline text-[24px] font-bold text-on-surface">
                    {prog.title}
                  </h2>
                  <span className="font-mono text-[13px] text-secondary font-semibold">
                    {prog.levels.length} Levels
                  </span>
                </div>
                <p className="font-body text-[14px] font-semibold text-primary">{prog.subtitle}</p>
                <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                  {prog.introduction}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-outline-variant text-[13px]">
                  <div>
                    <span className="text-on-surface-variant block">Duration</span>
                    <span className="font-semibold text-on-surface">{prog.duration}</span>
                  </div>
                  <div>
                    <span className="text-on-surface-variant block">Tuition Fee</span>
                    <span className="font-semibold text-primary tabular-nums">{prog.fee}</span>
                  </div>
                </div>
              </div>

              <Link
                to={`/language-training/${prog.slug}`}
                className="self-start inline-flex items-center gap-2 px-6 py-3 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors"
              >
                <span>Explore Course &amp; Register</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}

export function LanguageCourseDetailPage({ slug }: { slug: 'russian' | 'japanese' }) {
  const { catalog, submitInquiry } = useCatalog();
  const program = catalog.languagePrograms.find((p) => p.slug === slug);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [format, setFormat] = useState<'Online Live' | 'In-Person Campus'>('Online Live');
  const [batchPref, setBatchPref] = useState('Evening Batch (6:30 PM)');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<SubmissionRecord | null>(null);

  useEffect(() => {
    if (program?.levels[0]) {
      setSelectedLevel(`${program.levels[0].code} — ${program.levels[0].name}`);
    }
    setReceipt(null);
    setErrorMsg('');
  }, [slug, program]);

  if (!program) return null;

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (phone.replace(/[^\d]/g, '').length < 7 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please provide a valid phone number and email address.');
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitInquiry({
        type: 'language-registration',
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        subject: `${program.title} — ${selectedLevel}`,
        country: slug === 'japanese' ? 'Japan' : 'Russia',
        details: {
          level: selectedLevel,
          format,
          batchPreference: batchPref,
          notes: notes.trim(),
        },
      });
      setReceipt(saved);
      setNotes('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title={program.title}
        description={`${program.subtitle}. Curriculum, duration, schedule, instructor details, fees, and registration form.`}
      />

      <PageHero
        kicker="Language Training Academy"
        title={program.title}
        subtitle={program.subtitle}
        imageUrl={program.heroImageUrl}
        imageAlt={program.title}
        breadcrumbs={[
          { label: 'Language Training', to: '/language-training' },
          { label: slug === 'russian' ? 'Russian Language' : 'Japanese Language' },
        ]}
        actions={
          <a
            href="#course-registration"
            className="px-5 py-2.5 rounded bg-accent text-on-accent font-body text-[14px] font-semibold hover:bg-accent-container transition-colors"
          >
            Register for Next Batch
          </a>
        }
      />

      {/* Quick Metadata Strip */}
      <section className="bg-surface-container-low border-b border-outline-variant py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <span className="text-[12px] font-semibold text-secondary block">Course Duration</span>
            <span className="font-body text-[15px] font-semibold text-on-surface">{program.duration}</span>
          </div>
          <div>
            <span className="text-[12px] font-semibold text-secondary block">Class Schedule</span>
            <span className="font-body text-[14px] text-on-surface">{program.schedule}</span>
          </div>
          <div>
            <span className="text-[12px] font-semibold text-secondary block">Course Fee</span>
            <span className="font-headline text-[18px] font-bold text-primary tabular-nums">{program.fee}</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Columns: Course Overview, Levels, Core Skills, Curriculum, Instructor */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div>
              <h2 className="font-headline text-[24px] font-bold text-on-surface mb-3">
                Course Introduction
              </h2>
              <p className="font-body text-[15px] leading-[25px] text-on-surface-variant">
                {program.introduction}
              </p>
            </div>

            {/* Levels Breakdown */}
            <div>
              <h2 className="font-headline text-[22px] font-semibold text-on-surface mb-4">
                {slug === 'russian' ? 'Beginner to Advanced Levels (A1–B2)' : 'JLPT Levels (N5, N4 & N3)'}
              </h2>
              <div className="flex flex-col gap-3">
                {program.levels.map((lvl) => (
                  <div
                    key={lvl.code}
                    className="rounded-md border border-outline-variant bg-surface-container-low p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-mono text-[12px] font-semibold text-secondary">
                        {lvl.code} · {lvl.duration}
                      </div>
                      <h3 className="font-headline text-[17px] font-semibold text-on-surface mt-0.5">
                        {lvl.name}
                      </h3>
                      <p className="font-body text-[13px] text-on-surface-variant mt-1">
                        {lvl.focus}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Skills Grid (Alphabet/Kana/Kanji, Grammar, Speaking, Listening, Reading, Writing) */}
            <div>
              <h2 className="font-headline text-[22px] font-semibold text-on-surface mb-4">
                Core Language Skills Covered
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {program.skills.map((skill) => (
                  <div
                    key={skill.title}
                    className="rounded-md border border-outline-variant bg-surface p-5 flex flex-col gap-1.5"
                  >
                    <h3 className="font-headline text-[16px] font-semibold text-on-surface">
                      {skill.title}
                    </h3>
                    <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Curriculum */}
            <div>
              <h2 className="font-headline text-[22px] font-semibold text-on-surface mb-3">
                Structured Course Curriculum
              </h2>
              <ul className="flex flex-col gap-2.5 bg-surface-container-low rounded-md border border-outline-variant p-5">
                {program.curriculumModules.map((mod) => (
                  <li key={mod} className="flex items-start gap-2.5 font-body text-[14px] text-on-surface">
                    <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5 shrink-0" aria-hidden="true">
                      menu_book
                    </span>
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Instructor Information */}
            <div className="rounded-md bg-primary text-on-primary p-6 flex flex-col gap-2">
              <div className="font-mono text-[12px] text-accent">Instructor Profile</div>
              <h3 className="font-headline text-[20px] font-semibold">{program.instructor.name}</h3>
              <div className="font-body text-[13px] text-on-primary-container font-semibold">
                {program.instructor.credentials}
              </div>
              <p className="font-body text-[14px] leading-[22px] text-on-primary-container mt-1">
                {program.instructor.bio}
              </p>
            </div>
          </div>

          {/* Right 5 Columns: Registration Form */}
          <div id="course-registration" className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-surface rounded-lg border border-outline-variant p-6 sm:p-8 shadow-sm flex flex-col gap-5">
              <div className="border-b border-outline-variant pb-4">
                <h2 className="font-headline text-[22px] font-semibold text-on-surface">
                  Course Registration Form
                </h2>
                <p className="font-body text-[13px] text-on-surface-variant mt-1">
                  Reserve your seat for the upcoming {slug === 'russian' ? 'Russian' : 'Japanese'} cohort.
                </p>
              </div>

              <form onSubmit={handleRegister} noValidate className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-[13px] font-semibold text-on-surface">Full Name</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 text-[14px]"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-body text-[13px] font-semibold text-on-surface">Phone / WhatsApp</span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1711-000000"
                      className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 text-[14px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-body text-[13px] font-semibold text-on-surface">Email</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="learner@domain.com"
                      className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 text-[14px]"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-[13px] font-semibold text-on-surface">Select Course Level</span>
                  <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 text-[14px]"
                  >
                    {program.levels.map((lvl) => {
                      const label = `${lvl.code} — ${lvl.name}`;
                      return (
                        <option key={lvl.code} value={label}>
                          {label}
                        </option>
                      );
                    })}
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  {(['Online Live', 'In-Person Campus'] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setFormat(fmt)}
                      className={`py-2.5 px-3 rounded border font-body text-[13px] font-semibold transition-colors cursor-pointer ${
                        format === fmt
                          ? 'bg-secondary text-on-secondary border-secondary'
                          : 'bg-surface border-outline-variant text-on-surface'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-[13px] font-semibold text-on-surface">Batch Schedule Preference</span>
                  <select
                    value={batchPref}
                    onChange={(e) => setBatchPref(e.target.value)}
                    className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 text-[14px]"
                  >
                    <option>Morning Batch (10:00 AM)</option>
                    <option>Evening Batch (6:30 PM)</option>
                    <option>Weekend Intensive Batch</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-[13px] font-semibold text-on-surface">Learning Goal (Optional)</span>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Preparing for Japan April 2027 intake / Russian Medical University..."
                    className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 text-[14px]"
                  />
                </label>

                {errorMsg && (
                  <div role="alert" className="rounded bg-error-container text-on-error-container px-3.5 py-2 text-[13px]">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'Complete Course Registration'}
                </button>
              </form>

              {receipt && (
                <div role="status" className="rounded bg-success-container text-on-success-container p-4 text-[13px]">
                  <div className="font-semibold flex items-center justify-between gap-2">
                    <span>Registration Logged</span>
                    <span className="font-mono tabular-nums">{receipt.id}</span>
                  </div>
                  <p className="mt-1">
                    Thank you, {receipt.fullName}. Our academy coordinator will send your class
                    orientation schedule to {receipt.email}.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
