import { useState } from 'react';
import { Brain, Cloud, Code2, Database, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { SpotlightCard } from './motion/SpotlightCard';

interface ConstellationGroup {
  id: string;
  label: string;
  description: string;
  icon: typeof Code2;
  accent: string;
  skills: string[];
}

const constellationGroups: ConstellationGroup[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    description: 'Core languages for algorithmic problem solving, scripting, and software engineering.',
    icon: Code2,
    accent: 'var(--accent-blue)',
    skills: ['Python', 'C++', 'Java', 'JavaScript'],
  },
  {
    id: 'web',
    label: 'Frontend & Backend',
    description: 'Modern responsive web interfaces, backend APIs, and cross-platform mobile apps.',
    icon: Layers,
    accent: 'var(--accent-violet)',
    skills: ['HTML', 'CSS', 'React', 'Django', 'Flutter'],
  },
  {
    id: 'databases',
    label: 'Databases',
    description: 'Relational database design and analytical SQL querying at cloud scale.',
    icon: Database,
    accent: 'var(--accent-emerald)',
    skills: ['MySQL', 'SQLite', 'BigQuery', 'SQL'],
  },
  {
    id: 'ai-ml',
    label: 'AI/ML & Data Science',
    description: 'Data preparation, exploratory analysis, visualization, and machine learning pipelines.',
    icon: Brain,
    accent: 'var(--accent-blue)',
    skills: [
      'Machine Learning',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Scikit-learn',
      'Data Preprocessing',
    ],
  },
  {
    id: 'cloud-tools',
    label: 'Cloud & Tools',
    description: 'Cloud platforms, managed APIs, version control, and daily engineering workflows.',
    icon: Cloud,
    accent: 'var(--accent-violet)',
    skills: [
      'Google Cloud Platform',
      'Cloud Healthcare API',
      'Google Cloud Arcade',
      'Git',
      'VS Code',
      'IntelliJ IDEA',
      'Postman',
    ],
  },
];

const filterTabs = [
  { id: 'all', label: 'All Domains' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Full Stack' },
  { id: 'ai-ml', label: 'AI/ML' },
  { id: 'cloud-tools', label: 'Cloud & Tools' },
  { id: 'databases', label: 'Databases' },
];

export function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleGroups =
    activeTab === 'all'
      ? constellationGroups
      : constellationGroups.filter((g) => g.id === activeTab);

  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <SectionHeading
            id="skills-heading"
            eyebrow="Technical Stack"
            title="Interactive skills constellation."
            description="Organized cleanly across core engineering domains — zero arbitrary percentage bars."
            className="mb-0"
          />

          {/* Interactive Category Filter */}
          <div
            role="group"
            aria-label="Filter skills by domain"
            className="inline-flex flex-wrap gap-1 p-1.5 rounded-2xl self-start lg:self-end shrink-0"
            style={{
              background: 'var(--bg-alt)',
              border: '1px solid var(--border)',
            }}
          >
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className="relative px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer z-10"
                  style={{ color: isActive ? '#FFFFFF' : 'var(--text-muted)' }}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl -z-10"
                      style={{
                        background: 'linear-gradient(135deg, #5B8CFF 0%, #9875FF 100%)',
                        boxShadow: '0 8px 20px -8px rgba(91, 140, 255, 0.7)',
                      }}
                      aria-hidden="true"
                    />
                  ) : null}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`grid grid-cols-1 gap-5 ${
              visibleGroups.length === 1
                ? 'max-w-2xl'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {visibleGroups.map((group, idx) => {
              const Icon = group.icon;
              return (
                <li
                  key={group.id}
                  className={`h-full ${
                    activeTab === 'all' && group.id === 'ai-ml' ? 'lg:col-span-2' : ''
                  }`}
                >
                  <Reveal delay={idx * 0.05} className="h-full">
                    <SpotlightCard className="surface-card rounded-2xl p-6 h-full flex flex-col">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            style={{
                              background: `color-mix(in oklab, ${group.accent} 14%, transparent)`,
                              color: group.accent,
                              border: `1px solid color-mix(in oklab, ${group.accent} 28%, transparent)`,
                            }}
                          >
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <div>
                            <h3
                              className="font-display font-bold text-lg leading-tight"
                              style={{ color: 'var(--text)' }}
                            >
                              {group.label}
                            </h3>
                            <span
                              className="font-mono text-[10px] uppercase tracking-wider"
                              style={{ color: 'var(--text-subtle)' }}
                            >
                              {group.skills.length} tools
                            </span>
                          </div>
                        </div>
                      </div>

                      <p
                        className="text-sm leading-relaxed mb-5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {group.description}
                      </p>

                      {/* Constellation Node Chips */}
                      <ul className="flex flex-wrap gap-2.5 mt-auto">
                        {group.skills.map((skill) => (
                          <li key={skill}>
                            <span
                              className="group inline-flex items-center gap-2 text-xs sm:text-[0.82rem] font-medium px-3 py-1.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                              style={{
                                background: 'var(--surface-2)',
                                border: '1px solid var(--border)',
                                color: 'var(--text)',
                              }}
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full transition-transform duration-200 group-hover:scale-125"
                                style={{ background: group.accent }}
                                aria-hidden="true"
                              />
                              {skill}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </Reveal>
                </li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}
