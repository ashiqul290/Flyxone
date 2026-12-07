import { FormEvent, useEffect, useState } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { SubmissionRecord } from '../data/catalogTypes';

interface StudentConsultationFormProps {
  defaultCountrySlug?: string;
  preselectedUniversity?: string;
}

export function StudentConsultationForm({
  defaultCountrySlug = 'uk',
  preselectedUniversity = '',
}: StudentConsultationFormProps) {
  const { catalog, submitInquiry } = useCatalog();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredCountry, setPreferredCountry] = useState(defaultCountrySlug);
  const [preferredUniversity, setPreferredUniversity] = useState(preselectedUniversity);
  const [educationLevel, setEducationLevel] = useState('Bachelor’s Degree');
  const [desiredSubject, setDesiredSubject] = useState('');
  const [approximateBudget, setApproximateBudget] = useState('$15,000 – $25,000 / year');
  const [ieltsStatus, setIeltsStatus] = useState('Not Taken Yet');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<SubmissionRecord | null>(null);

  useEffect(() => {
    setPreferredCountry(defaultCountrySlug);
  }, [defaultCountrySlug]);

  useEffect(() => {
    if (preselectedUniversity) {
      setPreferredUniversity(preselectedUniversity);
    }
  }, [preselectedUniversity]);

  const matchingUniversities = catalog.universities.filter(
    (u) => u.countrySlug === preferredCountry
  );
  const countryObj = catalog.studentDestinations.find((c) => c.slug === preferredCountry);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (phone.replace(/[^\d]/g, '').length < 7) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitInquiry({
        type: 'student-consultation',
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        subject: `Student Visa — ${countryObj?.name || preferredCountry}`,
        country: countryObj?.name || preferredCountry,
        details: {
          preferredUniversity: preferredUniversity || 'Open to recommendations',
          educationLevel,
          desiredSubject: desiredSubject.trim() || 'Undecided',
          approximateBudget,
          ieltsStatus,
          message: message.trim(),
        },
      });
      setReceipt(saved);
      setMessage('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit consultation.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="student-consultation-form"
      className="bg-surface rounded-lg border border-outline-variant p-6 sm:p-8 shadow-sm flex flex-col gap-5"
    >
      <div className="border-b border-outline-variant pb-4">
        <h2 className="font-headline text-[22px] font-semibold text-on-surface">
          Student Visa &amp; University Consultation Form
        </h2>
        <p className="font-body text-[14px] text-on-surface-variant mt-1">
          Submit your academic profile to receive university shortlisting, admission timelines, and visa checklists.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[13px] font-semibold text-on-surface">Full Name</span>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Applicant full name"
              className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[13px] font-semibold text-on-surface">Phone Number</span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+880 1711-000000"
              className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[13px] font-semibold text-on-surface">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@domain.com"
              className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[13px] font-semibold text-on-surface">Preferred Country</span>
            <select
              value={preferredCountry}
              onChange={(e) => {
                setPreferredCountry(e.target.value);
                setPreferredUniversity('');
              }}
              className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
            >
              {catalog.studentDestinations.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[13px] font-semibold text-on-surface">Preferred University</span>
            <select
              value={preferredUniversity}
              onChange={(e) => setPreferredUniversity(e.target.value)}
              className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
            >
              <option value="">Open to advisor recommendations</option>
              {matchingUniversities.map((u) => (
                <option key={u.id} value={u.name}>
                  {u.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[13px] font-semibold text-on-surface">Education Level</span>
            <select
              value={educationLevel}
              onChange={(e) => setEducationLevel(e.target.value)}
              className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
            >
              <option>HSC / A-Levels (Applying Bachelor)</option>
              <option>Bachelor’s Degree (Applying Master)</option>
              <option>Master’s Degree (Applying PhD)</option>
              <option>Language School Track</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[13px] font-semibold text-on-surface">Desired Subject</span>
            <input
              type="text"
              value={desiredSubject}
              onChange={(e) => setDesiredSubject(e.target.value)}
              placeholder="e.g. Computer Science, MBA"
              className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[13px] font-semibold text-on-surface">Approximate Budget</span>
            <select
              value={approximateBudget}
              onChange={(e) => setApproximateBudget(e.target.value)}
              className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
            >
              <option>Under $10,000 / year</option>
              <option>$10,000 – $15,000 / year</option>
              <option>$15,000 – $25,000 / year</option>
              <option>$25,000+ / year</option>
              <option>Seeking Scholarship Track</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[13px] font-semibold text-on-surface">IELTS / Language Status</span>
            <select
              value={ieltsStatus}
              onChange={(e) => setIeltsStatus(e.target.value)}
              className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
            >
              <option>Not Taken Yet</option>
              <option>IELTS 6.0 / Equivalent</option>
              <option>IELTS 6.5 / Equivalent</option>
              <option>IELTS 7.0+ / Equivalent</option>
              <option>JLPT N5 / N4 / Russian Prep</option>
              <option>Medium of Instruction (MOI)</option>
            </select>
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-body text-[13px] font-semibold text-on-surface">Message</span>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your GPA/results, target intake month, or scholarship questions..."
            className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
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
          className="self-start inline-flex items-center gap-2 px-6 py-3 rounded bg-secondary text-on-secondary hover:bg-primary transition-colors font-body text-[14px] font-semibold cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            school
          </span>
          <span>{submitting ? 'Submitting...' : 'Apply for Student Visa'}</span>
        </button>
      </form>

      {receipt && (
        <div role="status" className="rounded bg-success-container text-on-success-container p-4 font-body text-[13px]">
          <div className="font-semibold flex items-center justify-between gap-2">
            <span>Student Consultation Logged</span>
            <span className="font-mono tabular-nums">{receipt.id}</span>
          </div>
          <p className="mt-1">
            Thank you, {receipt.fullName}. Our education counselor for {receipt.country} will contact you shortly.
          </p>
        </div>
      )}
    </div>
  );
}
