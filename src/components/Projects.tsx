import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { ProjectItem, ProjectCategory, projectsList } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { ProjectModal } from './ProjectModal';
import { SpotlightCard } from './motion/SpotlightCard';
import { Magnetic } from './motion/Magnetic';

const filterOptions: ProjectCategory[] = ['All', 'Flagship', 'AI/ML', 'Full Stack'];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeFilter === 'All'
      ? projectsList
      : projectsList.filter((project) => project.category.includes(activeFilter));

  const flagship = filtered.find((p) => p.flagship);
  const others = filtered.filter((p) => !p.flagship);

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <SectionHeading
            id="projects-heading"
            eyebrow="Selected Work"
            title="Projects built for real-world clarity."
            description="Practical AI/ML and full-stack software systems. Verified GitHub links only — no invented metrics or fake URLs."
            className="mb-0"
          />

          {/* Sliding layoutId Filter Tabs */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1 p-1.5 rounded-2xl self-start md:self-end shrink-0"
            style={{
              background: 'var(--bg-alt)',
              border: '1px solid var(--border)',
            }}
          >
            {filterOptions.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className="relative px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer z-10"
                  style={{
                    color: isSelected ? '#FFFFFF' : 'var(--text-muted)',
                  }}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl -z-10"
                      style={{
                        background: 'linear-gradient(135deg, #5B8CFF 0%, #9875FF 100%)',
                        boxShadow: '0 8px 20px -8px rgba(91, 140, 255, 0.7)',
                      }}
                      aria-hidden="true"
                    />
                  ) : null}
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Flagship Full-Width Animated Border Showcase */}
            {flagship ? (
              <Reveal className="mb-7">
                <SpotlightCard
                  as="article"
                  tilt
                  className="animated-border-card rounded-[1.85rem] p-5 sm:p-7 lg:p-8 shadow-2xl"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
                    <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-start">
                      <span
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full font-semibold mb-4"
                        style={{
                          background: 'color-mix(in oklab, var(--accent-blue) 16%, transparent)',
                          color: 'var(--accent-blue)',
                          border: '1px solid color-mix(in oklab, var(--accent-blue) 32%, transparent)',
                        }}
                      >
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        Flagship Project
                      </span>

                      <h3
                        className="font-display font-bold text-2xl sm:text-3xl leading-tight mb-3"
                        style={{ color: 'var(--text)' }}
                      >
                        {flagship.title}
                      </h3>
                      <p
                        className="text-sm sm:text-[1.02rem] leading-relaxed mb-5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {flagship.summary}
                      </p>

                      <ul className="flex flex-wrap gap-2 mb-6">
                        {flagship.stack.map((tech) => (
                          <li
                            key={tech}
                            className="font-mono text-xs px-2.5 py-1 rounded-lg"
                            style={{
                              background: 'var(--surface-2)',
                              border: '1px solid var(--border)',
                              color: 'var(--text-muted)',
                            }}
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-3 w-full">
                        <Magnetic strength={0.18}>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(flagship)}
                            className="btn-primary-gradient inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                          >
                            Inspect Case Study
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </Magnetic>

                        {flagship.githubUrl ? (
                          <a
                            href={flagship.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors hover:border-[var(--accent-blue)]"
                            style={{
                              background: 'var(--surface-2)',
                              border: '1px solid var(--border-strong)',
                              color: 'var(--text)',
                            }}
                          >
                            <Github className="w-4 h-4" aria-hidden="true" />
                            Code
                          </a>
                        ) : (
                          <span
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono"
                            style={{
                              background: 'var(--surface-2)',
                              border: '1px dashed var(--border-strong)',
                              color: 'var(--text-subtle)',
                            }}
                          >
                            <Github className="w-3.5 h-3.5" aria-hidden="true" />
                            Repo link editable
                          </span>
                        )}

                        {flagship.liveDemoUrl ? (
                          <a
                            href={flagship.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-medium"
                            style={{
                              background: 'var(--surface-2)',
                              border: '1px solid var(--border-strong)',
                              color: 'var(--text)',
                            }}
                          >
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            Live Demo
                          </a>
                        ) : null}
                      </div>
                    </div>

                    <div className="lg:col-span-6 order-1 lg:order-2 h-full">
                      <div className="transition-transform duration-500 ease-out hover:scale-[1.015]">
                        <ProjectVisual variant={flagship.visualVariant} />
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ) : null}

            {/* Remaining Projects Grid */}
            {others.length > 0 ? (
              <ul
                className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${
                  others.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
                }`}
              >
                {others.map((project, idx) => (
                  <li key={project.id} className="h-full">
                    <Reveal delay={idx * 0.06} className="h-full">
                      <SpotlightCard
                        as="article"
                        tilt
                        className="surface-card rounded-2xl p-5 flex flex-col h-full group hover:-translate-y-1"
                      >
                        <div className="overflow-hidden rounded-2xl">
                          <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                            <ProjectVisual variant={project.visualVariant} compact />
                          </div>
                        </div>

                        <div className="pt-5 flex flex-col flex-1">
                          <div className="flex flex-wrap gap-1.5 mb-2.5">
                            {project.category.map((cat) => (
                              <span
                                key={cat}
                                className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full"
                                style={{
                                  background: 'color-mix(in oklab, var(--accent-blue) 12%, transparent)',
                                  color: 'var(--accent-blue)',
                                }}
                              >
                                {cat}
                              </span>
                            ))}
                          </div>

                          <h3
                            className="font-display font-bold text-xl leading-snug mb-2"
                            style={{ color: 'var(--text)' }}
                          >
                            {project.title}
                          </h3>

                          <p
                            className="text-sm leading-relaxed mb-4 flex-1"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {project.summary}
                          </p>

                          <ul className="flex flex-wrap gap-1.5 mb-5">
                            {project.stack.slice(0, 4).map((tech) => (
                              <li
                                key={tech}
                                className="font-mono text-[11px] px-2 py-0.5 rounded-md"
                                style={{
                                  background: 'var(--surface-2)',
                                  color: 'var(--text-subtle)',
                                  border: '1px solid var(--border)',
                                }}
                              >
                                {tech}
                              </li>
                            ))}
                            {project.stack.length > 4 ? (
                              <li
                                className="font-mono text-[11px] px-2 py-0.5 rounded-md"
                                style={{
                                  background: 'var(--surface-2)',
                                  color: 'var(--text-subtle)',
                                  border: '1px solid var(--border)',
                                }}
                              >
                                +{project.stack.length - 4}
                              </li>
                            ) : null}
                          </ul>

                          <div
                            className="pt-4 mt-auto flex items-center justify-between gap-2"
                            style={{ borderTop: '1px solid var(--border)' }}
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors cursor-pointer"
                              style={{ color: 'var(--accent-blue)' }}
                            >
                              View Details
                              <ArrowUpRight
                                className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </button>

                            {project.githubUrl ? (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} source code on GitHub`}
                                className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg transition-colors hover:text-[var(--accent-blue)]"
                                style={{
                                  background: 'var(--surface-2)',
                                  border: '1px solid var(--border)',
                                  color: 'var(--text-muted)',
                                }}
                              >
                                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                                Code
                              </a>
                            ) : (
                              <span
                                className="font-mono text-[11px]"
                                style={{ color: 'var(--text-subtle)' }}
                              >
                                Links pending
                              </span>
                            )}
                          </div>
                        </div>
                      </SpotlightCard>
                    </Reveal>
                  </li>
                ))}
              </ul>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
