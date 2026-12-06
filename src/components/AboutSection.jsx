import { motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SmartImage from './SmartImage';

export default function AboutSection() {
  const { personal, about } = portfolioData;
  const prefersReducedMotion = useReducedMotion();

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.6 },
      };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div {...revealProps} className="mb-14 max-w-2xl">
          <p className="font-mono-tech mb-3 inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#21D4E5] uppercase">
            <span className="h-px w-8 bg-[#21D4E5]/60" aria-hidden="true" />
            <span>About Me</span>
          </p>
          <h2
            id="about-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#EAF8FF] sm:text-5xl"
          >
            {about.sectionTitle}
          </h2>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Profile Photo & Personal Introduction */}
          <motion.div
            {...revealProps}
            className="ocean-glass ocean-glass-hover rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="relative mx-auto mb-6 aspect-[4/4.2] w-full max-w-sm overflow-hidden rounded-2xl border border-[#21D4E5]/25">
              <SmartImage
                src={personal.profileImage}
                alt={`Profile portrait of ${personal.fullName}`}
                variant="profile"
                className="h-full w-full"
                placeholderLabel="Profile Photo Placeholder"
              />
              {/* Subtle bioluminescent corner badge */}
              <div className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full border border-[#21D4E5]/30 bg-[#020B16]/80 px-3 py-1 backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-[#36E0C2]" aria-hidden="true" />
                <span className="text-xs font-medium text-[#EAF8FF]">
                  {personal.location}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#EAF8FF]">
                  {personal.fullName}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {personal.roles.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-[#21D4E5]/25 bg-[#0878C9]/15 px-3 py-1 text-xs font-medium text-[#21D4E5]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#8CA8B9] sm:text-base">
                {personal.introduction}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Education, Experience & Achievement */}
          <div className="space-y-6 lg:col-span-7">
            {/* EDUCATION */}
            <motion.div
              {...revealProps}
              className="ocean-glass ocean-glass-hover rounded-3xl p-6 sm:p-7"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#21D4E5]/30 bg-[#0878C9]/20 text-[#21D4E5]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#21D4E5] uppercase">
                  Education
                </h3>
              </div>

              <ul className="space-y-4">
                {about.education.map((edu) => (
                  <li
                    key={edu.id}
                    className="relative border-l border-[#21D4E5]/30 pl-5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-[#36E0C2] shadow-[0_0_10px_#36E0C2]"
                    />
                    <p className="font-display text-lg font-semibold text-[#EAF8FF]">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 text-sm text-[#8CA8B9]">{edu.detail}</p>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* EXPERIENCE */}
            <motion.div
              {...revealProps}
              className="ocean-glass ocean-glass-hover rounded-3xl p-6 sm:p-7"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#36E0C2]/30 bg-[#36E0C2]/15 text-[#36E0C2]">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#36E0C2] uppercase">
                  Experience
                </h3>
              </div>

              <ul className="space-y-5">
                {about.experience.map((exp) => (
                  <li
                    key={exp.id}
                    className="relative border-l border-[#21D4E5]/30 pl-5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-[#21D4E5] shadow-[0_0_10px_#21D4E5]"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-lg font-semibold text-[#EAF8FF]">
                        {exp.title}
                      </p>
                      {exp.organization && (
                        <span className="font-mono-tech text-xs text-[#21D4E5]">
                          {exp.organization}
                        </span>
                      )}
                    </div>
                    {exp.description && (
                      <p className="mt-1 text-sm leading-relaxed text-[#8CA8B9]">
                        {exp.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* ACHIEVEMENT */}
            <motion.div
              {...revealProps}
              className="ocean-glass ocean-glass-hover rounded-3xl p-6 sm:p-7"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#21D4E5]/30 bg-gradient-to-br from-[#0878C9]/30 to-[#36E0C2]/20 text-[#36E0C2]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#21D4E5] uppercase">
                  Achievement
                </h3>
              </div>

              <ul className="space-y-4">
                {about.achievements.map((ach) => (
                  <li
                    key={ach.id}
                    className="rounded-2xl border border-[#36E0C2]/25 bg-[#020B16]/50 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <Sparkles
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#36E0C2]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-base font-semibold text-[#EAF8FF] sm:text-lg">
                          {ach.title}
                        </p>
                        <p className="mt-1 text-sm text-[#8CA8B9]">
                          {ach.category}
                          {ach.level ? ` · ${ach.level}` : ''}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
