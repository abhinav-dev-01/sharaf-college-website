import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-surface-border bg-surface-bg">
      <ol className="container-page flex flex-wrap items-center gap-1.5 py-3 text-xs sm:text-sm text-ink-muted">
        <li className="inline-flex items-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-ink-muted hover:text-primary transition-colors"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path || item.name} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-ink-muted/60" aria-hidden="true" />
              {isLast || !item.path ? (
                <span className="font-medium text-primary-dark" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link to={item.path} className="hover:text-primary transition-colors">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
