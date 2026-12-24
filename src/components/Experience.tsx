import { Briefcase, Calendar, Trophy } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { experienceList } from '../data/portfolioData';

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 relative"
      style={{ background: 'color-mix(in oklab, var(--surface) 42%, var(--bg))' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience"
          title="Internships & competitive engineering."
          description="Practical exposure across AI/ML workflows, full-stack web engineering, digital outreach, and national-level hackathon builds."
        />

        <div className="relative">
          {/* Timeline vertical rail */}
          <div
            className="hidden md:block absolute left-6 top-3 bottom-3 w-px"
            style={{
              background:
                'linear-gradient(to bottom, var(--accent-blue), var(--accent-violet), transparent)',
            }}
            aria-hidden="true"
          />

          <ol className="flex flex-col gap-6">
            {experienceList.map((item, idx) => {
              const isHackathon = item.type === 'Competitive Engineering';
              return (
                <li key={item.id} className="relative md:pl-16">
                  {/* Timeline node */}
                  <div
                    className="hidden md:flex absolute left-[11px] top-6 w-[26px] h-[26px] rounded-full items-center justify-center"
                    style={{
                      background: 'var(--bg)',
                      border: `2px solid ${isHackathon ? 'var(--accent-violet)' : 'var(--accent-blue)'}`,
                      color: isHackathon ? 'var(--accent-violet)' : 'var(--accent-blue)',
                    }}
                    aria-hidden="true"
                  >
                    {isHackathon ? <Trophy className="w-3 h-3" /> : <Briefcase className="w-3 h-3" />}
                  </div>

                  <Reveal delay={idx * 0.06}>
                    <article className="surface-card rounded-2xl p-6 sm:p-7">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span
                              className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-medium"
                              style={{
                                background: isHackathon
                                  ? 'color-mix(in oklab, var(--accent-violet) 15%, transparent)'
                                  : 'color-mix(in oklab, var(--accent-blue) 14%, transparent)',
                                color: isHackathon ? 'var(--accent-violet)' : 'var(--accent-blue)',
                              }}
                            >
                              {item.type}
                            </span>
                          </div>
                          <h3 className="font-display font-bold text-xl leading-snug" style={{ color: 'var(--text)' }}>
                            {item.role}
                          </h3>
                          <p className="text-sm font-medium mt-0.5" style={{ color: 'var(--text-muted)' }}>
                            {item.organization}
                          </p>
                        </div>

                        <div
                          className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg shrink-0 self-start tabular-nums"
                          style={{
                            background: 'var(--surface-2)',
                            border: '1px solid var(--border)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          {item.period}
                        </div>
                      </div>

                      <p className="text-sm sm:text-[0.96rem] leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                        {item.summary}
                      </p>

                      <ul className="space-y-2 mb-5">
                        {item.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                              style={{
                                background: isHackathon ? 'var(--accent-violet)' : 'var(--accent-blue)',
                              }}
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <ul className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-md"
                            style={{
                              background: 'var(--surface-2)',
                              color: 'var(--text-subtle)',
                              border: '1px solid var(--border)',
                            }}
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
