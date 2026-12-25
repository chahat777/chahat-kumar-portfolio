import { useEffect, useRef } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface ResumePreviewDialogProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
}

/**
 * Native <dialog> preview modal for the exact supplied public/resume.pdf asset.
 * Allows recruiters to preview inline and download without leaving the portfolio.
 */
export function ResumePreviewDialog({ open, onClose, onDownload }: ResumePreviewDialogProps) {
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
      aria-labelledby="resume-preview-title"
      className="portfolio-dialog"
      style={{ maxWidth: 'min(920px, calc(100vw - 1.5rem))' }}
    >
      <div className="flex flex-col h-[min(86vh,860px)]">
        {/* Header Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 shrink-0"
          style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-alt)' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: 'color-mix(in oklab, var(--accent-blue) 16%, transparent)',
                color: 'var(--accent-blue)',
              }}
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 id="resume-preview-title" className="text-base sm:text-lg font-bold leading-tight truncate">
                {siteConfig.name} — Resume
              </h1>
              <p className="font-mono text-[11px] truncate" style={{ color: 'var(--text-subtle)' }}>
                {siteConfig.resumeFileName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text)',
              }}
            >
              Open Tab
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onDownload}
              className="btn-primary-gradient inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download PDF
            </button>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close resume preview"
              className="w-9 h-9 rounded-xl inline-flex items-center justify-center cursor-pointer"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
              }}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Inline PDF Preview */}
        <div className="flex-1 min-h-0 bg-neutral-900/40 relative">
          {open ? (
            <iframe
              src={`${siteConfig.resumeUrl}#view=FitH`}
              title="Chahat Kumar Resume PDF Preview"
              className="w-full h-full border-0"
            />
          ) : null}
        </div>
      </div>
    </dialog>
  );
}
