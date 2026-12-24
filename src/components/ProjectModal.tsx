import { useEffect, useRef } from 'react';
import { ExternalLink, Github, Info, Layers, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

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
      aria-labelledby="project-modal-title"
      className="portfolio-dialog"
    >
      {project ? (
        <div className="p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {project.flagship ? (
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-semibold"
                    style={{
                      background: 'linear-gradient(135deg, rgba(37,99,235,0.22), rgba(124,58,237,0.22))',
                      color: 'var(--accent-blue)',
                      border: '1px solid color-mix(in oklab, var(--accent-blue) 35%, transparent)',
                    }}
                  >
                    Flagship Project
                  </span>
                ) : null}
                <span className="font-mono text-xs" style={{ color: 'var(--text-subtle)' }}>
                  {project.subtitle}
                </span>
              </div>
              <h1 id="project-modal-title" className="text-2xl sm:text-3xl font-bold leading-tight">
                {project.title}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
              className="w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 cursor-pointer"
              style={{
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
              }}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <ProjectVisual variant={project.visualVariant} compact />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              className="rounded-xl p-4"
              style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
            >
              <h2 className="font-mono text-[11px] uppercase tracking-wider mb-2" style={{ color: 'var(--accent-blue)' }}>
                Problem Context
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {project.problem}
              </p>
            </div>
            <div
              className="rounded-xl p-4"
              style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
            >
              <h2 className="font-mono text-[11px] uppercase tracking-wider mb-2" style={{ color: 'var(--accent-violet)' }}>
                Engineering Approach
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {project.approach}
              </p>
            </div>
          </div>

          <div>
            <h2 className="inline-flex items-center gap-2 font-display font-bold text-base mb-3">
              <Layers className="w-4 h-4" style={{ color: 'var(--accent-blue)' }} aria-hidden="true" />
              Key Design Highlights
            </h2>
            <ul className="space-y-2">
              {project.keyFeatures.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                    style={{ background: 'var(--accent-blue)' }}
                    aria-hidden="true"
                  />
                  {feat}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-wider mb-2.5" style={{ color: 'var(--text-subtle)' }}>
              Tech Stack
            </h2>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="font-mono text-xs px-3 py-1 rounded-lg"
                  style={{
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Links / Honest Editable Placeholder State */}
          <div
            className="rounded-xl p-4 flex flex-col gap-3"
            style={{
              background: 'color-mix(in oklab, var(--accent-blue) 7%, var(--surface-2))',
              border: '1px solid var(--border)',
            }}
          >
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--text)',
                  }}
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  View Source Code
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono"
                  style={{
                    background: 'var(--surface)',
                    border: '1px dashed var(--border-strong)',
                    color: 'var(--text-subtle)',
                  }}
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  Repository link placeholder
                </span>
              )}

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-gradient inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
                >
                  Live Demo
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono"
                  style={{
                    background: 'var(--surface)',
                    border: '1px dashed var(--border-strong)',
                    color: 'var(--text-subtle)',
                  }}
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  Live demo link placeholder
                </span>
              )}
            </div>

            {(!project.githubUrl || !project.liveDemoUrl) ? (
              <p className="inline-flex items-start gap-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--accent-blue)' }} aria-hidden="true" />
                {project.statusNote}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
