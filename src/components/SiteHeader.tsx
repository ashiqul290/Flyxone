import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

type MenuKey = 'visa' | 'travel' | 'language' | null;

export function SiteHeader() {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const isVisaActive = location.pathname.startsWith('/visa');
  const isTravelActive =
    location.pathname.startsWith('/travel') ||
    location.pathname.startsWith('/umrah') ||
    location.pathname.startsWith('/flight-booking') ||
    location.pathname.startsWith('/tour-packages') ||
    location.pathname.startsWith('/destinations');
  const isLanguageActive = location.pathname.startsWith('/language-training');

  const navLinkClass = (active: boolean) =>
    `px-2.5 py-2 rounded font-body text-[14px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
      active
        ? 'text-secondary bg-surface-container-low'
        : 'text-on-surface hover:text-secondary hover:bg-surface-container-low'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <Link
          to="/"
          aria-label="Flyxone Home"
          className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
        >
          <div className="h-14 w-[70px] overflow-hidden flex items-center justify-center shrink-0">
            <img
              src="/assets/aistudio/flyxone_logo_3__1__3ad78f92.png"
              alt="Flyxone"
              className="h-[78px] w-[78px] max-w-none object-contain mix-blend-multiply"
            />
          </div>
        </Link>

        {/* Zone 2: Desktop Multi-Level Navigation */}
        <nav
          ref={navRef}
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 shrink-0"
        >
          <NavLink to="/" end className={({ isActive }) => navLinkClass(isActive)}>
            Home
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => navLinkClass(isActive)}>
            About Us
          </NavLink>

          {/* Visa Services Mega Menu */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => setOpenMenu('visa')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link to="/visa" className={navLinkClass(isVisaActive)}>
              Visa Services
            </Link>
            <button
              type="button"
              aria-label="Toggle Visa Services menu"
              aria-expanded={openMenu === 'visa'}
              onClick={() => setOpenMenu((prev) => (prev === 'visa' ? null : 'visa'))}
              className="p-1 rounded text-on-surface-variant hover:text-secondary cursor-pointer"
            >
              <span
                className={`material-symbols-outlined text-[16px] transition-transform duration-150 ${
                  openMenu === 'visa' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            {openMenu === 'visa' && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div className="bg-surface rounded-md border border-outline-variant shadow-lg p-3 grid grid-cols-1 gap-1">
                  {[
                    {
                      to: '/visa',
                      icon: 'verified_user',
                      title: 'All Visa Services',
                      desc: 'Overview of global consultancy services',
                    },
                    {
                      to: '/visa/work',
                      icon: 'work',
                      title: 'Work Visa',
                      desc: '13 country employment visa guides',
                    },
                    {
                      to: '/visa/student',
                      icon: 'school',
                      title: 'Student Visa',
                      desc: '12 study destinations & university lists',
                    },
                    {
                      to: '/visa/tourist',
                      icon: 'luggage',
                      title: 'Tourist Visa',
                      desc: '15 destinations & top tourist attractions',
                    },
                    {
                      to: '/visa/business',
                      icon: 'business_center',
                      title: 'Business Visa',
                      desc: 'Corporate delegations & trade travel',
                    },
                    {
                      to: '/visa/family',
                      icon: 'family_restroom',
                      title: 'Family Visa',
                      desc: 'Family visit & sponsorship guidance',
                    },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-start gap-3 p-2.5 rounded hover:bg-surface-container-low transition-colors"
                    >
                      <span
                        className="material-symbols-outlined text-[20px] text-secondary mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <div>
                        <div className="font-body text-[14px] font-semibold text-on-surface">
                          {item.title}
                        </div>
                        <div className="font-body text-[12px] text-on-surface-variant">
                          {item.desc}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Travel & Tourism Mega Menu */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => setOpenMenu('travel')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link to="/travel" className={navLinkClass(isTravelActive)}>
              Travel &amp; Tourism
            </Link>
            <button
              type="button"
              aria-label="Toggle Travel & Tourism menu"
              aria-expanded={openMenu === 'travel'}
              onClick={() => setOpenMenu((prev) => (prev === 'travel' ? null : 'travel'))}
              className="p-1 rounded text-on-surface-variant hover:text-secondary cursor-pointer"
            >
              <span
                className={`material-symbols-outlined text-[16px] transition-transform duration-150 ${
                  openMenu === 'travel' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            {openMenu === 'travel' && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div className="bg-surface rounded-md border border-outline-variant shadow-lg p-3 grid grid-cols-1 gap-1">
                  {[
                    {
                      to: '/travel',
                      icon: 'travel_explore',
                      title: 'Travel Overview',
                      desc: 'Umrah, flights, tours & global holidays',
                    },
                    {
                      to: '/umrah',
                      icon: 'mosque',
                      title: 'Umrah Packages',
                      desc: 'Economy, Standard & Premium tiers',
                    },
                    {
                      to: '/flight-booking',
                      icon: 'flight',
                      title: 'Flight Booking',
                      desc: 'One-way, round-trip & multi-city requests',
                    },
                    {
                      to: '/tour-packages',
                      icon: 'explore',
                      title: 'Tour Packages',
                      desc: 'Family, couple, group & luxury holidays',
                    },
                    {
                      to: '/destinations',
                      icon: 'public',
                      title: 'All Destinations',
                      desc: 'Browse work, study & travel countries',
                    },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-start gap-3 p-2.5 rounded hover:bg-surface-container-low transition-colors"
                    >
                      <span
                        className="material-symbols-outlined text-[20px] text-secondary mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <div>
                        <div className="font-body text-[14px] font-semibold text-on-surface">
                          {item.title}
                        </div>
                        <div className="font-body text-[12px] text-on-surface-variant">
                          {item.desc}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Language Training Dropdown */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => setOpenMenu('language')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link to="/language-training" className={navLinkClass(isLanguageActive)}>
              Language Training
            </Link>
            <button
              type="button"
              aria-label="Toggle Language Training menu"
              aria-expanded={openMenu === 'language'}
              onClick={() => setOpenMenu((prev) => (prev === 'language' ? null : 'language'))}
              className="p-1 rounded text-on-surface-variant hover:text-secondary cursor-pointer"
            >
              <span
                className={`material-symbols-outlined text-[16px] transition-transform duration-150 ${
                  openMenu === 'language' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            {openMenu === 'language' && (
              <div className="absolute left-0 top-full pt-2 w-72 z-50">
                <div className="bg-surface rounded-md border border-outline-variant shadow-lg p-3 grid grid-cols-1 gap-1">
                  <Link
                    to="/language-training"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-start gap-3 p-2.5 rounded hover:bg-surface-container-low transition-colors"
                  >
                    <span
                      className="material-symbols-outlined text-[20px] text-secondary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      school
                    </span>
                    <div>
                      <div className="font-body text-[14px] font-semibold text-on-surface">
                        Academy Overview
                      </div>
                      <div className="font-body text-[12px] text-on-surface-variant">
                        Online & in-person certification tracks
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/language-training/russian"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-start gap-3 p-2.5 rounded hover:bg-surface-container-low transition-colors"
                  >
                    <span
                      className="material-symbols-outlined text-[20px] text-secondary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      translate
                    </span>
                    <div>
                      <div className="font-body text-[14px] font-semibold text-on-surface">
                        Russian Language
                      </div>
                      <div className="font-body text-[12px] text-on-surface-variant">
                        Beginner A1 to Advanced B2
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/language-training/japanese"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-start gap-3 p-2.5 rounded hover:bg-surface-container-low transition-colors"
                  >
                    <span
                      className="material-symbols-outlined text-[20px] text-secondary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      menu_book
                    </span>
                    <div>
                      <div className="font-body text-[14px] font-semibold text-on-surface">
                        Japanese Language
                      </div>
                      <div className="font-body text-[12px] text-on-surface-variant">
                        Hiragana, Katakana, Kanji &amp; JLPT N5–N3
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/contact" className={({ isActive }) => navLinkClass(isActive)}>
            Contact
          </NavLink>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-secondary text-on-secondary hover:bg-primary transition-colors duration-150 font-body text-[14px] font-semibold whitespace-nowrap shrink-0"
          >
            Apply Now
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Expandable Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-surface px-4 py-4 max-h-[80vh] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            <Link to="/" className="px-3 py-2.5 rounded font-body text-[14px] font-semibold text-on-surface hover:bg-surface-container-low">
              Home
            </Link>
            <Link to="/about" className="px-3 py-2.5 rounded font-body text-[14px] font-semibold text-on-surface hover:bg-surface-container-low">
              About Us
            </Link>

            {/* Expandable Visa Services */}
            <div className="rounded border border-outline-variant/60">
              <div className="flex items-center justify-between px-3 py-2.5">
                <Link to="/visa" className="font-body text-[14px] font-semibold text-on-surface">
                  Visa Services
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileSection((prev) => (prev === 'visa' ? null : 'visa'))}
                  aria-label="Expand Visa Services"
                  className="p-1 text-on-surface-variant"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {mobileSection === 'visa' ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
              </div>
              {mobileSection === 'visa' && (
                <div className="flex flex-col gap-1 px-4 pb-3 border-t border-outline-variant/50 pt-2 text-[13px]">
                  <Link to="/visa/work" className="py-1.5 text-on-surface-variant hover:text-secondary">Work Visa</Link>
                  <Link to="/visa/student" className="py-1.5 text-on-surface-variant hover:text-secondary">Student Visa</Link>
                  <Link to="/visa/tourist" className="py-1.5 text-on-surface-variant hover:text-secondary">Tourist Visa</Link>
                  <Link to="/visa/business" className="py-1.5 text-on-surface-variant hover:text-secondary">Business Visa</Link>
                  <Link to="/visa/family" className="py-1.5 text-on-surface-variant hover:text-secondary">Family Visa</Link>
                </div>
              )}
            </div>

            {/* Expandable Travel & Tourism */}
            <div className="rounded border border-outline-variant/60">
              <div className="flex items-center justify-between px-3 py-2.5">
                <Link to="/travel" className="font-body text-[14px] font-semibold text-on-surface">
                  Travel &amp; Tourism
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileSection((prev) => (prev === 'travel' ? null : 'travel'))}
                  aria-label="Expand Travel & Tourism"
                  className="p-1 text-on-surface-variant"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {mobileSection === 'travel' ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
              </div>
              {mobileSection === 'travel' && (
                <div className="flex flex-col gap-1 px-4 pb-3 border-t border-outline-variant/50 pt-2 text-[13px]">
                  <Link to="/umrah" className="py-1.5 text-on-surface-variant hover:text-secondary">Umrah Packages</Link>
                  <Link to="/flight-booking" className="py-1.5 text-on-surface-variant hover:text-secondary">Flight Booking</Link>
                  <Link to="/tour-packages" className="py-1.5 text-on-surface-variant hover:text-secondary">Tour Packages</Link>
                  <Link to="/destinations" className="py-1.5 text-on-surface-variant hover:text-secondary">All Destinations</Link>
                </div>
              )}
            </div>

            {/* Expandable Language Training */}
            <div className="rounded border border-outline-variant/60">
              <div className="flex items-center justify-between px-3 py-2.5">
                <Link to="/language-training" className="font-body text-[14px] font-semibold text-on-surface">
                  Language Training
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileSection((prev) => (prev === 'language' ? null : 'language'))}
                  aria-label="Expand Language Training"
                  className="p-1 text-on-surface-variant"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {mobileSection === 'language' ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
              </div>
              {mobileSection === 'language' && (
                <div className="flex flex-col gap-1 px-4 pb-3 border-t border-outline-variant/50 pt-2 text-[13px]">
                  <Link to="/language-training/russian" className="py-1.5 text-on-surface-variant hover:text-secondary">Russian Language</Link>
                  <Link to="/language-training/japanese" className="py-1.5 text-on-surface-variant hover:text-secondary">Japanese Language</Link>
                </div>
              )}
            </div>

            <Link to="/blog" className="px-3 py-2.5 rounded font-body text-[14px] font-semibold text-on-surface hover:bg-surface-container-low">
              Blog
            </Link>
            <Link to="/faq" className="px-3 py-2.5 rounded font-body text-[14px] font-semibold text-on-surface hover:bg-surface-container-low">
              FAQ
            </Link>
            <Link to="/contact" className="px-3 py-2.5 rounded font-body text-[14px] font-semibold text-on-surface hover:bg-surface-container-low">
              Contact Us
            </Link>
            <Link to="/admin" className="px-3 py-2.5 rounded font-body text-[13px] font-medium text-on-surface-variant hover:bg-surface-container-low">
              Admin Dashboard
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
