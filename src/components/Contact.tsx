import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { siteConfig } from '../config/siteConfig';
import { SpotlightCard } from './motion/SpotlightCard';
import { Magnetic } from './motion/Magnetic';

interface SubmittedPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const announceTimerRef = useRef<number | undefined>(undefined);
  const announcedFieldRef = useRef<HTMLElement | null>(null);

  const [emailCopied, setEmailCopied] = useState(false);
  const [summaryCopied, setSummaryCopied] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedPayload | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  // Sync ARIA invalid state + dynamic aria-describedby with CSS :user-invalid (Modern Web Guidance)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    const dirtyState = new WeakMap<Element, { hasInteracted: boolean; hasBlurred: boolean }>();
    const supportsUserInvalid =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('selector(:user-invalid)');

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el: HTMLInputElement | HTMLTextAreaElement) => {
      const errorId = el.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const labelEl = el.labels?.[0];
      const labelText = labelEl ? `${labelEl.textContent?.replace('*', '').trim()}: ` : '';
      window.clearTimeout(announceTimerRef.current);
      announcerRef.current.textContent = '';
      announcedFieldRef.current = el;
      announceTimerRef.current = window.setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = `${labelText}${errorEl.textContent?.trim() ?? ''}`;
        }
      }, 450);
    };

    const syncAria = (target: EventTarget | null, shouldAnnounce = false) => {
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
      if (target.name === 'company_website') return; // honeypot

      const invalid = supportsUserInvalid
        ? target.matches(':user-invalid')
        : target.classList.contains('user-invalid-fallback');

      if (invalid) {
        if (shouldAnnounce && !announced.has(target)) {
          announceError(target);
          announced.add(target);
        }
        target.setAttribute('aria-invalid', 'true');
        linkError(target, true);
        flagged.add(target);
      } else if (flagged.has(target) || target.getAttribute('aria-invalid') !== 'true') {
        target.setAttribute('aria-invalid', 'false');
        linkError(target, false);
        flagged.delete(target);
        announced.delete(target);
        if (announcedFieldRef.current === target && announcerRef.current) {
          window.clearTimeout(announceTimerRef.current);
          announcerRef.current.textContent = '';
        }
      }
    };

    const updateFallback = (input: HTMLInputElement | HTMLTextAreaElement) => {
      if (supportsUserInvalid) return;
      const valid = input.validity.valid;
      input.classList.toggle('user-invalid-fallback', !valid);
      input.classList.toggle('user-valid-fallback', valid);
    };

    form.querySelectorAll('input, textarea').forEach((el) => {
      if (el instanceof HTMLInputElement && el.name === 'company_website') return;
      el.setAttribute('aria-invalid', 'false');
    });

    const onBlur = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(target, state);
        if (state.hasInteracted) updateFallback(target);
        syncAria(target, true);
      }
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(target, state);
        if (state.hasBlurred) updateFallback(target);
        if (target.hasAttribute('aria-invalid')) syncAria(target, false);
      }
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
        updateFallback(target);
        announced.add(target);
        syncAria(target, false);
      }
    };

    const onReset = () => {
      window.setTimeout(() => {
        form.querySelectorAll('input, textarea').forEach((el) => {
          dirtyState.delete(el);
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          syncAria(el, false);
        });
      });
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);
    form.addEventListener('reset', onReset, true);

    return () => {
      window.clearTimeout(announceTimerRef.current);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
      form.removeEventListener('reset', onReset, true);
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      // Clipboard blocked
    }
  }, []);

  const handleCopySummary = useCallback(async (payload: SubmittedPayload) => {
    const text = `From: ${payload.name} (${payload.email})\nSubject: ${payload.subject}\n\n${payload.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setSummaryCopied(true);
      window.setTimeout(() => setSummaryCopied(false), 2200);
    } catch {
      // Clipboard blocked
    }
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSendError(null);

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      return;
    }

    const data = new FormData(form);
    // Honeypot check
    if (String(data.get('company_website') ?? '').trim().length > 0) {
      return;
    }

    const payload: SubmittedPayload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      subject: String(data.get('subject') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };

    // Public Formspree endpoint (designed for frontend use; zero private secrets exposed)
    if (siteConfig.contactFormEndpoint) {
      setIsSending(true);
      try {
        const res = await fetch(siteConfig.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            _replyto: payload.email,
            _subject: `Portfolio Message: ${payload.subject}`,
            subject: payload.subject,
            message: payload.message,
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setSubmitted(payload);
        form.reset();
        window.setTimeout(() => {
          statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 60);
        if (announcerRef.current) {
          announcerRef.current.textContent = 'Thank you! Your message has been sent successfully.';
        }
      } catch {
        setSendError(
          `Could not send right now. Please try again or email ${siteConfig.email} directly.`
        );
      } finally {
        setIsSending(false);
      }
      return;
    }

    // Zero-backend client-side handoff: validate cleanly and present mailto + copy controls
    setSubmitted(payload);
    form.reset();
    window.setTimeout(() => {
      statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
    if (announcerRef.current) {
      announcerRef.current.textContent = 'Message validated and ready to send via your email app or copy.';
    }
  };

  const mailtoHref = submitted
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(submitted.subject)}&body=${encodeURIComponent(
        `Hi Chahat,\n\n${submitted.message}\n\n— ${submitted.name}\n${submitted.email}`
      )}`
    : siteConfig.social.email;

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Let’s build something meaningful together."
          description="Open to internship opportunities, engineering collaborations, hackathon teams, and thoughtful conversations around AI/ML, full-stack systems, and cloud."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Info Column */}
          <Reveal className="lg:col-span-5 flex flex-col gap-4">
            {/* Email Card */}
            <div className="surface-card rounded-2xl p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: 'color-mix(in oklab, var(--accent-blue) 14%, transparent)',
                    color: 'var(--accent-blue)',
                  }}
                >
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--text-subtle)' }}>
                    Email
                  </p>
                  <a
                    href={siteConfig.social.email}
                    className="text-sm sm:text-[0.95rem] font-semibold truncate block hover:underline"
                    style={{ color: 'var(--text)' }}
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--border)',
                  color: emailCopied ? 'var(--accent-emerald)' : 'var(--text-muted)',
                }}
              >
                {emailCopied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              </button>
            </div>

            {/* Location Card */}
            <div className="surface-card rounded-2xl p-5 flex items-center gap-3.5">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: 'color-mix(in oklab, var(--accent-violet) 14%, transparent)',
                  color: 'var(--accent-violet)',
                }}
              >
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--text-subtle)' }}>
                  Location
                </p>
                <p className="text-sm sm:text-[0.95rem] font-semibold" style={{ color: 'var(--text)' }}>
                  {siteConfig.location}
                </p>
              </div>
            </div>

            {/* Verified Profiles List */}
            <div className="surface-card rounded-2xl p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider mb-3.5" style={{ color: 'var(--text-subtle)' }}>
                Verified Profiles
              </p>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl transition-colors"
                    style={{
                      background: 'var(--surface-2)',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium">
                      <Github className="w-4 h-4" style={{ color: 'var(--accent-blue)' }} aria-hidden="true" />
                      GitHub · chahat777
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" style={{ color: 'var(--text-subtle)' }} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl transition-colors"
                    style={{
                      background: 'var(--surface-2)',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium">
                      <Linkedin className="w-4 h-4" style={{ color: 'var(--accent-blue)' }} aria-hidden="true" />
                      LinkedIn Profile
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" style={{ color: 'var(--text-subtle)' }} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.googleDeveloper}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl transition-colors"
                    style={{
                      background: 'var(--surface-2)',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium">
                      <Globe className="w-4 h-4" style={{ color: 'var(--accent-violet)' }} aria-hidden="true" />
                      Google Developer Profile
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" style={{ color: 'var(--text-subtle)' }} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.nexora}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl transition-colors"
                    style={{
                      background: 'var(--surface-2)',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    <span className="inline-flex items-center gap-2.5 text-sm font-medium">
                      <ExternalLink className="w-4 h-4" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                      NEXORA Career Hub
                    </span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--text-subtle)' }}>
                      nexora-career-hub.xyz
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Accessible Contact Form Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <SpotlightCard className="surface-card rounded-[1.85rem] p-6 sm:p-8">
              <h3 className="font-display font-bold text-xl mb-1.5" style={{ color: 'var(--text)' }}>
                Send a message
              </h3>
              <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
                Fields marked with <span aria-hidden="true">*</span> are required. No backend keys or secrets are exposed on this site.
              </p>

              {submitted ? (
                <div
                  ref={statusRef}
                  role="status"
                  className="rounded-2xl p-5 sm:p-6 flex flex-col gap-4 scroll-mt-28"
                  style={{
                    background: 'color-mix(in oklab, var(--accent-emerald) 10%, var(--surface-2))',
                    border: '1px solid color-mix(in oklab, var(--accent-emerald) 35%, var(--border))',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-8 h-8 rounded-full inline-flex items-center justify-center"
                      style={{ background: 'color-mix(in oklab, var(--accent-emerald) 20%, transparent)', color: 'var(--accent-emerald)' }}
                    >
                      <Check className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <p className="font-display font-bold text-base" style={{ color: 'var(--text)' }}>
                      {siteConfig.contactFormEndpoint ? 'Message sent!' : 'Message ready to send'}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {siteConfig.contactFormEndpoint
                      ? 'Thank you for reaching out! Your message has been sent.'
                      : 'Because this static portfolio intentionally runs without a hidden backend or exposed API keys, launch your email client below with the prefilled message or copy it to clipboard.'}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {!siteConfig.contactFormEndpoint ? (
                      <a
                        href={mailtoHref}
                        className="btn-primary-gradient inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        Open in Email App
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => handleCopySummary(submitted)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                      style={{
                        background: 'var(--surface)',
                        border: '1px solid var(--border-strong)',
                        color: 'var(--text)',
                      }}
                    >
                      {summaryCopied ? (
                        <>
                          <Check className="w-4 h-4" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          Copy Message
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="inline-flex items-center px-3.5 py-2.5 rounded-xl text-sm font-medium cursor-pointer"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Write another
                    </button>
                  </div>
                </div>
              ) : null}

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                aria-labelledby="contact-heading"
                className={submitted ? 'mt-6 space-y-5' : 'space-y-5'}
              >
                {/* Honeypot anti-spam field hidden from assistive tech */}
                <div className="visually-hidden" aria-hidden="true">
                  <label htmlFor="company_website">Website</label>
                  <input
                    id="company_website"
                    name="company_website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: 'var(--text)' }}
                    >
                      Full name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      placeholder="Your name"
                      data-error="contact-name-error"
                      className="form-control"
                    />
                    <div id="contact-name-error" className="field-error-msg">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Please enter your name (at least 2 characters).</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium mb-1"
                      style={{ color: 'var(--text)' }}
                    >
                      Email address <span aria-hidden="true">*</span>
                    </label>
                    <span
                      id="contact-email-hint"
                      className="block text-xs mb-1.5"
                      style={{ color: 'var(--text-subtle)' }}
                    >
                      Format: you@example.com
                    </span>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder="you@example.com"
                      aria-describedby="contact-email-hint"
                      data-error="contact-email-error"
                      className="form-control"
                    />
                    <div id="contact-email-error" className="field-error-msg">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Enter an email address in the format you@example.com.</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium mb-1.5"
                    style={{ color: 'var(--text)' }}
                  >
                    Subject <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    minLength={3}
                    maxLength={120}
                    placeholder="Internship opportunity / Collaboration / Question"
                    data-error="contact-subject-error"
                    className="form-control"
                  />
                  <div id="contact-subject-error" className="field-error-msg">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Please add a short subject (at least 3 characters).</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium mb-1"
                    style={{ color: 'var(--text)' }}
                  >
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <span
                    id="contact-message-hint"
                    className="block text-xs mb-1.5"
                    style={{ color: 'var(--text-subtle)' }}
                  >
                    Minimum 10 characters.
                  </span>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={2000}
                    rows={5}
                    placeholder="Tell me a bit about the role, project, or idea..."
                    aria-describedby="contact-message-hint"
                    data-error="contact-message-error"
                    className="form-control resize-y"
                  />
                  <div id="contact-message-error" className="field-error-msg">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Please enter a message of at least 10 characters.</span>
                  </div>
                </div>

                {sendError ? (
                  <p role="alert" className="text-sm flex items-center gap-2" style={{ color: 'var(--accent-danger)' }}>
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {sendError}
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <Magnetic strength={0.18}>
                    <button
                      type="submit"
                      disabled={isSending}
                      className="btn-primary-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-70"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      {isSending
                        ? 'Sending...'
                        : siteConfig.contactFormEndpoint
                          ? 'Send Message'
                          : 'Prepare Message'}
                    </button>
                  </Magnetic>
                  <span className="text-xs" style={{ color: 'var(--text-subtle)' }}>
                    {siteConfig.contactFormEndpoint
                      ? 'Direct delivery via Formspree · Zero exposed secrets'
                      : 'Client-side validated · No automated email sent without backend'}
                  </span>
                </div>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>

      {/* Single polite live region for accessible error announcements */}
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />
    </section>
  );
}
