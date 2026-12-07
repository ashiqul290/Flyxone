import { FormEvent, useState } from 'react';
import { useCatalog } from '../context/CatalogContext';
import { SubmissionRecord, SubmissionType } from '../data/catalogTypes';

interface InquiryFormCardProps {
  title: string;
  subtitle?: string;
  submitLabel?: string;
  submissionType: SubmissionType;
  defaultSubject: string;
  defaultCountry?: string;
  extraFieldLabel?: string;
  extraFieldPlaceholder?: string;
}

export function InquiryFormCard({
  title,
  subtitle = 'Share your details and a dedicated Flyxone consultant will respond within 24 hours.',
  submitLabel = 'Submit Inquiry',
  submissionType,
  defaultSubject,
  defaultCountry,
  extraFieldLabel = 'Preferred Travel / Intake Timeline & Notes',
  extraFieldPlaceholder = 'Share your target travel month, background, or questions...',
}: InquiryFormCardProps) {
  const { submitInquiry } = useCatalog();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<SubmissionRecord | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (phone.replace(/[^\d]/g, '').length < 7) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitInquiry({
        type: submissionType,
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        subject: defaultSubject,
        country: defaultCountry,
        details: notes.trim() ? { notes: notes.trim() } : {},
      });
      setReceipt(saved);
      setFullName('');
      setPhone('');
      setEmail('');
      setNotes('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit request right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="apply-form"
      className="bg-surface rounded-lg border border-outline-variant p-6 sm:p-8 shadow-sm flex flex-col gap-5"
    >
      <div className="border-b border-outline-variant pb-4">
        <h2 className="font-headline text-[22px] leading-[30px] font-semibold text-on-surface">
          {title}
        </h2>
        <p className="font-body text-[14px] leading-[20px] text-on-surface-variant mt-1">
          {subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[14px] font-semibold text-on-surface">Full Name</span>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[15px] text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-[14px] font-semibold text-on-surface">
              Phone / WhatsApp
            </span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+880 1711-000000"
              className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[15px] text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-body text-[14px] font-semibold text-on-surface">
            Email Address
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[15px] text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-body text-[14px] font-semibold text-on-surface">
            {extraFieldLabel}
          </span>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={extraFieldPlaceholder}
            className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[15px] text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
          />
        </label>

        {errorMsg && (
          <div
            role="alert"
            className="rounded bg-error-container text-on-error-container px-3.5 py-2.5 font-body text-[13px] flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              error
            </span>
            <span>{errorMsg}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto self-start inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors duration-150 disabled:opacity-60 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            send
          </span>
          <span>{submitting ? 'Submitting...' : submitLabel}</span>
        </button>
      </form>

      {receipt && (
        <div
          role="status"
          className="rounded bg-success-container text-on-success-container p-4 font-body text-[13px] leading-[20px] flex flex-col gap-1"
        >
          <div className="flex items-center justify-between gap-3 font-semibold">
            <span>Request Received — {receipt.subject}</span>
            <span className="font-mono text-[12px] tabular-nums">{receipt.id}</span>
          </div>
          <p>
            Thank you, {receipt.fullName}. Our specialist team has logged your inquiry and will
            reach out shortly.
          </p>
        </div>
      )}
    </div>
  );
}
