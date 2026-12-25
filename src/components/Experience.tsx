import { useRef } from 'react';
import { Briefcase, Calendar, Megaphone, Trophy } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { experienceList } from '../data/portfolioData';
import { SpotlightCard } from './motion/SpotlightCard';

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 relative"
      style={{ background: 'color-mix(in oklab, var(--bg-alt) 85%, var(--bg))' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience"
          title="Internships & competitive engineering."
          description="Practical exposure across AI/ML workflows, full-stack web engineering, digital outreach, and national-level hackathon builds."
        />

        <div ref={timelineRef} className="relative">
          {/* Static background timeline rail */}
          <div
            className="hidden md:block absolute left-6 top-3 bottom-3 w-[2px] rounded-full"
            style={{ background: 'var(--border)' }}
            aria-hidden="true"
          />

          {/* Scroll-linked animated glowing spine */}
          <motion.div
            className="hidden md:block absolute left-6 top-3 bottom-3 w-[2px] rounded-full origin-top"
            style={{
              scaleY: prefersReducedMotion ? 1 : scaleY,
              background:
                'linear-gradient(to bottom, var(--accent-blue) 0%, var(--accent-violet) 65%, color-mix(in oklab, var(--accent-violet) 30%, transparent) 100%)',
              boxShadow: '0 0 12px rgba(91, 140, 255, 0.5)',
            }}
            aria-hidden="true"
          />

          <ol className="flex flex-col gap-6">
            {experienceList.map((item, idx) => {
              const isHackathon = item.type === 'Competitive Engineering';
              const isLeadership = item.type === 'Leadership';
              const accent = isHackathon
                ? 'var(--accent-violet)'
                : isLeadership
                  ? 'var(--accent-emerald)'
                  : 'var(--accent-blue)';
              return (
                <li key={item.id} className="relative md:pl-16">
                  {/* Glowing timeline node */}
                  <motion.div
                    initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0.75, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="hidden md:flex absolute left-[10px] top-6 w-[30px] h-[30px] rounded-full items-center justify-center"
                    style={{
                      background: 'var(--bg)',
                      border: `2px solid ${accent}`,
                      color: accent,
                      boxShadow: `0 0 18px color-mix(in oklab, ${accent} 40%, transparent)`,
                    }}
                    aria-hidden="true"
                  >
                    {isHackathon ? (
                      <Trophy className="w-3.5 h-3.5" />
                    ) : isLeadership ? (
                      <Megaphone className="w-3.5 h-3.5" />
                    ) : (
                      <Briefcase className="w-3.5 h-3.5" />
                    )}
                  </motion.div>

                  <Reveal delay={idx * 0.06}>
                    <SpotlightCard as="article" className="surface-card rounded-2xl p-6 sm:p-7">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span
                              className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-medium"
                              style={{
                                background: `color-mix(in oklab, ${accent} 15%, transparent)`,
                                color: accent,
                              }}
                            >
                              {item.type}
                            </span>
                            {item.location ? (
                              <span
                                className="font-mono text-[10px] px-2 py-0.5 rounded-full"
                                style={{
                                  background: 'var(--surface-2)',
                                  color: 'var(--text-subtle)',
                                  border: '1px solid var(--border)',
                                }}
                              >
                                {item.location}
                              </span>
                            ) : null}
                          </div>
                          <h3
                            className="font-display font-bold text-xl leading-snug"
                            style={{ color: 'var(--text)' }}
                          >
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

                      <p
                        className="text-sm sm:text-[0.96rem] leading-relaxed mb-4"
                        style={{ color: 'var(--text-muted)' }}
                      >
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
                              style={{ background: accent }}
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
                            className="font-mono text-[11px] px-2.5 py-1 rounded-md transition-colors hover:border-[var(--border-strong)]"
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
                    </SpotlightCard>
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
