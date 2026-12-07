import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCatalog } from '../context/CatalogContext';
import { TouristAttraction, UniversityItem } from '../data/catalogTypes';
import { SafeImage } from './SafeImage';

export function CountryCard({
  name,
  flag,
  imageUrl,
  imageAlt,
  subtitle,
  tags,
  to,
  actionLabel = 'Learn More',
}: {
  name: string;
  flag: string;
  imageUrl: string;
  imageAlt: string;
  subtitle: string;
  tags: string[];
  to: string;
  actionLabel?: string;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline-variant overflow-hidden flex flex-col justify-between h-full shadow-sm hover:-translate-y-0.5 transition-transform duration-200">
      <div>
        <SafeImage
          src={imageUrl}
          alt={imageAlt}
          fallbackTitle={name}
          fallbackIcon="public"
          className="w-full h-40 object-cover"
        />
        <div className="p-5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface flex items-center gap-2">
              <span aria-hidden="true">{flag}</span>
              <span>{name}</span>
            </h3>
          </div>
          <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">{subtitle}</p>
          {tags.length > 0 && (
            <div className="text-[12px] font-body text-secondary font-medium pt-1">
              {tags.slice(0, 3).join(' · ')}
            </div>
          )}
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-outline-variant">
        <Link
          to={to}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors duration-150"
        >
          <span>{actionLabel}</span>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
      </div>
    </article>
  );
}

export function UniversityCard({
  university,
  onViewDetails,
}: {
  university: UniversityItem;
  onViewDetails: (uni: UniversityItem) => void;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline-variant p-5 flex flex-col justify-between gap-4 h-full shadow-sm">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="w-11 h-11 rounded bg-primary text-on-primary flex items-center justify-center font-mono text-[12px] font-bold tracking-tight shrink-0">
            {university.shortCode}
          </div>
          <span className="font-body text-[12px] text-on-surface-variant text-right">
            {university.location}
          </span>
        </div>

        <div>
          <h3 className="font-headline text-[17px] leading-[24px] font-semibold text-on-surface">
            {university.name}
          </h3>
          <p className="font-body text-[13px] leading-[20px] text-on-surface-variant mt-1.5">
            {university.overview}
          </p>
        </div>

        <div className="pt-2 border-t border-outline-variant">
          <span className="font-body text-[12px] font-semibold text-on-surface block mb-1">
            Popular Study Fields
          </span>
          <p className="font-body text-[12px] leading-[18px] text-secondary font-medium">
            {university.popularFields.join(' · ')}
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-3">
        <a
          href={university.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-body text-[13px] font-semibold text-on-surface-variant hover:text-secondary transition-colors"
        >
          <span>Official Site</span>
          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
            open_in_new
          </span>
        </a>
        <button
          type="button"
          onClick={() => onViewDetails(university)}
          className="px-3.5 py-2 rounded bg-secondary text-on-secondary font-body text-[13px] font-semibold hover:bg-primary transition-colors cursor-pointer whitespace-nowrap"
        >
          View Details
        </button>
      </div>
    </article>
  );
}

export function TouristAttractionCard({
  attraction,
  onExploreMore,
}: {
  attraction: TouristAttraction;
  onExploreMore: (attraction: TouristAttraction) => void;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline-variant overflow-hidden flex flex-col justify-between h-full shadow-sm">
      <div>
        <SafeImage
          src={attraction.imageUrl}
          alt={attraction.name}
          fallbackTitle={attraction.name}
          fallbackIcon="photo_camera"
          className="w-full h-44 object-cover"
        />
        <div className="p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="font-body font-semibold text-secondary">{attraction.highlightTag}</span>
            <span className="font-body text-on-surface-variant">{attraction.location}</span>
          </div>
          <h3 className="font-headline text-[17px] leading-[24px] font-semibold text-on-surface">
            {attraction.name}
          </h3>
          <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
            {attraction.description}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-outline-variant flex items-center justify-between gap-3">
        <span className="font-body text-[12px] text-on-surface-variant">{attraction.bestTime}</span>
        <button
          type="button"
          onClick={() => onExploreMore(attraction)}
          className="inline-flex items-center gap-1 font-body text-[13px] font-semibold text-secondary hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>Explore More</span>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>
    </article>
  );
}

export function ServiceCard({
  icon,
  title,
  description,
  to,
  accent = false,
}: {
  icon: string;
  title: string;
  description: string;
  to: string;
  accent?: boolean;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline-variant p-5 flex flex-col justify-between gap-4 h-full shadow-sm hover:-translate-y-0.5 transition-transform duration-200">
      <div className="flex flex-col gap-3">
        <div
          className={`w-11 h-11 rounded flex items-center justify-center ${
            accent
              ? 'bg-accent-container text-on-accent-container'
              : 'bg-secondary-container text-on-secondary-container'
          }`}
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {icon}
          </span>
        </div>
        <h3 className="font-headline text-[17px] leading-[24px] font-semibold text-on-surface">
          {title}
        </h3>
        <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
          {description}
        </p>
      </div>

      <footer className="pt-3 border-t border-outline-variant">
        <Link
          to={to}
          className="inline-flex items-center gap-1 font-body text-[14px] font-semibold text-secondary hover:text-primary transition-colors duration-150"
        >
          <span>Learn More</span>
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
      </footer>
    </article>
  );
}

export function PackageCard({
  imageUrl,
  imageAlt,
  kickerLeft,
  kickerRight,
  title,
  description,
  priceLabel,
  priceValue,
  to,
  accentTone = false,
}: {
  imageUrl: string;
  imageAlt: string;
  kickerLeft: string;
  kickerRight: string;
  title: string;
  description: string;
  priceLabel: string;
  priceValue: string;
  to: string;
  accentTone?: boolean;
}) {
  return (
    <article className="bg-surface rounded-md border border-outline-variant overflow-hidden flex flex-col justify-between h-full shadow-sm">
      <div>
        <SafeImage
          src={imageUrl}
          alt={imageAlt}
          fallbackTitle={title}
          fallbackIcon={accentTone ? 'mosque' : 'explore'}
          className="w-full h-52 object-cover"
        />
        <div className="p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2 text-[12px] leading-[18px]">
            <span className={`font-body font-semibold ${accentTone ? 'text-primary' : 'text-secondary'}`}>
              {kickerLeft}
            </span>
            <span className="font-mono text-on-surface-variant tabular-nums">{kickerRight}</span>
          </div>
          <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
            {title}
          </h3>
          <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
            {description}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
        <div>
          <span className="font-body text-[13px] text-on-surface-variant block">{priceLabel}</span>
          <span className="font-headline text-[20px] leading-[28px] font-semibold text-primary tabular-nums">
            {priceValue}
          </span>
        </div>
        <Link
          to={to}
          className="px-4 py-2.5 rounded bg-secondary text-on-secondary font-body text-[14px] font-semibold hover:bg-primary transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}

export function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={`${item.question}-${idx}`}
            className="bg-surface-container-low rounded-md border border-outline-variant p-5"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 text-left font-body text-[16px] leading-[24px] font-semibold text-on-surface cursor-pointer"
            >
              <span>{item.question}</span>
              <span
                className={`material-symbols-outlined text-[20px] text-secondary transition-transform duration-150 shrink-0 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
            {isOpen && (
              <div className="pt-3 mt-3 border-t border-outline-variant">
                <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function CtaSection({
  title = 'Ready to Explore New Opportunities?',
  subtitle = 'Let Flyxone help you take the next step toward your international journey.',
  primaryLabel = 'Get Consultation',
  primaryTo = '/contact',
}: {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryTo?: string;
}) {
  const { catalog } = useCatalog();
  return (
    <section className="py-16 lg:py-20 bg-secondary text-on-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-6">
        <h2 className="font-headline text-[28px] leading-[34px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[-0.5px] text-on-secondary text-balance">
          {title}
        </h2>
        <p className="font-body text-[18px] leading-[28px] text-on-secondary max-w-xl text-pretty">
          {subtitle}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            to={primaryTo}
            className="px-6 py-3.5 rounded bg-primary text-on-primary font-body text-[14px] font-semibold hover:bg-primary-container transition-colors duration-150"
          >
            {primaryLabel}
          </Link>
          <a
            href={catalog.company.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded bg-surface text-on-surface font-body text-[14px] font-semibold hover:bg-surface-container-low transition-colors duration-150"
          >
            WhatsApp Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
