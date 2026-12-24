import { Github, Globe, Linkedin, Mail } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-12 sm:py-14 relative"
      style={{
        borderTop: '1px solid var(--border)',
        background: 'color-mix(in oklab, var(--surface) 55%, var(--bg))',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex flex-col gap-2 max-w-sm">
            <a href="#top" className="inline-flex items-center gap-2.5 w-fit">
              <span
                className="w-9 h-9 rounded-xl inline-flex items-center justify-center font-display text-sm font-extrabold text-white"
                style={{ background: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)' }}
              >
                {siteConfig.initials}
              </span>
              <span className="font-display font-bold text-base" style={{ color: 'var(--text)' }}>
                {siteConfig.name}
              </span>
            </a>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {siteConfig.roleHeadline} · Founder of{' '}
              <a
                href={siteConfig.social.nexora}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-current/40 underline-offset-2 hover:decoration-current"
                style={{ color: 'var(--text)' }}
              >
                NEXORA Career Hub
              </a>
              .
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="transition-colors hover:underline"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="icon-link w-9 h-9 rounded-lg inline-flex items-center justify-center"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="icon-link w-9 h-9 rounded-lg inline-flex items-center justify-center"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.social.googleDeveloper}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Developer Profile"
              className="icon-link w-9 h-9 rounded-lg inline-flex items-center justify-center"
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.social.email}
              aria-label="Email"
              className="icon-link w-9 h-9 rounded-lg inline-flex items-center justify-center"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs" style={{ color: 'var(--text-subtle)' }}>
          <p>© {year} {siteConfig.name}. Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
          <p>{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
