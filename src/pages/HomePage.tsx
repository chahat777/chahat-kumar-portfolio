import { lazy, Suspense, useCallback, useState } from 'react';
import { ScrollProgress } from '../components/ScrollProgress';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { BackToTop } from '../components/BackToTop';
import { ResumeNoticeDialog } from '../components/ResumeDialog';
import { ResumePreviewDialog } from '../components/ResumePreviewDialog';
import { ScrollStars } from '../components/motion/ScrollStars';
import { siteConfig } from '../config/siteConfig';

// Lazy-load below-the-fold sections for faster initial load & clean chunk splitting
const About = lazy(() => import('../components/About').then((m) => ({ default: m.About })));
const Experience = lazy(() => import('../components/Experience').then((m) => ({ default: m.Experience })));
const Projects = lazy(() => import('../components/Projects').then((m) => ({ default: m.Projects })));
const CloudSection = lazy(() => import('../components/CloudSection').then((m) => ({ default: m.CloudSection })));
const Skills = lazy(() => import('../components/Skills').then((m) => ({ default: m.Skills })));
const Achievements = lazy(() => import('../components/Achievements').then((m) => ({ default: m.Achievements })));
const Contact = lazy(() => import('../components/Contact').then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import('../components/Footer').then((m) => ({ default: m.Footer })));

function SectionFallback({ minHeight = '24rem' }: { minHeight?: string }) {
  return (
    <div
      style={{ minHeight }}
      className="w-full flex items-center justify-center"
      aria-hidden="true"
    />
  );
}

export function HomePage() {
  const [resumeDialogOpen, setResumeDialogOpen] = useState(false);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);

  const checkResumeExists = useCallback(async () => {
    try {
      const response = await fetch(siteConfig.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      return response.ok && contentType.toLowerCase().includes('pdf');
    } catch {
      return false;
    }
  }, []);

  const handleDownloadResume = useCallback(async () => {
    const exists = await checkResumeExists();
    if (exists) {
      const anchor = document.createElement('a');
      anchor.href = siteConfig.resumeUrl;
      anchor.download = siteConfig.resumeFileName;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      return;
    }
    setResumeDialogOpen(true);
  }, [checkResumeExists]);

  const handlePreviewResume = useCallback(async () => {
    const exists = await checkResumeExists();
    if (exists) {
      setResumePreviewOpen(true);
      return;
    }
    setResumeDialogOpen(true);
  }, [checkResumeExists]);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Subtle cinematic film grain texture + scroll-reactive falling stars */}
      <div className="film-grain" aria-hidden="true" />
      <ScrollStars />

      <ScrollProgress />
      <Navbar onDownloadResume={handleDownloadResume} />

      <main className="flex-1 relative z-10">
        <Hero
          onDownloadResume={handleDownloadResume}
          onPreviewResume={handlePreviewResume}
        />

        <div className="section-divider max-w-7xl mx-auto" aria-hidden="true" />
        <Suspense fallback={<SectionFallback minHeight="38rem" />}>
          <About />
        </Suspense>

        <div className="section-divider max-w-7xl mx-auto" aria-hidden="true" />
        <Suspense fallback={<SectionFallback minHeight="42rem" />}>
          <Experience />
        </Suspense>

        <div className="section-divider max-w-7xl mx-auto" aria-hidden="true" />
        <Suspense fallback={<SectionFallback minHeight="44rem" />}>
          <Projects />
        </Suspense>

        <div className="section-divider max-w-7xl mx-auto" aria-hidden="true" />
        <Suspense fallback={<SectionFallback minHeight="32rem" />}>
          <CloudSection />
        </Suspense>

        <div className="section-divider max-w-7xl mx-auto" aria-hidden="true" />
        <Suspense fallback={<SectionFallback minHeight="30rem" />}>
          <Skills />
        </Suspense>

        <div className="section-divider max-w-7xl mx-auto" aria-hidden="true" />
        <Suspense fallback={<SectionFallback minHeight="34rem" />}>
          <Achievements />
        </Suspense>

        <div className="section-divider max-w-7xl mx-auto" aria-hidden="true" />
        <Suspense fallback={<SectionFallback minHeight="34rem" />}>
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={<SectionFallback minHeight="10rem" />}>
        <Footer />
      </Suspense>

      <BackToTop />

      <ResumeNoticeDialog open={resumeDialogOpen} onClose={() => setResumeDialogOpen(false)} />
      <ResumePreviewDialog
        open={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
        onDownload={handleDownloadResume}
      />
    </div>
  );
}
