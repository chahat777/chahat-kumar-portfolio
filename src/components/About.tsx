import { ExternalLink, GraduationCap, MapPin, Calendar, Rocket, Brain, Code2, Cloud, Trophy } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { educationData, focusPillars } from '../data/portfolioData';
import { siteConfig } from '../config/siteConfig';

const pillarIcons = [Brain, Code2, Cloud, Trophy];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-heading"
          eyebrow="About"
          title="Engineering at the intersection of AI, web systems, and cloud."
          description="Authentic builder mindset shaped by internships, hackathons, hands-on cloud labs, and community leadership."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative */}
          <Reveal className="lg:col-span-7 flex flex-col gap-5">
            <p className="text-base sm:text-[1.06rem] leading-[1.78]" style={{ color: 'var(--text-muted)' }}>
              I&apos;m <strong className="font-semibold" style={{ color: 'var(--text)' }}>Chahat Kumar</strong>, a pre-final-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at <strong className="font-semibold" style={{ color: 'var(--text)' }}>COER University, Uttarakhand</strong> (2024–2028).
            </p>
            <p className="text-base sm:text-[1.06rem] leading-[1.78]" style={{ color: 'var(--text-muted)' }}>
              My work revolves around practical problem solving: combining Python-based machine learning pipelines with clean full-stack web interfaces in React and Django, backed by relational databases and continuous learning across Google Cloud Platform. Through back-to-back internships in Artificial Intelligence and Full Stack Web Development at Codec Technologies, alongside national-level hackathons where I have earned 3 wins, I&apos;ve developed the habit of shipping structured, demonstrable solutions under real constraints.
            </p>
            <p className="text-base sm:text-[1.06rem] leading-[1.78]" style={{ color: 'var(--text-muted)' }}>
              Beyond coursework and personal builds, I&apos;m committed to growing alongside other aspiring technologists. I stay active in developer ecosystems such as the NVIDIA Community and Google Cloud Arcade, continuously strengthening my depth in applied AI, cloud analytics, and modern software engineering.
            </p>

            {/* NEXORA Founder Highlight Card */}
            <div
              className="mt-2 rounded-2xl p-5 sm:p-6 flex items-start gap-4 surface-card"
              style={{
                background: 'linear-gradient(135deg, color-mix(in oklab, var(--accent-blue) 9%, var(--surface)) 0%, color-mix(in oklab, var(--accent-violet) 7%, var(--surface)) 100%)',
                borderColor: 'color-mix(in oklab, var(--accent-blue) 28%, var(--border))',
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: 'color-mix(in oklab, var(--accent-blue) 16%, transparent)',
                  color: 'var(--accent-blue)',
                }}
              >
                <Rocket className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-display font-bold text-base sm:text-lg" style={{ color: 'var(--text)' }}>
                    Founder · NEXORA Career Hub
                  </h3>
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{
                      background: 'color-mix(in oklab, var(--accent-violet) 16%, transparent)',
                      color: 'var(--accent-violet)',
                    }}
                  >
                    Initiative
                  </span>
                </div>
                <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>
                  Leading a student-focused career and learning initiative centered on clarity, skill growth, and helping peers navigate opportunities across technology and software engineering.
                </p>
                <a
                  href={siteConfig.social.nexora}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-85"
                  style={{ color: 'var(--accent-blue)' }}
                >
                  Visit nexora-career-hub.xyz
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Education + Focus Summary */}
          <Reveal delay={0.1} className="lg:col-span-5 flex flex-col gap-5">
            {/* Education Card */}
            <article className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: 'color-mix(in oklab, var(--accent-violet) 15%, transparent)',
                    color: 'var(--accent-violet)',
                  }}
                >
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: 'var(--text-subtle)' }}>
                  Education
                </span>
              </div>

              <h3 className="font-display font-bold text-xl leading-snug mb-1.5" style={{ color: 'var(--text)' }}>
                {educationData.institution}
              </h3>
              <p className="text-sm font-medium mb-4" style={{ color: 'var(--accent-blue)' }}>
                {educationData.degree}
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs mb-5" style={{ color: 'var(--text-muted)' }}>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {educationData.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {educationData.location}
                </span>
              </div>

              <div className="pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                <p className="font-mono text-[11px] uppercase tracking-wider mb-2.5" style={{ color: 'var(--text-subtle)' }}>
                  Core Focus Areas
                </p>
                <ul className="flex flex-wrap gap-2">
                  {educationData.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="text-xs px-2.5 py-1 rounded-lg"
                      style={{
                        background: 'var(--surface-2)',
                        color: 'var(--text-muted)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Quick Facts Card */}
            <div className="surface-card rounded-2xl p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider mb-3" style={{ color: 'var(--text-subtle)' }}>
                Current Stage
              </p>
              <p className="font-display font-semibold text-base mb-1" style={{ color: 'var(--text)' }}>
                {educationData.stage}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Open to software engineering, AI/ML, full-stack, and cloud internships, collaborative builds, and hackathon teams.
              </p>
            </div>
          </Reveal>
        </div>

        {/* 4 Core Pillars */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {focusPillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx];
            return (
              <li key={pillar.title}>
                <Reveal delay={idx * 0.06} className="h-full">
                  <div className="surface-card rounded-2xl p-5 h-full flex flex-col gap-3">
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
                    <h3 className="font-display font-bold text-base" style={{ color: 'var(--text)' }}>
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
