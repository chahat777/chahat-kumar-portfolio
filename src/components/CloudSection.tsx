import { Cloud, Database, ExternalLink, HeartPulse, Sparkles, Trophy } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { cloudHighlights } from '../data/portfolioData';
import { siteConfig } from '../config/siteConfig';

const areaIcons = [Database, HeartPulse, Trophy, Sparkles];

export function CloudSection() {
  return (
    <section
      id="cloud"
      className="py-20 sm:py-28 relative overflow-hidden"
      style={{ background: 'color-mix(in oklab, var(--surface) 44%, var(--bg))' }}
    >
      {/* Subtle cloud radial accent */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] rounded-full blur-[130px] opacity-40"
        style={{ background: 'linear-gradient(120deg, var(--glow-blue), var(--glow-violet))' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          id="cloud-heading"
          eyebrow="Google Cloud"
          title="Hands-on cloud, data analytics & Generative AI."
          description="Practical lab experience built through Google Cloud Arcade, SQL analytics in BigQuery, domain APIs, and Generative AI learning tracks."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Primary Credential Card */}
          <Reveal className="lg:col-span-5">
            <div
              className="surface-card rounded-[1.75rem] p-7 sm:p-8 h-full flex flex-col justify-between relative overflow-hidden"
              style={{
                background:
                  'linear-gradient(160deg, color-mix(in oklab, var(--accent-blue) 12%, var(--surface)) 0%, var(--surface) 60%, color-mix(in oklab, var(--accent-violet) 12%, var(--surface)) 100%)',
                borderColor: 'color-mix(in oklab, var(--accent-blue) 34%, var(--border))',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-8">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{
                      background: 'color-mix(in oklab, var(--accent-blue) 18%, transparent)',
                      color: 'var(--accent-blue)',
                    }}
                  >
                    <Cloud className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span
                    className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full"
                    style={{
                      background: 'var(--surface-2)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {cloudHighlights.program}
                  </span>
                </div>

                <div className="mb-3">
                  <span className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums text-gradient">
                    {cloudHighlights.points}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl mb-1.5" style={{ color: 'var(--text)' }}>
                  {cloudHighlights.pointsLabel}
                </h3>
                <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
                  {cloudHighlights.pointsNote}. Earned through sustained hands-on quests across cloud infrastructure, analytical SQL, APIs, and AI learning paths.
                </p>
              </div>

              <div className="pt-5" style={{ borderTop: '1px solid var(--border)' }}>
                <a
                  href={siteConfig.social.googleDeveloper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-gradient inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-semibold"
                >
                  Open Google Developer Profile
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* 2x2 Cloud Focus Grid */}
          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {cloudHighlights.focusAreas.map((area, idx) => {
              const Icon = areaIcons[idx];
              return (
                <li key={area.title} className="h-full">
                  <Reveal delay={idx * 0.06} className="h-full">
                    <div className="surface-card rounded-2xl p-6 h-full flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{
                            background: 'var(--surface-2)',
                            border: '1px solid var(--border)',
                            color: idx % 2 === 0 ? 'var(--accent-blue)' : 'var(--accent-violet)',
                          }}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span
                          className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                          style={{
                            background: 'var(--surface-2)',
                            color: 'var(--text-subtle)',
                            border: '1px solid var(--border)',
                          }}
                        >
                          {area.tag}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg" style={{ color: 'var(--text)' }}>
                        {area.title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {area.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
