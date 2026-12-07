import { ReactNode } from 'react';
import { Breadcrumb, BreadcrumbItem } from './Breadcrumb';
import { SafeImage } from './SafeImage';

interface PageHeroProps {
  title: string;
  subtitle: string;
  kicker?: string;
  imageUrl: string;
  imageAlt: string;
  breadcrumbs: BreadcrumbItem[];
  actions?: ReactNode;
}

export function PageHero({
  title,
  subtitle,
  kicker,
  imageUrl,
  imageAlt,
  breadcrumbs,
  actions,
}: PageHeroProps) {
  return (
    <section className="relative bg-primary text-on-primary overflow-hidden">
      <SafeImage
        src={imageUrl}
        alt={imageAlt}
        fallbackTitle={title}
        fallbackIcon="public"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 flex flex-col gap-5">
        <Breadcrumb items={breadcrumbs} variant="dark" />

        {kicker && (
          <span className="font-mono text-[13px] tracking-wide text-accent">{kicker}</span>
        )}

        <h1 className="font-headline text-[32px] leading-[38px] lg:text-[44px] lg:leading-[52px] font-bold tracking-[-0.5px] text-on-primary max-w-3xl text-balance">
          {title}
        </h1>

        <p className="font-body text-[16px] lg:text-[18px] leading-[26px] lg:leading-[28px] text-on-primary-container max-w-2xl text-pretty">
          {subtitle}
        </p>

        {actions && <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div>}
      </div>
    </section>
  );
}
