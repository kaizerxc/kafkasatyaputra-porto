import { useEffect, useState } from 'react';
import OceanBackdrop from './components/OceanBackdrop';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import PortfolioSection from './components/PortfolioSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const SECTION_IDS = ['home', 'about', 'portfolio', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.01,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#020B16] text-[#EAF8FF]">
      <OceanBackdrop motionPaused={motionPaused} />

      <Navbar
        activeSection={activeSection}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((prev) => !prev)}
      />

      <main id="main-content" className="relative z-10">
        <HeroSection motionPaused={motionPaused} />
        <AboutSection />
        <PortfolioSection />
        <ContactSection />
      </main>

      <Footer motionPaused={motionPaused} />
    </div>
  );
}
