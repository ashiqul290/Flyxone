import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  variant?: 'light' | 'dark';
}

export function Breadcrumb({ items, variant = 'dark' }: BreadcrumbProps) {
  const textColor = variant === 'dark' ? 'text-on-primary-container' : 'text-on-surface-variant';
  const activeColor = variant === 'dark' ? 'text-on-primary' : 'text-on-surface';
  const hoverColor = variant === 'dark' ? 'hover:text-accent' : 'hover:text-secondary';

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-[13px] font-body ${textColor}`}>
      <Link to="/" className={`transition-colors ${hoverColor}`}>
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="opacity-60">
            /
          </span>
          {item.to && idx < items.length - 1 ? (
            <Link to={item.to} className={`transition-colors ${hoverColor}`}>
              {item.label}
            </Link>
          ) : (
            <span className={`font-semibold ${activeColor}`}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
