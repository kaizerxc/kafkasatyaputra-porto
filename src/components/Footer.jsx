import { useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

const FOOTER_BUBBLES = [
  { id: 'fb1', left: '12%', size: 6, duration: '9s', delay: '0s' },
  { id: 'fb2', left: '29%', size: 8, duration: '11s', delay: '-3s' },
  { id: 'fb3', left: '53%', size: 5, duration: '8s', delay: '-1.5s' },
  { id: 'fb4', left: '74%', size: 7, duration: '10s', delay: '-4s' },
  { id: 'fb5', left: '89%', size: 5, duration: '9.5s', delay: '-2s' },
];

export default function Footer({ motionPaused }) {
  const { personal, contact, footer } = portfolioData;
  const prefersReducedMotion = useReducedMotion();
  const isMotionActive = !prefersReducedMotion && !motionPaused;
  const year = new Date().getFullYear();

  const validSocialLinks = (contact.socialLinks || []).filter(
    (item) => item && typeof item.url === 'string' && item.url.trim() !== ''
  );

  return (
    <footer
      className={`relative z-10 overflow-hidden border-t border-[#21D4E5]/15 bg-[#020B16]/90 px-4 py-12 backdrop-blur-md sm:px-6 lg:px-8 ${
        isMotionActive ? 'motion-active' : ''
      }`}
    >
      {/* Subtle rising footer bubbles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {FOOTER_BUBBLES.map((b) => (
          <span
            key={b.id}
            className="ocean-bubble-anim absolute -bottom-4 rounded-full border border-[#21D4E5]/30 bg-[#21D4E5]/10"
            style={{
              left: b.left,
              width: `${b.size}px`,
              height: `${b.size}px`,
              '--bubble-duration': b.duration,
              '--bubble-delay': b.delay,
              '--bubble-drift': '8px',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-bold text-[#EAF8FF]">
            {personal.fullName}
          </p>
          <p className="mt-1 text-sm text-[#8CA8B9]">{footer.tagline}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm text-[#8CA8B9] transition-colors hover:text-[#21D4E5]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col items-center gap-2 md:items-end">
          {validSocialLinks.length > 0 ? (
            <div className="flex flex-wrap justify-center gap-3">
              {validSocialLinks.map((social) => (
                <a
                  key={social.id || social.url}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#21D4E5] hover:text-[#36E0C2]"
                >
                  <span>{social.platform}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : (
            contact.socialHandle && (
              <span className="font-mono-tech text-xs text-[#21D4E5]">
                {contact.socialHandle}
              </span>
            )
          )}
          <p className="text-xs text-[#8CA8B9]">
            &copy; {year} {personal.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
