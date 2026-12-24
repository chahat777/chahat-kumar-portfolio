import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function NotFoundPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = 'Page Not Found | Chahat Kumar';
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_65%_65%_at_50%_50%,#000_20%,transparent_100%)]" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{ background: 'var(--glow-blue)' }}
        />
      </div>

      <div className="surface-card rounded-[2rem] p-8 sm:p-12 max-w-lg w-full text-center flex flex-col items-center gap-5">
        <span
          className="w-12 h-12 rounded-2xl inline-flex items-center justify-center font-display text-base font-extrabold text-white"
          style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}
        >
          {siteConfig.initials}
        </span>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--accent-blue)' }}>
            Error 404
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3 text-gradient">
            Page not found.
          </h1>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            The route you visited doesn&apos;t exist on Chahat Kumar&apos;s portfolio. Let&apos;s take you back to the main page.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="btn-primary-gradient inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            Back to Portfolio
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer"
            style={{
              background: 'var(--surface-2)',
              border: '1px solid var(--border-strong)',
              color: 'var(--text)',
            }}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Go Back
          </button>
        </div>
      </div>
    </main>
  );
}
