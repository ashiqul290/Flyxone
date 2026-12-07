import { FormEvent, useCallback, useEffect, useState } from 'react';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { useCatalog } from '../context/CatalogContext';
import {
  FlyxoneCatalog,
  SubmissionRecord,
  TouristAttraction,
  TourPackage,
  UniversityItem,
  WorkVisaCountry,
} from '../data/catalogTypes';
import { IMG_GERMANY, IMG_OFFICE } from '../data/seedPartA';

type AdminTab =
  | 'submissions'
  | 'countries'
  | 'universities'
  | 'packages'
  | 'courses'
  | 'company';

export function AdminDashboardPage() {
  const { catalog, adminToken, setAdminToken, refreshCatalog } = useCatalog();

  const [authStatus, setAuthStatus] = useState<'loading' | 'unclaimed' | 'ready'>('loading');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('submissions');
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [subFilter, setSubFilter] = useState('all');
  const [saveBanner, setSaveBanner] = useState('');

  // Editable Country Form
  const [newWorkName, setNewWorkName] = useState('');
  const [newWorkSlug, setNewWorkSlug] = useState('');
  const [newWorkFlag, setNewWorkFlag] = useState('🌍');
  const [newWorkRegion, setNewWorkRegion] = useState('Europe');
  const [newWorkSummary, setNewWorkSummary] = useState('');

  // Editable University Form
  const [uniCountry, setUniCountry] = useState('uk');
  const [uniName, setUniName] = useState('');
  const [uniCode, setUniCode] = useState('');
  const [uniLoc, setUniLoc] = useState('');
  const [uniUrl, setUniUrl] = useState('https://');
  const [uniOverview, setUniOverview] = useState('');
  const [uniFields, setUniFields] = useState('');

  // Editable Attraction Form
  const [attCountry, setAttCountry] = useState('japan');
  const [attName, setAttName] = useState('');
  const [attLoc, setAttLoc] = useState('');
  const [attDesc, setAttDesc] = useState('');
  const [attTag, setAttTag] = useState('Landmark');

  // Editable Tour Package Form
  const [tourTitle, setTourTitle] = useState('');
  const [tourDest, setTourDest] = useState('');
  const [tourDuration, setTourDuration] = useState('6 Days / 5 Nights');
  const [tourPrice, setTourPrice] = useState('$1,190');
  const [tourSummary, setTourSummary] = useState('');

  // Editable Company Form
  const [compAddress, setCompAddress] = useState(catalog.company.officeAddress);
  const [compPhone, setCompPhone] = useState(catalog.company.phone);
  const [compEmail, setCompEmail] = useState(catalog.company.email);
  const [compWhatsapp, setCompWhatsapp] = useState(catalog.company.whatsapp);
  const [compMission, setCompMission] = useState(catalog.company.mission);

  useEffect(() => {
    setCompAddress(catalog.company.officeAddress);
    setCompPhone(catalog.company.phone);
    setCompEmail(catalog.company.email);
    setCompWhatsapp(catalog.company.whatsapp);
    setCompMission(catalog.company.mission);
  }, [catalog.company]);

  useEffect(() => {
    fetch('/api/admin/status')
      .then((r) => r.json())
      .then((data) => {
        setAuthStatus(data.configured ? 'ready' : 'unclaimed');
      })
      .catch(() => setAuthStatus('ready'));
  }, []);

  const loadSubmissions = useCallback(async () => {
    if (!adminToken) return;
    const res = await fetch('/api/admin/submissions', {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.ok) {
      setSubmissions(await res.json());
    } else if (res.status === 401) {
      setAdminToken(null);
    }
  }, [adminToken, setAdminToken]);

  useEffect(() => {
    if (adminToken) {
      loadSubmissions();
    }
  }, [adminToken, loadSubmissions]);

  const handleBootstrap = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passcodeInput.length < 8) {
      setAuthError('Passcode must be at least 8 characters.');
      return;
    }
    if (passcodeInput !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/bootstrap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Setup failed');
      setAdminToken(data.token);
      setAuthStatus('ready');
      setPasscodeInput('');
      setConfirmPasscode('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Setup failed');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Invalid passcode');
      setAdminToken(data.token);
      setPasscodeInput('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed');
    } finally {
      setAuthBusy(false);
    }
  };

  const saveSection = async <K extends keyof FlyxoneCatalog>(
    section: K,
    payload: FlyxoneCatalog[K],
    message: string
  ) => {
    if (!adminToken) return;
    setSaveBanner('');
    const res = await fetch(`/api/admin/catalog/${section}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      await refreshCatalog();
      setSaveBanner(message);
    }
  };

  const updateSubmissionStatus = async (id: string, status: SubmissionRecord['status']) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/submissions/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await loadSubmissions();
    }
  };

  const deleteSubmission = async (id: string) => {
    if (!adminToken) return;
    const res = await fetch(`/api/admin/submissions/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.ok) {
      await loadSubmissions();
    }
  };

  if (!adminToken) {
    return (
      <>
        <PageMeta
          title="Admin Portal"
          description="Flyxone administrative CMS dashboard for managing destinations, universities, packages, courses, and client inquiries."
        />
        <PageHero
          kicker="Flyxone Operations"
          title="Admin CMS & Inquiry Management"
          subtitle="Manage countries, university directories, tourist attractions, travel & Umrah packages, language courses, and client submissions."
          imageUrl={IMG_OFFICE}
          imageAlt="Flyxone administration office"
          breadcrumbs={[{ label: 'Admin Dashboard' }]}
        />
        <section className="py-16 bg-surface-container-low">
          <div className="max-w-md mx-auto px-4">
            <div className="bg-surface rounded-lg border border-outline-variant p-6 sm:p-8 shadow-sm flex flex-col gap-5">
              {authStatus === 'unclaimed' ? (
                <>
                  <div>
                    <h2 className="font-headline text-[22px] font-semibold text-on-surface">
                      First-Run Admin Setup
                    </h2>
                    <p className="font-body text-[13px] text-on-surface-variant mt-1">
                      Create an administrator passcode (minimum 8 characters) to lock and manage
                      the Flyxone CMS.
                    </p>
                  </div>
                  <form onSubmit={handleBootstrap} className="flex flex-col gap-4">
                    <label className="flex flex-col gap-1">
                      <span className="font-body text-[13px] font-semibold">New Admin Passcode</span>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={passcodeInput}
                        onChange={(e) => setPasscodeInput(e.target.value)}
                        className="rounded border border-outline-variant px-3.5 py-2.5 text-[14px]"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-body text-[13px] font-semibold">Confirm Passcode</span>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={confirmPasscode}
                        onChange={(e) => setConfirmPasscode(e.target.value)}
                        className="rounded border border-outline-variant px-3.5 py-2.5 text-[14px]"
                      />
                    </label>
                    {authError && (
                      <div className="rounded bg-error-container text-on-error-container p-3 text-[13px]">
                        {authError}
                      </div>
                    )}
                    <button
                      type="submit"
                      disabled={authBusy}
                      className="w-full py-3 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors cursor-pointer"
                    >
                      {authBusy ? 'Saving...' : 'Set Passcode & Enter Dashboard'}
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <div>
                    <h2 className="font-headline text-[22px] font-semibold text-on-surface">
                      Administrator Sign In
                    </h2>
                    <p className="font-body text-[13px] text-on-surface-variant mt-1">
                      Enter your administrator passcode to manage catalog data and inquiries.
                    </p>
                  </div>
                  <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    <label className="flex flex-col gap-1">
                      <span className="font-body text-[13px] font-semibold">Admin Passcode</span>
                      <input
                        type="password"
                        required
                        value={passcodeInput}
                        onChange={(e) => setPasscodeInput(e.target.value)}
                        className="rounded border border-outline-variant px-3.5 py-2.5 text-[14px]"
                      />
                    </label>
                    {authError && (
                      <div className="rounded bg-error-container text-on-error-container p-3 text-[13px]">
                        {authError}
                      </div>
                    )}
                    <button
                      type="submit"
                      disabled={authBusy}
                      className="w-full py-3 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors cursor-pointer"
                    >
                      {authBusy ? 'Verifying...' : 'Sign In'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </>
    );
  }

  const filteredSubs =
    subFilter === 'all' ? submissions : submissions.filter((s) => s.type === subFilter);

  return (
    <>
      <PageMeta title="Admin Dashboard" description="Manage Flyxone catalog and submissions." />

      <section className="bg-primary text-on-primary py-8 border-b border-on-primary/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-[26px] font-bold">Flyxone Admin CMS</h1>
            <p className="font-body text-[13px] text-on-primary-container">
              Changes saved here update the live database and appear immediately across all public pages.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAdminToken(null)}
            className="px-4 py-2 rounded border border-on-primary/30 text-[13px] font-semibold hover:bg-primary-container cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </section>

      <section className="py-10 bg-surface-container-low min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'submissions', label: `Inquiries & Registrations (${submissions.length})` },
                { id: 'countries', label: 'Countries' },
                { id: 'universities', label: 'Universities & Attractions' },
                { id: 'packages', label: 'Umrah & Tour Packages' },
                { id: 'courses', label: 'Languages & Services' },
                { id: 'company', label: 'Company Profile' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setActiveTab(t.id);
                  setSaveBanner('');
                }}
                className={`px-4 py-2.5 rounded font-body text-[13px] font-semibold transition-colors cursor-pointer ${
                  activeTab === t.id
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {saveBanner && (
            <div role="status" className="rounded bg-success-container text-on-success-container px-4 py-3 font-body text-[13px] font-semibold">
              {saveBanner}
            </div>
          )}

          {/* Tab 1: Inquiries & Registrations */}
          {activeTab === 'submissions' && (
            <div className="bg-surface rounded-lg border border-outline-variant p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-headline text-[20px] font-semibold">
                  Submitted Inquiries, Bookings &amp; Course Registrations
                </h2>
                <select
                  value={subFilter}
                  onChange={(e) => setSubFilter(e.target.value)}
                  className="rounded border border-outline-variant px-3 py-2 text-[13px]"
                >
                  <option value="all">All Categories</option>
                  <option value="general-inquiry">General Inquiries</option>
                  <option value="work-visa">Work Visa</option>
                  <option value="student-consultation">Student Consultations</option>
                  <option value="tourist-visa">Tourist Visa</option>
                  <option value="umrah-booking">Umrah Bookings</option>
                  <option value="tour-booking">Tour Bookings</option>
                  <option value="flight-request">Flight Ticket Requests</option>
                  <option value="language-registration">Course Registrations</option>
                </select>
              </div>

              {filteredSubs.length === 0 ? (
                <div className="p-8 text-center text-[14px] text-on-surface-variant bg-surface-container-low rounded">
                  No submissions recorded in this category yet. Submit any public form to see it logged here.
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {filteredSubs.map((sub) => (
                    <div
                      key={sub.id}
                      className="rounded-md border border-outline-variant p-4 bg-surface-container-low flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2 text-[12px]">
                          <span className="font-mono font-semibold text-secondary tabular-nums">
                            {sub.id}
                          </span>
                          <span>·</span>
                          <span className="font-semibold text-primary">{sub.type}</span>
                          <span>·</span>
                          <span className="text-on-surface-variant">
                            {new Date(sub.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <div className="font-headline text-[16px] font-semibold text-on-surface">
                          {sub.subject}
                        </div>
                        <div className="font-body text-[13px] text-on-surface-variant">
                          {sub.fullName} · {sub.phone || 'No phone'} · {sub.email || 'No email'}
                        </div>
                        {Object.keys(sub.details).length > 0 && (
                          <div className="font-body text-[12px] text-on-surface-variant mt-1">
                            {Object.entries(sub.details)
                              .filter(([, v]) => v)
                              .map(([k, v]) => `${k}: ${v}`)
                              .join(' · ')}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={sub.status}
                          onChange={(e) =>
                            updateSubmissionStatus(
                              sub.id,
                              e.target.value as SubmissionRecord['status']
                            )
                          }
                          className="rounded border border-outline-variant bg-surface px-2.5 py-1.5 text-[13px] font-semibold"
                        >
                          <option value="New">New</option>
                          <option value="In Review">In Review</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Closed">Closed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => deleteSubmission(sub.id)}
                          aria-label="Delete submission"
                          className="p-1.5 rounded border border-outline-variant text-error hover:bg-error-container cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Work & Tourist Countries */}
          {activeTab === 'countries' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-surface rounded-lg border border-outline-variant p-6 flex flex-col gap-4">
                <h2 className="font-headline text-[19px] font-semibold">Add Work Visa Country</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newWorkName.trim() || !newWorkSlug.trim()) return;
                    const newEntry: WorkVisaCountry = {
                      slug: newWorkSlug.trim().toLowerCase().replace(/\s+/g, '-'),
                      name: newWorkName.trim(),
                      flag: newWorkFlag.trim() || '🌍',
                      region: newWorkRegion.trim() || 'International',
                      imageUrl: IMG_GERMANY,
                      imageAlt: `${newWorkName.trim()} city skyline`,
                      categories: ['Employer-Sponsored Work Visa'],
                      summary: newWorkSummary.trim() || `Work visa documentation guidance for ${newWorkName.trim()}.`,
                      introduction: `Work visa preparation and employer sponsorship checklists for ${newWorkName.trim()}.`,
                      jobSectors: ['Engineering', 'Hospitality', 'Logistics'],
                      eligibility: ['Valid employer sponsorship & clean criminal clearance'],
                      educationReq: 'Secondary or Bachelor credential matching offered role.',
                      experienceReq: 'Relevant prior experience as specified by employer.',
                      languageReq: 'English or host-country language per job contract.',
                      requiredDocuments: ['Valid passport', 'Signed job contract', 'Attested certificates'],
                      applicationProcedure: ['Verify sponsor work permit', 'Compile dossier', 'Submit at Embassy'],
                      importantNotes: ['Visa issuance remains solely with government authorities.'],
                      faqs: [],
                    };
                    saveSection(
                      'workCountries',
                      [...catalog.workCountries, newEntry],
                      `Added ${newEntry.name} to Work Visa countries.`
                    );
                    setNewWorkName('');
                    setNewWorkSlug('');
                    setNewWorkSummary('');
                  }}
                  className="flex flex-col gap-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Country Name (e.g. Portugal)"
                    value={newWorkName}
                    onChange={(e) => {
                      setNewWorkName(e.target.value);
                      setNewWorkSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'));
                    }}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Slug (e.g. portugal)"
                      value={newWorkSlug}
                      onChange={(e) => setNewWorkSlug(e.target.value)}
                      className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                    <input
                      type="text"
                      placeholder="Flag Emoji (🇵🇹)"
                      value={newWorkFlag}
                      onChange={(e) => setNewWorkFlag(e.target.value)}
                      className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Region (e.g. Southern Europe)"
                    value={newWorkRegion}
                    onChange={(e) => setNewWorkRegion(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  />
                  <textarea
                    rows={2}
                    placeholder="Short summary..."
                    value={newWorkSummary}
                    onChange={(e) => setNewWorkSummary(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  />
                  <button
                    type="submit"
                    className="py-2.5 rounded bg-secondary text-on-secondary text-[14px] font-semibold cursor-pointer"
                  >
                    Add Work Country
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 bg-surface rounded-lg border border-outline-variant p-6 flex flex-col gap-4">
                <h2 className="font-headline text-[19px] font-semibold">
                  Active Work Visa Countries ({catalog.workCountries.length})
                </h2>
                <div className="flex flex-col gap-2 max-h-[460px] overflow-y-auto">
                  {catalog.workCountries.map((c) => (
                    <div
                      key={c.slug}
                      className="flex items-center justify-between gap-3 p-3 rounded border border-outline-variant bg-surface-container-low"
                    >
                      <div>
                        <div className="font-semibold text-[14px]">
                          {c.flag} {c.name} <span className="text-[12px] text-on-surface-variant">({c.region})</span>
                        </div>
                        <div className="text-[12px] text-on-surface-variant">{c.summary}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          saveSection(
                            'workCountries',
                            catalog.workCountries.filter((x) => x.slug !== c.slug),
                            `Removed ${c.name}.`
                          )
                        }
                        className="text-[12px] text-error font-semibold px-2.5 py-1 rounded border border-outline-variant cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Universities & Attractions */}
          {activeTab === 'universities' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Add University */}
              <div className="bg-surface rounded-lg border border-outline-variant p-6 flex flex-col gap-4">
                <h2 className="font-headline text-[19px] font-semibold">
                  Add University ({catalog.universities.length} Total)
                </h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!uniName.trim()) return;
                    const newUni: UniversityItem = {
                      id: `uni-${Date.now()}`,
                      countrySlug: uniCountry,
                      name: uniName.trim(),
                      shortCode: uniCode.trim().toUpperCase() || 'UNI',
                      location: uniLoc.trim() || 'Campus City',
                      overview: uniOverview.trim() || 'Recognized international university.',
                      popularFields: uniFields
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                      websiteUrl: uniUrl.trim() || 'https://example.edu',
                      intakeSeasons: 'September & January',
                      studyNote: 'Consult official university admissions portal for current entry criteria.',
                    };
                    saveSection(
                      'universities',
                      [...catalog.universities, newUni],
                      `Added ${newUni.name} to ${uniCountry.toUpperCase()}.`
                    );
                    setUniName('');
                    setUniCode('');
                    setUniLoc('');
                    setUniOverview('');
                    setUniFields('');
                  }}
                  className="flex flex-col gap-3"
                >
                  <select
                    value={uniCountry}
                    onChange={(e) => setUniCountry(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  >
                    {catalog.studentDestinations.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.flag} {d.name}
                      </option>
                    ))}
                  </select>
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="University Name"
                      value={uniName}
                      onChange={(e) => setUniName(e.target.value)}
                      className="col-span-2 rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                    <input
                      type="text"
                      placeholder="Code (e.g. LSE)"
                      value={uniCode}
                      onChange={(e) => setUniCode(e.target.value)}
                      className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Location (City)"
                      value={uniLoc}
                      onChange={(e) => setUniLoc(e.target.value)}
                      className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                    <input
                      type="url"
                      placeholder="https://official-site.edu"
                      value={uniUrl}
                      onChange={(e) => setUniUrl(e.target.value)}
                      className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Popular Fields (comma-separated)"
                    value={uniFields}
                    onChange={(e) => setUniFields(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  />
                  <textarea
                    rows={2}
                    placeholder="University overview..."
                    value={uniOverview}
                    onChange={(e) => setUniOverview(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  />
                  <button
                    type="submit"
                    className="py-2.5 rounded bg-secondary text-on-secondary text-[14px] font-semibold cursor-pointer"
                  >
                    Add University
                  </button>
                </form>
              </div>

              {/* Add Tourist Attraction */}
              <div className="bg-surface rounded-lg border border-outline-variant p-6 flex flex-col gap-4">
                <h2 className="font-headline text-[19px] font-semibold">
                  Add Tourist Attraction ({catalog.attractions.length} Total)
                </h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!attName.trim()) return;
                    const dest = catalog.touristDestinations.find((d) => d.slug === attCountry);
                    const newAtt: TouristAttraction = {
                      id: `att-${Date.now()}`,
                      countrySlug: attCountry,
                      name: attName.trim(),
                      location: attLoc.trim() || dest?.name || '',
                      imageUrl: dest?.imageUrl || IMG_GERMANY,
                      description: attDesc.trim() || 'Popular cultural and scenic visitor destination.',
                      bestTime: 'Year-round',
                      highlightTag: attTag.trim() || 'Landmark',
                    };
                    saveSection(
                      'attractions',
                      [...catalog.attractions, newAtt],
                      `Added attraction "${newAtt.name}".`
                    );
                    setAttName('');
                    setAttLoc('');
                    setAttDesc('');
                  }}
                  className="flex flex-col gap-3"
                >
                  <select
                    value={attCountry}
                    onChange={(e) => setAttCountry(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  >
                    {catalog.touristDestinations.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.flag} {d.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    placeholder="Attraction Name"
                    value={attName}
                    onChange={(e) => setAttName(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Location"
                      value={attLoc}
                      onChange={(e) => setAttLoc(e.target.value)}
                      className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                    <input
                      type="text"
                      placeholder="Category Tag (e.g. UNESCO)"
                      value={attTag}
                      onChange={(e) => setAttTag(e.target.value)}
                      className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Short description..."
                    value={attDesc}
                    onChange={(e) => setAttDesc(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  />
                  <button
                    type="submit"
                    className="py-2.5 rounded bg-secondary text-on-secondary text-[14px] font-semibold cursor-pointer"
                  >
                    Add Tourist Attraction
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Tab 4: Umrah & Tour Packages */}
          {activeTab === 'packages' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-surface rounded-lg border border-outline-variant p-6 flex flex-col gap-4">
                <h2 className="font-headline text-[19px] font-semibold">
                  Umrah Packages Pricing &amp; Availability
                </h2>
                {catalog.umrahPackages.map((pkg, idx) => (
                  <div key={pkg.slug} className="p-4 rounded border border-outline-variant bg-surface-container-low flex flex-col gap-2">
                    <div className="font-semibold text-[15px]">{pkg.title}</div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        defaultValue={pkg.price}
                        onBlur={(e) => {
                          const updated = catalog.umrahPackages.map((u, i) =>
                            i === idx ? { ...u, price: e.target.value } : u
                          );
                          saveSection('umrahPackages', updated, `Updated ${pkg.tier} Umrah price.`);
                        }}
                        className="rounded border border-outline-variant bg-surface px-3 py-1.5 text-[14px]"
                      />
                      <input
                        type="text"
                        defaultValue={pkg.availability}
                        onBlur={(e) => {
                          const updated = catalog.umrahPackages.map((u, i) =>
                            i === idx ? { ...u, availability: e.target.value } : u
                          );
                          saveSection('umrahPackages', updated, `Updated ${pkg.tier} availability.`);
                        }}
                        className="rounded border border-outline-variant bg-surface px-3 py-1.5 text-[14px]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-surface rounded-lg border border-outline-variant p-6 flex flex-col gap-4">
                <h2 className="font-headline text-[19px] font-semibold">Add New Tour Package</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!tourTitle.trim() || !tourDest.trim()) return;
                    const newTour: TourPackage = {
                      slug: tourTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                      title: tourTitle.trim(),
                      destination: tourDest.trim(),
                      category: 'International Holidays',
                      duration: tourDuration.trim(),
                      price: tourPrice.trim(),
                      imageUrl: IMG_GERMANY,
                      summary: tourSummary.trim() || `Curated holiday itinerary in ${tourDest.trim()}.`,
                      accommodation: '4-Star Central Hotel with Breakfast',
                      transportation: 'Airport Transfers & Guided Coach Tours',
                      inclusions: ['Hotel Accommodation', 'Breakfast', 'City Sightseeing'],
                      exclusions: ['International Airfare', 'Personal Expenses'],
                      itinerary: [
                        { day: 'Day 1', title: 'Arrival & Check-In', details: 'Airport transfer and evening orientation.' },
                      ],
                    };
                    saveSection(
                      'tourPackages',
                      [...catalog.tourPackages, newTour],
                      `Added tour package "${newTour.title}".`
                    );
                    setTourTitle('');
                    setTourDest('');
                    setTourSummary('');
                  }}
                  className="flex flex-col gap-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Package Title"
                    value={tourTitle}
                    onChange={(e) => setTourTitle(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Destination"
                      value={tourDest}
                      onChange={(e) => setTourDest(e.target.value)}
                      className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                    <input
                      type="text"
                      placeholder="Duration"
                      value={tourDuration}
                      onChange={(e) => setTourDuration(e.target.value)}
                      className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                    <input
                      type="text"
                      placeholder="Price"
                      value={tourPrice}
                      onChange={(e) => setTourPrice(e.target.value)}
                      className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Package summary..."
                    value={tourSummary}
                    onChange={(e) => setTourSummary(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  />
                  <button
                    type="submit"
                    className="py-2.5 rounded bg-secondary text-on-secondary text-[14px] font-semibold cursor-pointer"
                  >
                    Create Tour Package
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Tab 5: Languages & Services */}
          {activeTab === 'courses' && (
            <div className="bg-surface rounded-lg border border-outline-variant p-6 flex flex-col gap-5">
              <h2 className="font-headline text-[19px] font-semibold">
                Language Course Fees &amp; Schedules
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {catalog.languagePrograms.map((prog, idx) => (
                  <div key={prog.slug} className="p-5 rounded border border-outline-variant bg-surface-container-low flex flex-col gap-3">
                    <div className="font-headline text-[18px] font-semibold">{prog.title}</div>
                    <label className="flex flex-col gap-1 text-[13px]">
                      <span className="font-semibold">Course Fee</span>
                      <input
                        type="text"
                        defaultValue={prog.fee}
                        onBlur={(e) => {
                          const updated = catalog.languagePrograms.map((p, i) =>
                            i === idx ? { ...p, fee: e.target.value } : p
                          );
                          saveSection('languagePrograms', updated, `Updated ${prog.title} fee.`);
                        }}
                        className="rounded border border-outline-variant bg-surface px-3 py-2 text-[14px]"
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-[13px]">
                      <span className="font-semibold">Class Schedule</span>
                      <input
                        type="text"
                        defaultValue={prog.schedule}
                        onBlur={(e) => {
                          const updated = catalog.languagePrograms.map((p, i) =>
                            i === idx ? { ...p, schedule: e.target.value } : p
                          );
                          saveSection('languagePrograms', updated, `Updated ${prog.title} schedule.`);
                        }}
                        className="rounded border border-outline-variant bg-surface px-3 py-2 text-[14px]"
                      />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 6: Company Info */}
          {activeTab === 'company' && (
            <div className="bg-surface rounded-lg border border-outline-variant p-6 flex flex-col gap-4 max-w-2xl">
              <h2 className="font-headline text-[19px] font-semibold">
                Editable Flyxone Company Profile
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveSection(
                    'company',
                    {
                      ...catalog.company,
                      officeAddress: compAddress,
                      phone: compPhone,
                      email: compEmail,
                      whatsapp: compWhatsapp,
                      mission: compMission,
                    },
                    'Saved updated company contact and mission details.'
                  );
                }}
                className="flex flex-col gap-4"
              >
                <label className="flex flex-col gap-1 text-[13px]">
                  <span className="font-semibold">Office Address</span>
                  <input
                    type="text"
                    value={compAddress}
                    onChange={(e) => setCompAddress(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  />
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1 text-[13px]">
                    <span className="font-semibold">Phone</span>
                    <input
                      type="text"
                      value={compPhone}
                      onChange={(e) => setCompPhone(e.target.value)}
                      className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[13px]">
                    <span className="font-semibold">Email</span>
                    <input
                      type="email"
                      value={compEmail}
                      onChange={(e) => setCompEmail(e.target.value)}
                      className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1 text-[13px]">
                  <span className="font-semibold">WhatsApp URL</span>
                  <input
                    type="url"
                    value={compWhatsapp}
                    onChange={(e) => setCompWhatsapp(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  />
                </label>
                <label className="flex flex-col gap-1 text-[13px]">
                  <span className="font-semibold">Mission Statement</span>
                  <textarea
                    rows={3}
                    value={compMission}
                    onChange={(e) => setCompMission(e.target.value)}
                    className="rounded border border-outline-variant px-3 py-2 text-[14px]"
                  />
                </label>
                <button
                  type="submit"
                  className="self-start px-6 py-2.5 rounded bg-secondary text-on-secondary text-[14px] font-semibold cursor-pointer"
                >
                  Save Company Details
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
