import { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  variant: ProjectItem['visualVariant'];
  compact?: boolean;
}

/**
 * Abstract architectural UI schematics representing each project's domain.
 * Contains zero fabricated metrics or fake performance results.
 */
export function ProjectVisual({ variant, compact = false }: ProjectVisualProps) {
  const heightClass = compact ? 'h-48' : 'h-60 sm:h-72 lg:h-full lg:min-h-[300px]';

  if (variant === 'multi-ai') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-2xl overflow-hidden flex items-center justify-center p-5 sm:p-6`}
        style={{
          background:
            'linear-gradient(145deg, rgba(37,99,235,0.16) 0%, rgba(15,18,28,0.92) 48%, rgba(124,58,237,0.2) 100%)',
          border: '1px solid rgba(96,165,250,0.22)',
        }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-45" />
        <div className="relative z-10 w-full max-w-md flex flex-col gap-3">
          {/* Prompt bar */}
          <div
            className="rounded-xl px-3.5 py-2.5 flex items-center gap-2.5"
            style={{
              background: 'rgba(15, 19, 30, 0.85)',
              border: '1px solid rgba(255,255,255,0.14)',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="font-mono text-[11px] text-slate-300 truncate">
              prompt: &quot;Explain attention mechanisms concisely&quot;
            </span>
          </div>

          {/* 3 side-by-side response lanes */}
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { name: 'Model A', color: '#60A5FA' },
              { name: 'Model B', color: '#A78BFA' },
              { name: 'Model C', color: '#34D399' },
            ].map((lane, i) => (
              <div
                key={lane.name}
                className="rounded-xl p-2.5 sm:p-3 flex flex-col gap-2"
                style={{
                  background: 'rgba(15, 19, 30, 0.82)',
                  border: `1px solid ${lane.color}40`,
                }}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[10px] font-semibold" style={{ color: lane.color }}>
                    {lane.name}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: lane.color }} />
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 rounded-full bg-white/15 w-full" />
                  <div className="h-1.5 rounded-full bg-white/12" style={{ width: i === 1 ? '88%' : '76%' }} />
                  <div className="h-1.5 rounded-full bg-white/10" style={{ width: i === 2 ? '68%' : '90%' }} />
                  <div className="h-1.5 rounded-full bg-white/8 w-2/3" />
                </div>
                <div
                  className="mt-1 h-5 rounded-md flex items-center justify-center font-mono text-[9px] text-slate-300"
                  style={{ background: `${lane.color}18`, border: `1px solid ${lane.color}30` }}
                >
                  Compare
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'disaster') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-2xl overflow-hidden flex items-center justify-center p-5`}
        style={{
          background:
            'linear-gradient(145deg, rgba(139,92,246,0.16) 0%, rgba(13,16,26,0.92) 60%, rgba(59,130,246,0.14) 100%)',
          border: '1px solid rgba(167,139,250,0.22)',
        }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="relative z-10 flex items-center gap-5 w-full max-w-sm justify-center">
          {/* Radar graphic */}
          <svg viewBox="0 0 120 120" className="w-28 h-28 shrink-0">
            <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(96,165,250,0.25)" strokeWidth="1" />
            <circle cx="60" cy="60" r="34" fill="none" stroke="rgba(167,139,250,0.35)" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="60" cy="60" r="18" fill="none" stroke="rgba(96,165,250,0.45)" strokeWidth="1" />
            <line x1="10" y1="60" x2="110" y2="60" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <line x1="60" y1="10" x2="60" y2="110" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <path d="M60 60 L96 28 A50 50 0 0 0 60 10 Z" fill="rgba(96,165,250,0.2)" />
            <circle cx="78" cy="40" r="4" fill="#F87171" />
            <circle cx="42" cy="70" r="3.5" fill="#FBBF24" />
            <circle cx="60" cy="60" r="3" fill="#60A5FA" />
          </svg>
          <div className="flex flex-col gap-2 flex-1 min-w-0">
            {[
              { label: 'Signal Stream', status: 'Active', color: '#60A5FA' },
              { label: 'Risk Triage', status: 'Layered', color: '#A78BFA' },
              { label: 'Alert View', status: 'Ready', color: '#34D399' },
            ].map((row) => (
              <div
                key={row.label}
                className="rounded-lg px-3 py-2 flex items-center justify-between gap-2"
                style={{ background: 'rgba(15, 19, 30, 0.85)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <span className="font-mono text-[10px] text-slate-300 truncate">{row.label}</span>
                <span
                  className="font-mono text-[9px] px-1.5 py-0.5 rounded shrink-0"
                  style={{ color: row.color, background: `${row.color}20` }}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'water') {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-2xl overflow-hidden flex items-center justify-center p-5`}
        style={{
          background:
            'linear-gradient(145deg, rgba(14,165,233,0.18) 0%, rgba(13,17,28,0.94) 55%, rgba(37,99,235,0.18) 100%)',
          border: '1px solid rgba(56,189,248,0.22)',
        }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="relative z-10 w-full max-w-xs flex flex-col gap-3">
          <div className="flex items-center justify-between font-mono text-[10px] text-sky-300/90">
            <span>usage_log.schema</span>
            <span>Daily Tracking</span>
          </div>
          <div
            className="rounded-xl p-4 flex items-end justify-between gap-2 h-24"
            style={{ background: 'rgba(15, 19, 30, 0.84)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            {[42, 65, 50, 78, 56, 48, 38].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md"
                style={{
                  height: `${h}%`,
                  background: i === 3
                    ? 'linear-gradient(to top, #2563EB, #38BDF8)'
                    : 'rgba(56,189,248,0.38)',
                }}
              />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div
              className="rounded-lg px-3 py-1.5 font-mono text-[10px] text-slate-300 text-center"
              style={{ background: 'rgba(15, 19, 30, 0.78)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              MySQL / SQLite
            </div>
            <div
              className="rounded-lg px-3 py-1.5 font-mono text-[10px] text-sky-300 text-center"
              style={{ background: 'rgba(56,189,248,0.12)', border: '1px solid rgba(56,189,248,0.25)' }}
            >
              Habit Insights
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${heightClass} rounded-2xl overflow-hidden flex items-center justify-center p-5`}
      style={{
        background:
          'linear-gradient(145deg, rgba(16,185,129,0.14) 0%, rgba(13,17,28,0.94) 55%, rgba(59,130,246,0.16) 100%)',
        border: '1px solid rgba(52,211,153,0.22)',
      }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="relative z-10 w-full max-w-xs flex flex-col gap-2.5">
        <div className="flex items-center justify-between font-mono text-[10px] text-emerald-300/90">
          <span>cropsense_pipeline.py</span>
          <span>Scikit-learn</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['Soil NPK', 'Moisture', 'Climate'].map((label) => (
            <div
              key={label}
              className="rounded-lg py-2 px-1.5 text-center font-mono text-[10px] text-slate-300"
              style={{ background: 'rgba(15, 19, 30, 0.85)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              {label}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center py-0.5">
          <div className="w-px h-4 bg-emerald-400/50" />
        </div>
        <div
          className="rounded-xl px-4 py-2.5 flex items-center justify-between"
          style={{
            background: 'rgba(16, 185, 129, 0.14)',
            border: '1px solid rgba(52, 211, 153, 0.3)',
          }}
        >
          <span className="font-mono text-[10px] text-emerald-200 font-medium">ML Advisory Engine</span>
          <span className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200">
            Predict
          </span>
        </div>
      </div>
    </div>
  );
}
