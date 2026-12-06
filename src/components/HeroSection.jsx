import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Compass, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

/**
 * Cycles smoothly through the configured professional roles with a typing effect.
 * Falls back cleanly to a static role list if reduced motion is enabled.
 */
function TypingRoles({ roles, motionPaused }) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!roles || roles.length === 0) return;
    if (prefersReducedMotion || motionPaused) {
      setDisplayed(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex % roles.length];
    let timeoutId;

    if (!isDeleting && displayed === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2100);
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextLength = isDeleting ? displayed.length - 1 : displayed.length + 1;
      const delay = isDeleting ? 42 : 78;
      timeoutId = window.setTimeout(() => {
        setDisplayed(currentRole.slice(0, nextLength));
      }, delay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, isDeleting, roleIndex, roles, prefersReducedMotion, motionPaused]);

  if (prefersReducedMotion || motionPaused) {
    return (
      <span className="text-[#21D4E5]">
        {roles.join(' · ')}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center text-[#21D4E5]">
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-[#36E0C2] shadow-[0_0_10px_#36E0C2]"
      />
    </span>
  );
}

export default function HeroSection({ motionPaused }) {
  const { personal } = portfolioData;
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isMotionActive = !prefersReducedMotion && !motionPaused;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const jellyfishY = useTransform(scrollYProgress, [0, 1], [0, isMotionActive ? -64 : 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, isMotionActive ? 36 : 0]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, isMotionActive ? 0.25 : 1]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden px-4 pt-28 pb-20 sm:px-6 lg:px-8"
    >
      {/* Subtle underwater radial depth aura behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl sm:h-[46rem] sm:w-[46rem]"
        style={{
          background:
            'radial-gradient(circle, rgba(8, 120, 201, 0.35) 0%, rgba(33, 212, 229, 0.14) 45%, transparent 72%)',
        }}
      />

      <motion.div
        style={{ y: contentY, opacity: heroOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12"
      >
        {/* Left / Primary Typography Column */}
        <div className="text-center lg:col-span-7 lg:text-left">
          <motion.div
            initial={isMotionActive ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#21D4E5]/30 bg-[#061626]/70 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#36E0C2] shadow-[0_0_10px_#36E0C2]" />
            <span className="font-mono-tech text-xs tracking-widest text-[#8CA8B9] uppercase">
              Deep Blue Portfolio · {personal.location}
            </span>
          </motion.div>

          <motion.h1
            initial={isMotionActive ? { opacity: 0, y: 22 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="font-display text-4xl font-bold tracking-tight text-[#EAF8FF] sm:text-6xl lg:text-7xl"
          >
            <span className="block">{personal.fullName}</span>
          </motion.h1>

          <motion.div
            initial={isMotionActive ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-4 min-h-[2.25rem] font-display text-xl font-medium sm:text-2xl lg:text-3xl"
          >
            <TypingRoles roles={personal.roles} motionPaused={motionPaused} />
          </motion.div>

          <motion.p
            initial={isMotionActive ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#8CA8B9] sm:text-lg lg:mx-0"
          >
            {personal.heroTagline}
          </motion.p>

          <motion.div
            initial={isMotionActive ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <button
              type="button"
              onClick={() => scrollToSection('portfolio')}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#21D4E5]/60 bg-gradient-to-r from-[#0878C9] to-[#21D4E5] px-7 py-3 text-sm font-semibold text-[#020B16] shadow-[0_0_28px_rgba(33,212,229,0.35)] transition-all hover:scale-[1.02] hover:shadow-[0_0_38px_rgba(54,224,194,0.5)]"
            >
              <Compass className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
              <span>Explore My Work</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#21D4E5]/35 bg-[#061626]/70 px-7 py-3 text-sm font-semibold text-[#EAF8FF] backdrop-blur-md transition-all hover:border-[#36E0C2]/70 hover:bg-[#0878C9]/25 hover:text-[#36E0C2]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </button>
          </motion.div>
        </div>

        {/* Right / Bioluminescent Deep-Sea Jellyfish Centerpiece */}
        <motion.div
          style={{ y: jellyfishY }}
          initial={isMotionActive ? { opacity: 0, scale: 0.92 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative flex items-center justify-center lg:col-span-5"
          aria-hidden="true"
        >
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
            {/* Ambient abyssal halo */}
            <div
              className="absolute inset-4 rounded-full blur-2xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(33, 212, 229, 0.24) 0%, rgba(8, 120, 201, 0.16) 52%, transparent 74%)',
              }}
            />

            {/* Depth rings */}
            <div className="absolute inset-6 rounded-full border border-[#21D4E5]/15" />
            <div className="absolute inset-14 rounded-full border border-dashed border-[#36E0C2]/20" />

            {/* Floating pulsing jellyfish */}
            <motion.svg
              viewBox="0 0 240 280"
              className="relative z-10 h-64 w-64 drop-shadow-[0_0_24px_rgba(33,212,229,0.35)] sm:h-80 sm:w-80"
              animate={
                isMotionActive
                  ? { y: [0, -14, 0], scaleY: [1, 1.03, 0.98, 1] }
                  : { y: 0, scaleY: 1 }
              }
              transition={
                isMotionActive
                  ? { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0 }
              }
              fill="none"
            >
              <defs>
                <radialGradient id="hero-jelly-bell" cx="50%" cy="32%" r="65%">
                  <stop offset="0%" stopColor="#EAF8FF" stopOpacity="0.85" />
                  <stop offset="35%" stopColor="#36E0C2" stopOpacity="0.6" />
                  <stop offset="75%" stopColor="#0878C9" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#061626" stopOpacity="0.1" />
                </radialGradient>
                <linearGradient id="hero-tentacle" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#36E0C2" stopOpacity="0.75" />
                  <stop offset="60%" stopColor="#21D4E5" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#0878C9" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Outer translucent bell */}
              <path
                d="M44 108C44 54 78 24 120 24C162 24 196 54 196 108C178 122 152 126 120 126C88 126 62 122 44 108Z"
                fill="url(#hero-jelly-bell)"
                stroke="#21D4E5"
                strokeOpacity="0.7"
                strokeWidth="1.8"
              />

              {/* Inner bioluminescent core */}
              <path
                d="M72 98C72 64 94 46 120 46C146 46 168 64 168 98C152 106 88 106 72 98Z"
                fill="#36E0C2"
                fillOpacity="0.22"
                stroke="#EAF8FF"
                strokeOpacity="0.35"
                strokeWidth="1"
              />

              {/* Bioluminescent crest veins */}
              <path
                d="M120 34C104 52 96 76 96 108M120 34C136 52 144 76 144 108M120 34V112"
                stroke="#EAF8FF"
                strokeOpacity="0.35"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              {/* Graceful trailing tentacles */}
              <path
                d="M74 120C66 154 84 186 70 226M92 124C98 162 82 200 94 248M112 126C106 168 124 210 114 262M132 126C140 166 122 208 134 256M152 124C144 160 162 194 150 240M168 118C178 150 160 182 174 220"
                stroke="url(#hero-tentacle)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              {/* Glowing plankton sparks around bell */}
              <circle cx="54" cy="64" r="2.2" fill="#36E0C2" fillOpacity="0.8" />
              <circle cx="188" cy="76" r="2" fill="#21D4E5" fillOpacity="0.85" />
              <circle cx="158" cy="36" r="1.8" fill="#EAF8FF" fillOpacity="0.7" />
              <circle cx="72" cy="182" r="1.6" fill="#36E0C2" fillOpacity="0.7" />
            </motion.svg>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom dive cue */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll down to About section"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs tracking-widest text-[#8CA8B9] uppercase transition-colors hover:text-[#21D4E5]"
      >
        <span className="font-mono-tech text-[11px]">Dive Deeper</span>
        <motion.span
          animate={isMotionActive ? { y: [0, 5, 0] } : { y: 0 }}
          transition={
            isMotionActive
              ? { duration: 2, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0 }
          }
        >
          <ArrowDown className="h-4 w-4 text-[#21D4E5]" aria-hidden="true" />
        </motion.span>
      </button>
    </section>
  );
}
