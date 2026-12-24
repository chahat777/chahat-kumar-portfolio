import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  Cloud,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { cyclingRoles } from '../data/portfolioData';

interface HeroProps {
  onDownloadResume: () => void;
}

export function Hero({ onDownloadResume }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % cyclingRoles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const showProfileImage = Boolean(siteConfig.profileImageUrl && !imageError);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Abstract architectural technology background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-pattern opacity-90 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_38%,#000_25%,transparent_100%)]" />
        <div
          className="ambient-orb absolute -top-28 left-[12%] w-[440px] h-[440px] sm:w-[620px] sm:h-[620px] rounded-full blur-[110px]"
          style={{ background: 'var(--glow-blue)' }}
        />
        <div
          className="ambient-orb-delayed absolute top-24 -right-24 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full blur-[120px]"
          style={{ background: 'var(--glow-violet)' }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{ background: 'linear-gradient(to top, var(--bg), transparent)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-6"
              style={{
                background: 'color-mix(in oklab, var(--accent-blue) 11%, var(--surface))',
                border: '1px solid color-mix(in oklab, var(--accent-blue) 28%, var(--border))',
                color: 'var(--text)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: 'var(--accent-emerald)' }}
                aria-hidden="true"
              />
              <span>Pre-final Year · B.Tech CSE (AI &amp; ML) · 2024–2028</span>
            </motion.div>

            <motion.h1
              id="main-content"
              tabIndex={-1}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-[2.4rem] sm:text-5xl xl:text-[3.75rem] font-extrabold tracking-[-0.035em] leading-[1.06] mb-6 focus:outline-none"
              style={{ color: 'var(--text)' }}
            >
              Building Intelligent Solutions{' '}
              <span className="text-gradient">for a Smarter Digital World.</span>
            </motion.h1>

            {/* Name + Animated Role */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-5 text-base sm:text-lg"
            >
              <span className="font-display font-bold" style={{ color: 'var(--text)' }}>
                {siteConfig.name}
              </span>
              <span style={{ color: 'var(--text-subtle)' }} aria-hidden="true">
                /
              </span>
              <span className="inline-flex items-center min-h-[1.75rem] overflow-hidden" aria-live="off">
                {prefersReducedMotion ? (
                  <span className="font-mono text-sm sm:text-[0.95rem] font-medium" style={{ color: 'var(--accent-blue)' }}>
                    AI/ML Developer · Full Stack · Cloud
                  </span>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={cyclingRoles[roleIndex]}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="font-mono text-sm sm:text-[0.95rem] font-medium inline-block"
                      style={{ color: 'var(--accent-blue)' }}
                    >
                      {cyclingRoles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                )}
              </span>
              <span className="visually-hidden">
                Roles: {siteConfig.roleHeadline}. Founder of NEXORA Career Hub.
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="text-base sm:text-[1.08rem] leading-[1.7] max-w-2xl mb-8"
              style={{ color: 'var(--text-muted)' }}
            >
              Computer Science undergraduate at <strong className="font-semibold" style={{ color: 'var(--text)' }}>COER University, Uttarakhand</strong> focused on turning applied machine learning, full-stack web engineering, and Google Cloud fundamentals into clean, dependable software. Founder of{' '}
              <a
                href={siteConfig.social.nexora}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline decoration-[var(--accent-blue)]/50 underline-offset-4 hover:decoration-[var(--accent-blue)] transition-colors"
                style={{ color: 'var(--text)' }}
              >
                NEXORA Career Hub
              </a>{' '}
              and a 3× hackathon winner driven by practical problem solving.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 mb-9"
            >
              <a
                href="#projects"
                className="btn-primary-gradient inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
              >
                View My Projects
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--text)',
                }}
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download Resume
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold transition-colors"
                style={{ color: 'var(--text-muted)' }}
              >
                Let&apos;s Connect
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Verified Social Strip + Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-6 w-full"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <div className="flex items-center gap-2">
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chahat Kumar on GitHub"
                  className="icon-link w-9 h-9 rounded-lg inline-flex items-center justify-center"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chahat Kumar on LinkedIn"
                  className="icon-link w-9 h-9 rounded-lg inline-flex items-center justify-center"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.social.googleDeveloper}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chahat Kumar Google Developer Profile"
                  className="icon-link w-9 h-9 rounded-lg inline-flex items-center justify-center"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.social.email}
                  aria-label="Email Chahat Kumar"
                  className="icon-link w-9 h-9 rounded-lg inline-flex items-center justify-center"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <span
                className="inline-flex items-center gap-1.5 text-xs font-medium"
                style={{ color: 'var(--text-subtle)' }}
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {siteConfig.location}
              </span>
            </motion.div>
          </div>

          {/* Right Column: Editorial Profile Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px]">
              {/* Subtle glowing gradient frame behind portrait */}
              <div
                className="absolute -inset-1 rounded-[2rem] opacity-55 blur-xl pointer-events-none"
                style={{
                  background: 'linear-gradient(145deg, rgba(59,130,246,0.45), rgba(139,92,246,0.35), transparent 72%)',
                }}
                aria-hidden="true"
              />

              <div
                className="relative rounded-[1.75rem] p-4 sm:p-5 overflow-hidden surface-card"
                style={{
                  border: '1px solid var(--border-strong)',
                }}
              >
                {/* Top technical bar */}
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px]" style={{ color: 'var(--text-subtle)' }}>
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--accent-blue)' }} aria-hidden="true" />
                    profile.portrait
                  </span>
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{
                      background: 'var(--surface-2)',
                      color: 'var(--text-muted)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    2024–2028
                  </span>
                </div>

                {/* Portrait / Monogram Placeholder */}
                <div
                  className="relative aspect-[4/4.4] rounded-2xl overflow-hidden flex flex-col items-center justify-center"
                  style={{
                    background: 'linear-gradient(160deg, color-mix(in oklab, var(--accent-blue) 12%, var(--surface-2)) 0%, var(--surface-2) 55%, color-mix(in oklab, var(--accent-violet) 14%, var(--surface-2)) 100%)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {showProfileImage ? (
                    <img
                      src={siteConfig.profileImageUrl!}
                      alt="Portrait of Chahat Kumar"
                      width={800}
                      height={880}
                      loading="eager"
                      decoding="async"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <>
                      <div
                        className="absolute inset-0 bg-grid-pattern opacity-70"
                        aria-hidden="true"
                      />
                      <svg
                        viewBox="0 0 320 320"
                        className="absolute inset-0 w-full h-full opacity-30"
                        aria-hidden="true"
                      >
                        <circle cx="160" cy="146" r="108" fill="none" stroke="url(#heroRing)" strokeWidth="1" strokeDasharray="5 6" />
                        <circle cx="160" cy="146" r="78" fill="none" stroke="url(#heroRing)" strokeWidth="0.9" />
                        <defs>
                          <linearGradient id="heroRing" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#60A5FA" />
                            <stop offset="100%" stopColor="#A78BFA" />
                          </linearGradient>
                        </defs>
                      </svg>

                      <div className="relative z-10 flex flex-col items-center text-center px-6">
                        <div
                          className="w-28 h-28 rounded-3xl flex items-center justify-center font-display text-4xl font-extrabold tracking-tight text-white shadow-2xl mb-5"
                          style={{
                            background: 'linear-gradient(135deg, #2563EB 0%, #4F46E5 55%, #8B5CF6 100%)',
                            boxShadow: '0 20px 50px -15px rgba(79, 70, 229, 0.55)',
                          }}
                        >
                          {siteConfig.initials}
                        </div>
                        <p className="font-display text-lg font-bold tracking-tight" style={{ color: 'var(--text)' }}>
                          {siteConfig.name}
                        </p>
                        <p className="text-xs mt-1 max-w-[220px]" style={{ color: 'var(--text-muted)' }}>
                          Profile photo placeholder · Add <code className="font-mono text-[11px]">public/profile.jpg</code>
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Verified compact credential strip inside card */}
                <div className="grid grid-cols-3 gap-2 mt-4">
                  <div
                    className="rounded-xl px-2.5 py-2.5 text-center"
                    style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                  >
                    <Award className="w-3.5 h-3.5 mx-auto mb-1" style={{ color: 'var(--accent-blue)' }} aria-hidden="true" />
                    <div className="font-display font-bold text-sm tabular-nums" style={{ color: 'var(--text)' }}>
                      3×
                    </div>
                    <div className="text-[10px] leading-tight" style={{ color: 'var(--text-subtle)' }}>
                      Hackathon Wins
                    </div>
                  </div>
                  <div
                    className="rounded-xl px-2.5 py-2.5 text-center"
                    style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                  >
                    <Cloud className="w-3.5 h-3.5 mx-auto mb-1" style={{ color: 'var(--accent-violet)' }} aria-hidden="true" />
                    <div className="font-display font-bold text-sm tabular-nums" style={{ color: 'var(--text)' }}>
                      5945+
                    </div>
                    <div className="text-[10px] leading-tight" style={{ color: 'var(--text-subtle)' }}>
                      GCP Points
                    </div>
                  </div>
                  <a
                    href={siteConfig.social.nexora}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl px-2.5 py-2.5 text-center transition-colors hover:border-[var(--border-strong)] block"
                    style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                  >
                    <Sparkles className="w-3.5 h-3.5 mx-auto mb-1" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                    <div className="font-display font-bold text-sm" style={{ color: 'var(--text)' }}>
                      Founder
                    </div>
                    <div className="text-[10px] leading-tight" style={{ color: 'var(--text-subtle)' }}>
                      NEXORA Hub
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
