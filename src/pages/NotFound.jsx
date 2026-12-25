import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import SEO from '../components/SEO';
import { PAGE_SEO } from '../utils/seoConfig';

export default function NotFound() {
  return (
    <>
      <SEO
        title={PAGE_SEO.notFound.title}
        description={PAGE_SEO.notFound.description}
        path={PAGE_SEO.notFound.path}
        noindex
      />

      <section className="bg-surface-bg py-20 sm:py-28">
        <div className="container-page max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary-light px-4 py-1.5 font-heading text-xs font-bold uppercase tracking-wider text-primary-dark">
            Error 404
          </span>
          <h1 className="mt-4 font-heading text-3xl sm:text-5xl font-bold text-primary-dark">
            Page Not Found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            The page you are looking for may have moved or does not exist. Use the links below to
            return to the Sharaf Arts &amp; Science College website.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link to="/" className="btn-primary">
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Return to Home</span>
            </Link>
            <Link to="/academics" className="btn-secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Explore Academics</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
