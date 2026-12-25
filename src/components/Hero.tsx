import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  Cloud,
  Download,
  Eye,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { AmbientCanvas } from './motion/AmbientCanvas';
import { Magnetic } from './motion/Magnetic';

interface HeroProps {
  onDownloadResume: () => void;
  onPreviewResume: () => void;
}

const heroRoles = ['AI/ML Developer', 'Full Stack Developer', 'Cloud Enthusiast'];
const heroFirstName = 'CHAHAT';
const heroLastName = 'KUMAR';

export function Hero({ onDownloadResume, onPreviewResume }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  // Subtle scroll-linked parallax on the portrait frame and scroll cue fade
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 48]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 24]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % heroRoles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !sectionRef.current || !glowRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.transform = `translate3d(${x - 280}px, ${y - 280}px, 0)`;
    glowRef.current.style.opacity = '1';
  };

  const handlePointerLeave = () => {
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
  };

  const showProfileImage = Boolean(siteConfig.profileImageUrl && !imageError);

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden"
    >
      {/* Layered Cinematic Ambient Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-pattern opacity-85 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_40%,#000_22%,transparent_100%)]" />
        <AmbientCanvas />

        {/* Subtle mouse-responsive spotlight orb */}
        <div
          ref={glowRef}
          className="hidden md:block absolute top-0 left-0 w-[560px] h-[560px] rounded-full blur-[130px] opacity-0 transition-opacity duration-500 will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(91,140,255,0.22) 0%, rgba(152,117,255,0.12) 45%, transparent 72%)',
          }}
        />

        <div
          className="ambient-orb absolute -top-28 left-[8%] w-[420px] h-[420px] sm:w-[600px] sm:h-[600px] rounded-full blur-[120px]"
          style={{ background: 'var(--glow-blue)' }}
        />
        <div
          className="ambient-orb-delayed absolute top-28 -right-24 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full blur-[130px]"
          style={{ background: 'var(--glow-violet)' }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{ background: 'linear-gradient(to top, var(--bg), transparent)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Kinetic Editorial Identity */}
          <motion.div
            style={{ y: contentY }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-medium mb-6"
              style={{
                background: 'color-mix(in oklab, var(--accent-blue) 10%, var(--surface))',
                border: '1px solid color-mix(in oklab, var(--accent-blue) 28%, var(--border))',
                color: 'var(--text)',
              }}
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!prefersReducedMotion ? (
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ background: 'var(--accent-emerald)' }}
                  />
                ) : null}
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ background: 'var(--accent-emerald)' }}
                />
              </span>
              <span>Pre-final Year · B.Tech CSE (AI &amp; ML) · 2024–2028</span>
            </motion.div>

            {/* Monumental Staggered CHAHAT KUMAR Heading */}
            <h1
              id="main-content"
              tabIndex={-1}
              className="font-display font-extrabold tracking-[-0.045em] leading-[0.94] mb-5 focus:outline-none text-[clamp(2.85rem,7.2vw,5.4rem)]"
              style={{ color: 'var(--text)' }}
              aria-label="Chahat Kumar"
            >
              <span className="block overflow-hidden pb-1" aria-hidden="true">
                {heroFirstName.split('').map((char, idx) => (
                  <motion.span
                    key={`f-${idx}`}
                    initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 42 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.04 + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
              <span className="block overflow-hidden pb-2" aria-hidden="true">
                {heroLastName.split('').map((char, idx) => (
                  <motion.span
                    key={`l-${idx}`}
                    initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.24 + idx * 0.048,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block text-gradient"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>

            {/* Animated Role Cycling */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.38 }}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4 text-base sm:text-lg"
            >
              <span
                className="font-mono text-xs sm:text-sm uppercase tracking-[0.16em]"
                style={{ color: 'var(--text-subtle)' }}
              >
                Role
              </span>
              <span
                className="w-6 h-px"
                style={{ background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-violet))' }}
                aria-hidden="true"
              />
              <span
                className="relative inline-grid items-center min-h-[2.1rem] overflow-hidden"
                aria-live="off"
              >
                {prefersReducedMotion ? (
                  <span className="font-mono text-sm sm:text-base font-semibold leading-snug" style={{ color: 'var(--accent-blue)' }}>
                    AI/ML Developer · Full Stack Developer · Cloud Enthusiast
                  </span>
                ) : (
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.span
                      key={heroRoles[roleIndex]}
                      initial={{ opacity: 0, y: 7 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -7 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="font-mono text-sm sm:text-base font-semibold leading-snug inline-block whitespace-nowrap col-start-1 row-start-1"
                      style={{ color: 'var(--accent-blue)' }}
                    >
                      {heroRoles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                )}
              </span>
              <span className="visually-hidden">
                Roles: {siteConfig.roleHeadline}. Founder of NEXORA Career Hub.
              </span>
            </motion.div>

            {/* Editorial Value Statement */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44 }}
              className="text-lg sm:text-xl font-display font-semibold tracking-tight mb-3"
              style={{ color: 'var(--text)' }}
            >
              Building Intelligent Solutions for a Smarter Digital World.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-sm sm:text-[1.02rem] leading-[1.72] max-w-xl mb-8"
              style={{ color: 'var(--text-muted)' }}
            >
              Computer Science undergraduate at{' '}
              <strong className="font-semibold" style={{ color: 'var(--text)' }}>
                COER University, Uttarakhand
              </strong>{' '}
              crafting applied AI/ML systems, full-stack web apps, and Google Cloud solutions. Founder of{' '}
              <a
                href={siteConfig.social.nexora}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline decoration-[var(--accent-blue)]/50 underline-offset-4 hover:decoration-[var(--accent-blue)] transition-colors"
                style={{ color: 'var(--text)' }}
              >
                NEXORA Career Hub
              </a>{' '}
              and a 3× hackathon winner.
            </motion.p>

            {/* Magnetic CTA Controls */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.56 }}
              className="flex flex-wrap items-center gap-3 mb-9"
            >
              <Magnetic strength={0.2}>
                <a
                  href="#projects"
                  className="btn-primary-gradient inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
                >
                  View My Projects
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </Magnetic>

              <Magnetic strength={0.16}>
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all hover:border-[var(--border-strong)] cursor-pointer"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text)',
                  }}
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download Resume
                </button>
              </Magnetic>

              <button
                type="button"
                onClick={onPreviewResume}
                className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors hover:text-[var(--text)] cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                Preview CV
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1 px-3 py-3 rounded-xl text-sm font-medium transition-colors hover:text-[var(--text)]"
                style={{ color: 'var(--text-muted)' }}
              >
                Let&apos;s Connect
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Social Strip + Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.62 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-6 w-full max-w-xl"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <div className="flex items-center gap-2">
                <Magnetic strength={0.28}>
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chahat Kumar on GitHub"
                    className="icon-link w-9 h-9 rounded-lg inline-flex items-center justify-center"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                  </a>
                </Magnetic>
                <Magnetic strength={0.28}>
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chahat Kumar on LinkedIn"
                    className="icon-link w-9 h-9 rounded-lg inline-flex items-center justify-center"
                  >
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </a>
                </Magnetic>
                <Magnetic strength={0.28}>
                  <a
                    href={siteConfig.social.googleDeveloper}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chahat Kumar Google Developer Profile"
                    className="icon-link w-9 h-9 rounded-lg inline-flex items-center justify-center"
                  >
                    <Globe className="w-4 h-4" aria-hidden="true" />
                  </a>
                </Magnetic>
                <Magnetic strength={0.28}>
                  <a
                    href={siteConfig.social.email}
                    aria-label="Email Chahat Kumar"
                    className="icon-link w-9 h-9 rounded-lg inline-flex items-center justify-center"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </a>
                </Magnetic>
              </div>

              <span
                className="inline-flex items-center gap-1.5 text-xs font-medium"
                style={{ color: 'var(--text-subtle)' }}
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {siteConfig.location}
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column: Cinematic Executive Portrait Frame */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[392px]">
              {/* Subtle geometric halo ring behind card */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-[2.5rem] opacity-55 blur-2xl"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(91,140,255,0.38), rgba(152,117,255,0.28), transparent 72%)',
                }}
                aria-hidden="true"
              />

              <div className="animated-border-card relative rounded-[1.85rem] p-4 sm:p-5 overflow-hidden shadow-2xl">
                {/* Top technical bar */}
                <div className="flex items-center justify-between mb-3.5">
                  <span
                    className="inline-flex items-center gap-2 font-mono text-[11px]"
                    style={{ color: 'var(--text-subtle)' }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: 'var(--accent-blue)' }}
                      aria-hidden="true"
                    />
                    chahat.kumar
                  </span>
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                    style={{
                      background: 'var(--surface-2)',
                      color: 'var(--text-muted)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    B.Tech 24–28
                  </span>
                </div>

                {/* Executive Portrait */}
                <div
                  className="relative aspect-[4/4.4] rounded-2xl overflow-hidden flex flex-col items-center justify-center group"
                  style={{
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {showProfileImage ? (
                    <>
                      <img
                        src={siteConfig.profileImageUrl!}
                        alt="Portrait of Chahat Kumar wearing a tailored black formal blazer"
                        width={800}
                        height={880}
                        loading="eager"
                        decoding="async"
                        onError={() => setImageError(true)}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(8,10,16,0.52) 0%, transparent 100%)',
                        }}
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    <div
                      className="w-28 h-28 rounded-3xl flex items-center justify-center font-display text-4xl font-extrabold text-white"
                      style={{ background: 'linear-gradient(135deg, #5B8CFF, #9875FF)' }}
                    >
                      {siteConfig.initials}
                    </div>
                  )}
                </div>

                {/* Verified compact credential strip */}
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

      {/* Elegant Animated Scroll Indicator */}
      <motion.a
        href="#about"
        style={{ opacity: scrollHintOpacity, color: 'var(--text-subtle)' }}
        className="hidden sm:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono uppercase tracking-[0.2em] transition-colors hover:text-[var(--text)]"
        aria-label="Scroll to About section"
      >
        <span>Scroll</span>
        <span
          className="w-5 h-8 rounded-full flex justify-center pt-1.5"
          style={{ border: '1.5px solid var(--border-strong)' }}
          aria-hidden="true"
        >
          <span
            className="scroll-indicator-dot w-1 h-1.5 rounded-full"
            style={{ background: 'var(--accent-blue)' }}
          />
        </span>
      </motion.a>
    </section>
  );
}
