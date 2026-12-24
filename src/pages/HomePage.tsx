import { useCallback, useState } from 'react';
import { ScrollProgress } from '../components/ScrollProgress';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Experience } from '../components/Experience';
import { Projects } from '../components/Projects';
import { CloudSection } from '../components/CloudSection';
import { Skills } from '../components/Skills';
import { Achievements } from '../components/Achievements';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { BackToTop } from '../components/BackToTop';
import { ResumeNoticeDialog } from '../components/ResumeDialog';
import { siteConfig } from '../config/siteConfig';

export function HomePage() {
  const [resumeDialogOpen, setResumeDialogOpen] = useState(false);

  const handleDownloadResume = useCallback(async () => {
    try {
      const response = await fetch(siteConfig.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const anchor = document.createElement('a');
        anchor.href = siteConfig.resumeUrl;
        anchor.download = siteConfig.resumeFileName;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        return;
      }
    } catch {
      // Fall through to dialog explaining exact setup step
    }
    setResumeDialogOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgress />
      <Navbar onDownloadResume={handleDownloadResume} />

      <main className="flex-1">
        <Hero onDownloadResume={handleDownloadResume} />
        <About />
        <Experience />
        <Projects />
        <CloudSection />
        <Skills />
        <Achievements />
        <Contact />
      </main>

      <Footer />
      <BackToTop />

      <ResumeNoticeDialog open={resumeDialogOpen} onClose={() => setResumeDialogOpen(false)} />
    </div>
  );
}
