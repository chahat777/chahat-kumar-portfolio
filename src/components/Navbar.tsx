import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import { useTheme } from '../hooks/useTheme';
import { Magnetic } from './motion/Magnetic';

interface NavbarProps {
  onDownloadResume: () => void;
}

export function Navbar({ onDownloadResume }: NavbarProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const sectionIds = siteConfig.navLinks.map((l) => l.id);

    const updateActive = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y < 160) {
        setActiveId('');
        return;
      }

      const probeLine = window.innerHeight * 0.36;
      let current = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeLine && rect.bottom > probeLine * 0.35) {
          current = id;
        }
      }

      // If near the very bottom of the page, highlight Contact cleanly
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 48) {
        const lastId = sectionIds[sectionIds.length - 1];
        if (document.getElementById(lastId)) {
          current = lastId;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'glass-panel border-t-0 border-x-0 shadow-lg shadow-black/15'
          : 'bg-transparent border-b border-transparent'
      }`}
      style={
        mobileOpen
          ? {
              background: 'var(--bg-alt)',
              borderBottom: '1px solid var(--border-strong)',
            }
          : undefined
      }
    >
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Monogram Brand */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 shrink-0"
          aria-label="Chahat Kumar — Home"
        >
          <span
            className="w-9 h-9 rounded-xl inline-flex items-center justify-center font-display text-sm font-extrabold tracking-tight text-white shadow-md transition-transform duration-200 group-hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #5B8CFF 0%, #9875FF 100%)',
            }}
          >
            {siteConfig.initials}
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display font-bold text-sm tracking-tight" style={{ color: 'var(--text)' }}>
              {siteConfig.name}
            </span>
            <span className="font-mono text-[10px] mt-0.5" style={{ color: 'var(--text-subtle)' }}>
              AI/ML · Full Stack
            </span>
          </span>
        </a>

        {/* Desktop Nav with sliding layoutId active pill */}
        <nav aria-label="Primary" className="hidden lg:flex items-center">
          <ul
            className="flex items-center gap-0.5 p-1 rounded-2xl"
            style={{
              background: scrolled ? 'transparent' : 'color-mix(in oklab, var(--surface) 45%, transparent)',
              border: scrolled ? '1px solid transparent' : '1px solid var(--border)',
            }}
          >
            {siteConfig.navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="relative px-3.5 py-2 rounded-xl text-sm font-medium transition-colors block z-10"
                    style={{
                      color: isActive ? 'var(--text)' : 'var(--text-muted)',
                    }}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl -z-10"
                        style={{
                          background: 'color-mix(in oklab, var(--accent-blue) 16%, var(--surface))',
                          border: '1px solid color-mix(in oklab, var(--accent-blue) 32%, transparent)',
                        }}
                        aria-hidden="true"
                      />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Magnetic strength={0.22}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="w-10 h-10 rounded-xl inline-flex items-center justify-center transition-colors hover:border-[var(--border-strong)] cursor-pointer"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
              }}
            >
              <span className="theme-icon-dark items-center justify-center" aria-hidden="true">
                <Sun className="w-[18px] h-[18px]" />
              </span>
              <span className="theme-icon-light items-center justify-center" aria-hidden="true">
                <Moon className="w-[18px] h-[18px]" />
              </span>
            </button>
          </Magnetic>

          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={onDownloadResume}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all hover:border-[var(--accent-blue)] cursor-pointer"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text)',
              }}
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </button>
          </Magnetic>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden w-10 h-10 rounded-xl inline-flex items-center justify-center cursor-pointer"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (solid high-contrast surface) */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden px-4 pb-6 pt-2 shadow-2xl"
            style={{
              background: 'var(--bg-alt)',
              borderBottom: '1px solid var(--border-strong)',
            }}
          >
            <ul className="flex flex-col gap-1">
              {siteConfig.navLinks.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.03 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'true' : undefined}
                      className="flex items-center justify-between px-4 py-3 rounded-xl text-[0.95rem] font-medium transition-colors"
                      style={{
                        color: isActive ? 'var(--text)' : 'var(--text-muted)',
                        background: isActive
                          ? 'color-mix(in oklab, var(--accent-blue) 14%, var(--surface))'
                          : 'transparent',
                      }}
                    >
                      {item.label}
                      {isActive ? (
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ background: 'var(--accent-blue)' }}
                          aria-hidden="true"
                        />
                      ) : null}
                    </a>
                  </motion.li>
                );
              })}
            </ul>
            <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadResume();
                }}
                className="w-full btn-primary-gradient inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download Resume
              </button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
