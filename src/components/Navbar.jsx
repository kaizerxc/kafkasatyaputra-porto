import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Pause, Play, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, motionPaused, onToggleMotion }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex flex-col items-center px-4 pt-4 sm:pt-6">
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-full border border-[#21D4E5] bg-[#061626] px-4 py-2 text-sm font-medium text-[#EAF8FF] shadow-lg"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary"
        className={`relative flex w-full max-w-2xl items-center justify-between rounded-full border px-4 py-2 transition-all duration-300 sm:w-auto sm:gap-2 sm:px-3 ${
          scrolled
            ? 'border-[#21D4E5]/35 bg-[#061626]/85 shadow-[0_8px_32px_rgba(2,11,22,0.7),0_0_24px_rgba(33,212,229,0.16)]'
            : 'border-[#21D4E5]/25 bg-[#061626]/65 shadow-[0_8px_28px_rgba(2,11,22,0.5),0_0_18px_rgba(8,120,201,0.18)]'
        } backdrop-blur-xl`}
      >
        {/* Brand monogram */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-2 rounded-full px-2.5 py-1.5 text-sm font-semibold tracking-wide text-[#EAF8FF] transition-colors hover:text-[#21D4E5]"
          aria-label="Kafka Satya Putra — Back to top"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#21D4E5]/40 bg-[#0878C9]/25 font-display text-xs font-bold text-[#21D4E5] shadow-[0_0_12px_rgba(33,212,229,0.28)]">
            K
          </span>
          <span className="font-display text-sm tracking-tight sm:hidden">
            Kafka S.P.
          </span>
        </a>

        {/* Desktop navigation links */}
        <ul className="hidden items-center gap-1 sm:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#EAF8FF]'
                      : 'text-[#8CA8B9] hover:text-[#EAF8FF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[#21D4E5]/40 bg-gradient-to-r from-[#0878C9]/40 to-[#21D4E5]/25 shadow-[0_0_16px_rgba(33,212,229,0.25)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right controls: ambient motion toggle + mobile menu button */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={motionPaused ? 'Play ambient ocean motion' : 'Pause ambient ocean motion'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#21D4E5]/20 bg-[#020B16]/50 text-[#8CA8B9] transition-colors hover:border-[#21D4E5]/50 hover:text-[#21D4E5]"
          >
            {motionPaused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#21D4E5]/25 bg-[#0878C9]/20 text-[#EAF8FF] transition-colors hover:border-[#21D4E5]/60 sm:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile animated drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="mt-2.5 w-full max-w-sm rounded-3xl border border-[#21D4E5]/30 bg-[#061626]/95 p-3 shadow-[0_20px_50px_rgba(2,11,22,0.85),0_0_24px_rgba(33,212,229,0.16)] backdrop-blur-xl sm:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-[44px] items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-[#21D4E5]/35 bg-[#0878C9]/30 text-[#EAF8FF]'
                          : 'text-[#8CA8B9] hover:bg-[#0878C9]/15 hover:text-[#EAF8FF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#36E0C2] shadow-[0_0_8px_#36E0C2]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
