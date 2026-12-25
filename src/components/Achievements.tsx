import { Award, BadgeCheck, Cloud, Code, Trophy, Users } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { AchievementItem, achievementsList } from '../data/portfolioData';
import { SpotlightCard } from './motion/SpotlightCard';

const categoryMeta: Record<AchievementItem['category'], { icon: typeof Trophy; colorVar: string }> = {
  Award: { icon: Trophy, colorVar: 'var(--accent-blue)' },
  'Cloud & AI': { icon: Cloud, colorVar: 'var(--accent-violet)' },
  Simulation: { icon: Award, colorVar: 'var(--accent-blue)' },
  Certification: { icon: BadgeCheck, colorVar: 'var(--accent-emerald)' },
  Competition: { icon: Code, colorVar: 'var(--accent-violet)' },
  Community: { icon: Users, colorVar: 'var(--accent-blue)' },
};

export function Achievements() {
  return (
    <section
      id="achievements"
      className="py-20 sm:py-28 relative"
      style={{ background: 'color-mix(in oklab, var(--bg-alt) 85%, var(--bg))' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="achievements-heading"
          eyebrow="Recognition"
          title="Achievements, certifications & developer programs."
          description="Verified milestones spanning competitive hackathons, industry virtual simulations, certifications, and technical communities."
        />

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievementsList.map((item, idx) => {
            const { icon: Icon, colorVar } = categoryMeta[item.category];
            return (
              <li key={item.id} className="h-full">
                <Reveal delay={idx * 0.04} className="h-full">
                  <SpotlightCard
                    as="article"
                    className="surface-card rounded-2xl p-6 h-full flex flex-col gap-3.5 hover:-translate-y-0.5"
                    style={
                      item.featured
                        ? {
                            borderColor: `color-mix(in oklab, ${colorVar} 34%, var(--border))`,
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: `color-mix(in oklab, ${colorVar} 14%, transparent)`,
                          color: colorVar,
                        }}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span
                        className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                        style={{
                          background: 'var(--surface-2)',
                          border: '1px solid var(--border)',
                          color: 'var(--text-subtle)',
                        }}
                      >
                        {item.category}
                      </span>
                    </div>

                    <div>
                      <h3
                        className="font-display font-bold text-lg leading-snug"
                        style={{ color: 'var(--text)' }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs font-medium mt-1" style={{ color: colorVar }}>
                        {item.issuer}
                      </p>
                    </div>

                    <p
                      className="text-sm leading-relaxed mt-auto"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {item.description}
                    </p>
                  </SpotlightCard>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
