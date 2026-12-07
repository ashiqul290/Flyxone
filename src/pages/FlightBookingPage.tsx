import { FormEvent, useState } from 'react';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { CtaSection } from '../components/ReusableCards';
import { useCatalog } from '../context/CatalogContext';
import { SubmissionRecord } from '../data/catalogTypes';
import { IMG_HERO } from '../data/seedPartA';

type TripType = 'one-way' | 'round-trip' | 'multi-city';

interface FlightLeg {
  from: string;
  to: string;
  date: string;
}

export function FlightBookingPage() {
  const { submitInquiry } = useCatalog();

  const [tripType, setTripType] = useState<TripType>('round-trip');
  const [departureCity, setDepartureCity] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [departureDate, setDepartureDate] = useState('2027-03-15');
  const [returnDate, setReturnDate] = useState('2027-03-29');
  const [multiLegs, setMultiLegs] = useState<FlightLeg[]>([
    { from: 'Dhaka (DAC)', to: 'Dubai (DXB)', date: '2027-03-15' },
    { from: 'Dubai (DXB)', to: 'London (LHR)', date: '2027-03-20' },
  ]);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [travelClass, setTravelClass] = useState('Economy');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<SubmissionRecord | null>(null);

  const addLeg = () => {
    if (multiLegs.length < 5) {
      setMultiLegs((prev) => [...prev, { from: '', to: '', date: '2027-03-25' }]);
    }
  };

  const updateLeg = (idx: number, field: keyof FlightLeg, value: string) => {
    setMultiLegs((prev) => prev.map((leg, i) => (i === idx ? { ...leg, [field]: value } : leg)));
  };

  const removeLeg = (idx: number) => {
    if (multiLegs.length > 2) {
      setMultiLegs((prev) => prev.filter((_, i) => i !== idx));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (tripType !== 'multi-city' && (!departureCity.trim() || !destinationCity.trim())) {
      setErrorMsg('Please enter both departure city and destination city.');
      return;
    }
    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter passenger/contact full name.');
      return;
    }
    if (phone.replace(/[^\d]/g, '').length < 7 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please provide a valid phone number and email address so our ticketing desk can send fare quotes.');
      return;
    }

    setSubmitting(true);
    try {
      const routeSummary =
        tripType === 'multi-city'
          ? multiLegs.map((l) => `${l.from} → ${l.to} (${l.date})`).join(' | ')
          : `${departureCity.trim()} → ${destinationCity.trim()}`;

      const saved = await submitInquiry({
        type: 'flight-request',
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        subject: `Flight Request (${tripType}): ${routeSummary}`,
        country: destinationCity.trim() || 'Multi-City',
        details: {
          tripType,
          routeSummary,
          departureDate,
          returnDate: tripType === 'round-trip' ? returnDate : 'N/A',
          passengers: `${adults} Adult(s), ${children} Child(ren)`,
          travelClass,
          notes: notes.trim(),
        },
      });
      setReceipt(saved);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit flight request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Flight Ticket Booking"
        description="Request one-way, round-trip, and multi-city international airfares from the Flyxone ticketing desk."
      />

      <PageHero
        kicker="International Air Ticketing"
        title="One-Way, Round-Trip & Multi-City Flight Requests"
        subtitle="Submit your route, travel dates, passenger count, and cabin class. Our ticketing specialists send real-time airline availability and transparent fare options—no fabricated placeholder prices."
        imageUrl={IMG_HERO}
        imageAlt="Commercial aircraft above clouds"
        breadcrumbs={[{ label: 'Travel & Tourism', to: '/travel' }, { label: 'Flight Booking' }]}
      />

      <section className="py-16 lg:py-20 bg-surface-container-low">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="bg-surface rounded-lg border border-outline-variant shadow-sm p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
              <div>
                <h2 className="font-headline text-[24px] font-semibold text-on-surface">
                  Search &amp; Request a Ticket
                </h2>
                <p className="font-body text-[14px] text-on-surface-variant">
                  Live fare quotes prepared by Flyxone air ticketing advisors for visa itineraries or confirmed travel.
                </p>
              </div>

              {/* Trip Type Tabs */}
              <div className="inline-flex p-1 rounded-md bg-surface-container-low border border-outline-variant">
                {(
                  [
                    { key: 'one-way', label: 'One-Way' },
                    { key: 'round-trip', label: 'Round-Trip' },
                    { key: 'multi-city', label: 'Multi-City' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setTripType(tab.key)}
                    className={`px-4 py-2 rounded font-body text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      tripType === tab.key
                        ? 'bg-secondary text-on-secondary'
                        : 'text-on-surface hover:text-secondary'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {tripType !== 'multi-city' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-body text-[13px] font-semibold text-on-surface">
                      Departure City / Airport
                    </span>
                    <input
                      type="text"
                      required
                      value={departureCity}
                      onChange={(e) => setDepartureCity(e.target.value)}
                      placeholder="e.g. Dhaka (DAC)"
                      className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-body text-[13px] font-semibold text-on-surface">
                      Destination City / Airport
                    </span>
                    <input
                      type="text"
                      required
                      value={destinationCity}
                      onChange={(e) => setDestinationCity(e.target.value)}
                      placeholder="e.g. Tokyo (NRT)"
                      className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-body text-[13px] font-semibold text-on-surface">
                      Departure Date
                    </span>
                    <input
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
                    />
                  </label>
                  {tripType === 'round-trip' && (
                    <label className="flex flex-col gap-1.5">
                      <span className="font-body text-[13px] font-semibold text-on-surface">
                        Return Date
                      </span>
                      <input
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
                      />
                    </label>
                  )}
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {multiLegs.map((leg, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end bg-surface-container-low p-3.5 rounded border border-outline-variant"
                    >
                      <label className="sm:col-span-4 flex flex-col gap-1">
                        <span className="font-body text-[12px] font-semibold text-on-surface">
                          Flight {idx + 1} · From
                        </span>
                        <input
                          type="text"
                          value={leg.from}
                          onChange={(e) => updateLeg(idx, 'from', e.target.value)}
                          placeholder="Departure City"
                          className="rounded border border-outline-variant bg-surface px-3 py-2 text-[14px]"
                        />
                      </label>
                      <label className="sm:col-span-4 flex flex-col gap-1">
                        <span className="font-body text-[12px] font-semibold text-on-surface">
                          To
                        </span>
                        <input
                          type="text"
                          value={leg.to}
                          onChange={(e) => updateLeg(idx, 'to', e.target.value)}
                          placeholder="Destination City"
                          className="rounded border border-outline-variant bg-surface px-3 py-2 text-[14px]"
                        />
                      </label>
                      <label className="sm:col-span-3 flex flex-col gap-1">
                        <span className="font-body text-[12px] font-semibold text-on-surface">
                          Date
                        </span>
                        <input
                          type="date"
                          value={leg.date}
                          onChange={(e) => updateLeg(idx, 'date', e.target.value)}
                          className="rounded border border-outline-variant bg-surface px-3 py-2 text-[14px]"
                        />
                      </label>
                      <div className="sm:col-span-1 flex justify-end">
                        {multiLegs.length > 2 && (
                          <button
                            type="button"
                            onClick={() => removeLeg(idx)}
                            aria-label="Remove flight leg"
                            className="p-2 rounded border border-outline-variant text-error hover:bg-error-container cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                              delete
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  {multiLegs.length < 5 && (
                    <button
                      type="button"
                      onClick={addLeg}
                      className="self-start inline-flex items-center gap-1.5 font-body text-[13px] font-semibold text-secondary hover:text-primary cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        add
                      </span>
                      <span>Add Another Flight Segment</span>
                    </button>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-[13px] font-semibold text-on-surface">
                    Adults (12+ yrs)
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={adults}
                    onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                    className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px] tabular-nums"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-[13px] font-semibold text-on-surface">
                    Children / Infants
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={15}
                    value={children}
                    onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                    className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px] tabular-nums"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-[13px] font-semibold text-on-surface">
                    Travel Class
                  </span>
                  <select
                    value={travelClass}
                    onChange={(e) => setTravelClass(e.target.value)}
                    className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
                  >
                    <option>Economy</option>
                    <option>Premium Economy</option>
                    <option>Business Class</option>
                    <option>First Class</option>
                    <option>Student Baggage Fare</option>
                  </select>
                </label>
              </div>

              <div className="pt-4 border-t border-outline-variant grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-[13px] font-semibold text-on-surface">
                    Contact Name
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-[13px] font-semibold text-on-surface">
                    Phone / WhatsApp
                  </span>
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
                  <span className="font-body text-[13px] font-semibold text-on-surface">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-[13px] font-semibold text-on-surface">
                  Preferred Airlines, Baggage or Visa Hold Notes
                </span>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional: direct flight preferred, student extra luggage, or visa itinerary hold..."
                  className="rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-[14px]"
                />
              </label>

              {errorMsg && (
                <div role="alert" className="rounded bg-error-container text-on-error-container px-3.5 py-2.5 font-body text-[13px]">
                  {errorMsg}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    flight_takeoff
                  </span>
                  <span>{submitting ? 'Submitting Request...' : 'Request a Ticket Quote'}</span>
                </button>
                <span className="font-body text-[12px] text-on-surface-variant">
                  Our ticketing desk checks live airline GDS inventory and responds with verified options.
                </span>
              </div>
            </form>

            {receipt && (
              <div role="status" className="rounded bg-success-container text-on-success-container p-4 font-body text-[13px]">
                <div className="font-semibold flex items-center justify-between gap-2">
                  <span>Flight Ticket Request Logged</span>
                  <span className="font-mono tabular-nums">{receipt.id}</span>
                </div>
                <p className="mt-1">
                  {receipt.subject} ({receipt.details.passengers}, {receipt.details.travelClass}). A ticketing specialist will send real-time fare quotes to {receipt.email}.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
