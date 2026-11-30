import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

export function Breadcrumbs({ items, onNavigate }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#4A636C]">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#889CA3]" aria-hidden="true" />}
              {item.to && !isLast ? (
                <a
                  href={item.to}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.to!);
                  }}
                  className="hover:text-[#0B6E75] transition-colors underline-offset-4 hover:underline"
                >
                  {item.label}
                </a>
              ) : (
                <span className={isLast ? 'text-[#11242B] font-medium' : ''} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
