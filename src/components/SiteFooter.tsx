import { Link } from 'react-router-dom';
import { useCatalog } from '../context/CatalogContext';

export function SiteFooter() {
  const { catalog } = useCatalog();
  const { company } = catalog;

  return (
    <>
      <footer className="bg-primary text-on-primary pt-16 pb-20 border-t border-on-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-on-primary/15">
            {/* Brand Intro */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <Link to="/" aria-label="Flyxone Home" className="inline-flex items-center self-start">
                <div className="bg-white rounded-md px-2.5 py-1 inline-flex items-center justify-center shadow-sm">
                  <div className="h-14 w-[70px] overflow-hidden flex items-center justify-center shrink-0">
                    <img
                      src="/assets/aistudio/flyxone_logo_3__1__3ad78f92.png"
                      alt={company.name}
                      className="h-[78px] w-[78px] max-w-none object-contain"
                    />
                  </div>
                </div>
              </Link>
              <p className="font-body text-[13px] leading-[20px] text-on-primary-container max-w-sm">
                {company.name} — {company.tagline}. International travel, visa consultancy,
                education guidance, Umrah journeys, air ticketing, and language training.
              </p>
              <div className="font-body text-[13px] leading-[20px] text-on-primary-container flex flex-col gap-1">
                <span>Office: {company.officeAddress}</span>
                <span>Phone: {company.phone}</span>
                <span>Email: {company.email}</span>
              </div>
            </div>

            {/* Visa Services */}
            <div className="flex flex-col gap-3">
              <h3 className="font-headline text-[16px] font-semibold text-on-primary">
                Visa Services
              </h3>
              <ul className="flex flex-col gap-2 font-body text-[13px] text-on-primary-container">
                <li>
                  <Link to="/visa" className="hover:text-accent transition-colors">
                    Visa Overview
                  </Link>
                </li>
                <li>
                  <Link to="/visa/work" className="hover:text-accent transition-colors">
                    Work Visa
                  </Link>
                </li>
                <li>
                  <Link to="/visa/student" className="hover:text-accent transition-colors">
                    Student Visa
                  </Link>
                </li>
                <li>
                  <Link to="/visa/tourist" className="hover:text-accent transition-colors">
                    Tourist Visa
                  </Link>
                </li>
                <li>
                  <Link to="/visa/business" className="hover:text-accent transition-colors">
                    Business Visa
                  </Link>
                </li>
                <li>
                  <Link to="/visa/family" className="hover:text-accent transition-colors">
                    Family Visa
                  </Link>
                </li>
              </ul>
            </div>

            {/* Travel & Languages */}
            <div className="flex flex-col gap-3">
              <h3 className="font-headline text-[16px] font-semibold text-on-primary">
                Travel &amp; Academy
              </h3>
              <ul className="flex flex-col gap-2 font-body text-[13px] text-on-primary-container">
                <li>
                  <Link to="/travel" className="hover:text-accent transition-colors">
                    Travel Overview
                  </Link>
                </li>
                <li>
                  <Link to="/umrah" className="hover:text-accent transition-colors">
                    Umrah Packages
                  </Link>
                </li>
                <li>
                  <Link to="/flight-booking" className="hover:text-accent transition-colors">
                    Flight Ticket Booking
                  </Link>
                </li>
                <li>
                  <Link to="/tour-packages" className="hover:text-accent transition-colors">
                    International Tours
                  </Link>
                </li>
                <li>
                  <Link to="/language-training/russian" className="hover:text-accent transition-colors">
                    Russian Language
                  </Link>
                </li>
                <li>
                  <Link to="/language-training/japanese" className="hover:text-accent transition-colors">
                    Japanese Language
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div className="flex flex-col gap-3">
              <h3 className="font-headline text-[16px] font-semibold text-on-primary">Company</h3>
              <ul className="flex flex-col gap-2 font-body text-[13px] text-on-primary-container">
                <li>
                  <Link to="/about" className="hover:text-accent transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/destinations" className="hover:text-accent transition-colors">
                    All Destinations
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-accent transition-colors">
                    Blog &amp; Guides
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-accent transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-accent transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-accent transition-colors">
                    Admin Dashboard
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-[13px] text-on-primary-container">
            <span>© 2026 {company.name} International Travel &amp; Consultancy. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <Link to="/faq" className="hover:text-accent transition-colors">
                Compliance &amp; FAQ
              </Link>
              <Link to="/contact" className="hover:text-accent transition-colors">
                Consultation Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Contact Button */}
      <a
        href={company.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Flyxone on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-success text-on-success shadow-lg hover:bg-primary transition-colors duration-150"
      >
        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
          chat
        </span>
        <span className="font-body text-[14px] font-semibold hidden sm:inline">WhatsApp Us</span>
      </a>
    </>
  );
}
