import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, Calendar, Compass, ExternalLink, Eye, FolderOpen, Layers, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SmartImage from './SmartImage';
import SoftwareIcon from './SoftwareIcon';
import MediaModal from './MediaModal';

const TABS = [
  { id: 'projects', label: 'Projects', icon: Layers },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'software', label: 'Software & Tools', icon: Wrench },
];

export default function PortfolioSection() {
  const { projects, certificates, softwareCategories } = portfolioData;
  const [activeTab, setActiveTab] = useState('projects');
  const [modalState, setModalState] = useState({ item: null, type: 'project' });
  const prefersReducedMotion = useReducedMotion();
  const baseId = useId();
  const tabRefs = useRef([]);

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % TABS.length;
      setActiveTab(TABS[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + TABS.length) % TABS.length;
      setActiveTab(TABS[prev].id);
      tabRefs.current[prev]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveTab(TABS[0].id);
      tabRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = TABS.length - 1;
      setActiveTab(TABS[last].id);
      tabRefs.current[last]?.focus();
    }
  };

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="relative z-10 px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono-tech mb-3 inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#21D4E5] uppercase">
              <span className="h-px w-8 bg-[#21D4E5]/60" aria-hidden="true" />
              <span>Portfolio</span>
            </p>
            <h2
              id="portfolio-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#EAF8FF] sm:text-5xl"
            >
              Exploring My Creations.
            </h2>
          </div>

          {/* Interactive Tab Switcher */}
          <div
            role="tablist"
            aria-label="Portfolio categories"
            className="inline-flex w-fit shrink-0 flex-wrap gap-1.5 rounded-full border border-[#21D4E5]/25 bg-[#061626]/75 p-1.5 backdrop-blur-xl sm:flex-nowrap"
          >
            {TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  role="tab"
                  id={`${baseId}-tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`${baseId}-panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5 ${
                    isSelected
                      ? 'text-[#020B16]'
                      : 'text-[#8CA8B9] hover:text-[#EAF8FF]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activePortfolioTab"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#21D4E5] to-[#36E0C2] shadow-[0_0_20px_rgba(33,212,229,0.35)]"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Tab Panels */}
        <AnimatePresence mode="wait">
          {/* TAB 1: PROJECTS */}
          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              role="tabpanel"
              id={`${baseId}-panel-projects`}
              aria-labelledby={`${baseId}-tab-projects`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
            >
              {!projects || projects.length === 0 ? (
                <div className="ocean-glass flex flex-col items-center justify-center rounded-3xl px-6 py-20 text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#21D4E5]/30 bg-[#0878C9]/15 text-[#21D4E5] shadow-[0_0_28px_rgba(33,212,229,0.2)]">
                    <Compass className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#EAF8FF]">
                    Your creative journey starts here.
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#8CA8B9]">
                    Add your projects through{' '}
                    <code className="font-mono-tech rounded bg-[#020B16]/70 px-2 py-0.5 text-xs text-[#36E0C2]">
                      portfolioData.js
                    </code>
                    .
                  </p>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {projects.map((project, index) => (
                    <motion.article
                      key={project.id || `${project.title}-${index}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: index * 0.05 }}
                      className="ocean-glass ocean-glass-hover group flex flex-col overflow-hidden rounded-3xl"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden border-b border-[#21D4E5]/15">
                        <SmartImage
                          src={project.thumbnail}
                          alt={project.title}
                          variant="project"
                          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                          placeholderLabel={project.category || 'Project Thumbnail'}
                        />
                        {project.category && (
                          <span className="font-mono-tech absolute top-3 left-3 rounded-full border border-[#21D4E5]/35 bg-[#020B16]/80 px-3 py-1 text-[11px] font-medium text-[#21D4E5] backdrop-blur-md">
                            {project.category}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-display text-xl font-bold text-[#EAF8FF]">
                            {project.title}
                          </h3>
                          {project.date && (
                            <span className="font-mono-tech shrink-0 text-xs text-[#8CA8B9]">
                              {project.date}
                            </span>
                          )}
                        </div>

                        {project.description && (
                          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#8CA8B9]">
                            {project.description}
                          </p>
                        )}

                        {Array.isArray(project.tools) && project.tools.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.tools.map((tool) => (
                              <span
                                key={tool}
                                className="rounded-full border border-[#21D4E5]/20 bg-[#0878C9]/15 px-2.5 py-0.5 text-xs text-[#21D4E5]"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                          <button
                            type="button"
                            onClick={() => setModalState({ item: project, type: 'project' })}
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#21D4E5]/40 bg-[#0878C9]/20 px-4 py-2 text-xs font-semibold text-[#EAF8FF] transition-colors hover:border-[#21D4E5] hover:bg-[#0878C9]/35"
                          >
                            <Eye className="h-3.5 w-3.5 text-[#21D4E5]" aria-hidden="true" />
                            <span>View Project</span>
                          </button>

                          {project.link && project.link.trim() !== '' && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open external link for ${project.title}`}
                              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#36E0C2]/35 px-4 py-2 text-xs font-semibold text-[#36E0C2] transition-colors hover:bg-[#36E0C2]/15"
                            >
                              <span>External Link</span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 2: CERTIFICATES */}
          {activeTab === 'certificates' && (
            <motion.div
              key="certificates"
              role="tabpanel"
              id={`${baseId}-panel-certificates`}
              aria-labelledby={`${baseId}-tab-certificates`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
            >
              {!certificates || certificates.length === 0 ? (
                <div className="ocean-glass flex flex-col items-center justify-center rounded-3xl px-6 py-20 text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#36E0C2]/30 bg-[#36E0C2]/10 text-[#36E0C2] shadow-[0_0_28px_rgba(54,224,194,0.18)]">
                    <FolderOpen className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#EAF8FF]">
                    No certificates displayed yet.
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#8CA8B9]">
                    Add verified certificates and place images in{' '}
                    <code className="font-mono-tech rounded bg-[#020B16]/70 px-2 py-0.5 text-xs text-[#21D4E5]">
                      public/images/certificates/
                    </code>{' '}
                    via{' '}
                    <code className="font-mono-tech rounded bg-[#020B16]/70 px-2 py-0.5 text-xs text-[#36E0C2]">
                      portfolioData.js
                    </code>
                    .
                  </p>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {certificates.map((cert, index) => (
                    <motion.article
                      key={cert.id || `${cert.title}-${index}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: index * 0.05 }}
                      className="ocean-glass ocean-glass-hover group flex flex-col overflow-hidden rounded-3xl"
                    >
                      <div className="relative aspect-[16/11] overflow-hidden border-b border-[#21D4E5]/15">
                        <SmartImage
                          src={cert.image}
                          alt={cert.title}
                          variant="certificate"
                          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                          placeholderLabel="Certificate Image"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-display text-lg font-bold text-[#EAF8FF]">
                          {cert.title}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#8CA8B9]">
                          {cert.issuer && (
                            <span className="font-medium text-[#36E0C2]">{cert.issuer}</span>
                          )}
                          {cert.date && (
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5 text-[#21D4E5]" aria-hidden="true" />
                              <span>{cert.date}</span>
                            </span>
                          )}
                        </div>

                        {cert.description && (
                          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#8CA8B9]">
                            {cert.description}
                          </p>
                        )}

                        <div className="mt-auto pt-5">
                          <button
                            type="button"
                            onClick={() => setModalState({ item: cert, type: 'certificate' })}
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#36E0C2]/40 bg-[#36E0C2]/15 px-4 py-2 text-xs font-semibold text-[#EAF8FF] transition-colors hover:border-[#36E0C2] hover:bg-[#36E0C2]/25"
                          >
                            <Eye className="h-3.5 w-3.5 text-[#36E0C2]" aria-hidden="true" />
                            <span>View Certificate</span>
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 3: SOFTWARE & TOOLS */}
          {activeTab === 'software' && (
            <motion.div
              key="software"
              role="tabpanel"
              id={`${baseId}-panel-software`}
              aria-labelledby={`${baseId}-tab-software`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="space-y-10"
            >
              {softwareCategories.map((category) => (
                <div key={category.id}>
                  <div className="mb-5 flex items-center gap-3">
                    <h3 className="font-mono-tech text-xs font-semibold tracking-[0.22em] text-[#21D4E5] uppercase">
                      {category.label}
                    </h3>
                    <span className="h-px flex-1 bg-gradient-to-r from-[#21D4E5]/35 to-transparent" />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {category.items.map((tool, index) => (
                      <motion.div
                        key={tool.id || tool.name}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.04 }}
                        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                        className="ocean-glass ocean-glass-hover flex items-center gap-4 rounded-2xl p-5"
                      >
                        <SoftwareIcon iconKey={tool.iconKey} className="h-12 w-12 shrink-0" />
                        <div className="min-w-0">
                          <p className="font-display text-base font-semibold text-[#EAF8FF]">
                            {tool.name}
                          </p>
                          <p className="font-mono-tech mt-0.5 text-[11px] tracking-wider text-[#8CA8B9] uppercase">
                            {tool.category || category.label}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Native <dialog> detail modal */}
      <MediaModal
        item={modalState.item}
        type={modalState.type}
        onClose={() => setModalState((prev) => ({ ...prev, item: null }))}
      />
    </section>
  );
}
