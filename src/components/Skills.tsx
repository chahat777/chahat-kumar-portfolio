import { Brain, Cloud, Code2, Database, Layout, Server, Smartphone, Wrench } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { SkillGroup, skillGroups } from '../data/portfolioData';

const iconMap: Record<SkillGroup['iconKey'], typeof Code2> = {
  code: Code2,
  layout: Layout,
  server: Server,
  smartphone: Smartphone,
  database: Database,
  brain: Brain,
  wrench: Wrench,
  cloud: Cloud,
};

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical Stack"
          title="Tools, languages & frameworks I build with."
          description="Structured across core software engineering, AI/ML modeling, full-stack web & mobile development, databases, and cloud platforms."
        />

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillGroups.map((group, idx) => {
            const Icon = iconMap[group.iconKey];
            const accent = idx % 2 === 0 ? 'var(--accent-blue)' : 'var(--accent-violet)';
            return (
              <li key={group.id} className="h-full">
                <Reveal delay={idx * 0.04} className="h-full">
                  <div className="surface-card rounded-2xl p-5 sm:p-6 h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: `color-mix(in oklab, ${accent} 14%, transparent)`,
                          color: accent,
                        }}
                      >
                        <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                      </div>
                      <h3 className="font-display font-bold text-base leading-tight" style={{ color: 'var(--text)' }}>
                        {group.category}
                      </h3>
                    </div>

                    <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--text-subtle)' }}>
                      {group.description}
                    </p>

                    <ul className="flex flex-wrap gap-2 mt-auto">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="text-xs font-medium px-2.5 py-1.5 rounded-lg"
                          style={{
                            background: 'var(--surface-2)',
                            border: '1px solid var(--border)',
                            color: 'var(--text)',
                          }}
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
