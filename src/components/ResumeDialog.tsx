import { useEffect, useRef } from 'react';
import { FileText, Mail, X, ExternalLink, Info } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface ResumeNoticeDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeNoticeDialog({ open, onClose }: ResumeNoticeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light dismiss for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const onPointerDown = (e: PointerEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      pressedOutside = isOutside(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    const onCloseEvent = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    dialog.addEventListener('close', onCloseEvent);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
      dialog.removeEventListener('close', onCloseEvent);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="resume-dialog-title"
      className="portfolio-dialog max-w-lg"
    >
      <div className="p-6 sm:p-8 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: 'color-mix(in oklab, var(--accent-blue) 14%, transparent)',
                color: 'var(--accent-blue)',
              }}
            >
              <FileText className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 id="resume-dialog-title" className="text-xl font-bold leading-tight">
                Resume PDF Setup Pending
              </h1>
              <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
                Exact supplied file not yet placed in repository
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close resume dialog"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer"
            style={{
              color: 'var(--text-muted)',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
            }}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div
          className="rounded-xl p-4 text-sm leading-relaxed flex gap-3"
          style={{
            background: 'color-mix(in oklab, var(--accent-blue) 8%, var(--surface-2))',
            border: '1px solid var(--border)',
            color: 'var(--text-muted)',
          }}
        >
          <Info className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-blue)' }} aria-hidden="true" />
          <div>
            <p className="font-medium mb-1.5" style={{ color: 'var(--text)' }}>
              No fabricated resume was generated.
            </p>
            <p>
              To enable instant downloads with your exact original CV, copy your PDF into{' '}
              <code
                className="font-mono text-xs px-1.5 py-0.5 rounded"
                style={{ background: 'var(--surface)', color: 'var(--text)' }}
              >
                public/resume.pdf
              </code>{' '}
              and redeploy. The Download CV button will automatically serve that file.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={`mailto:${siteConfig.email}?subject=Resume%20Request%20%E2%80%94%20Chahat%20Kumar`}
            className="btn-primary-gradient inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            Request via Email
          </a>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
            style={{
              background: 'var(--surface-2)',
              color: 'var(--text)',
              border: '1px solid var(--border-strong)',
            }}
          >
            View LinkedIn Profile
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </dialog>
  );
}
