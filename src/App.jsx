import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import FeaturedProject from './components/FeaturedProject';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Hackathons from './components/Hackathons';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import ScrollProgress from './components/common/ScrollProgress';
import NoiseOverlay from './components/common/NoiseOverlay';

// Lazy-loaded dialogs & modals (only loaded when user triggers them)
const CommandPalette = lazy(() => import('./components/common/CommandPalette'));
const RecruiterModal = lazy(() => import('./components/common/RecruiterModal'));

class AppErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 text-center space-y-4">
          <h1 className="text-xl font-bold">Something went wrong rendering this view.</h1>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-lg bg-[#FF2A2A] text-white text-sm font-semibold cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [hasLoadedCommandPalette, setHasLoadedCommandPalette] = useState(false);
  const [isRecruiterModalOpen, setIsRecruiterModalOpen] = useState(false);
  const [hasLoadedRecruiterModal, setHasLoadedRecruiterModal] = useState(false);
  const [selectedPaletteProject, setSelectedPaletteProject] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('theme') !== 'light';
  });

  const openCommandPalette = () => {
    setHasLoadedCommandPalette(true);
    setIsCommandPaletteOpen(true);
  };

  const openRecruiterModal = () => {
    setHasLoadedRecruiterModal(true);
    setIsRecruiterModalOpen(true);
  };

  // Global Keyboard listener for Command Palette (Cmd+K / Ctrl+K / /)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setHasLoadedCommandPalette(true);
        setIsCommandPaletteOpen((prev) => !prev);
      } else if (
        e.key === '/' && 
        !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        setHasLoadedCommandPalette(true);
        setIsCommandPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('light', !isDarkMode);
    root.classList.toggle('dark', isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  // High-performance IntersectionObserver for nav active state (off-main-thread)
  useEffect(() => {
    const sections = ['home', 'featured-project', 'projects', 'about', 'skills', 'hackathons', 'experience', 'contact'];
    const elements = sections.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          setActiveSection(visible[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: '-20% 0px -40% 0px',
        threshold: [0, 0.2, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const params = new URLSearchParams(window.location.search);
    const targetSection = params.get('section');
    if (targetSection) {
      setTimeout(() => {
        const el = document.getElementById(targetSection);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <AppErrorBoundary>
      <div className="relative min-h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-white selection:bg-[#FF2A2A] selection:text-white overflow-x-hidden transition-colors duration-300">
        {/* Filmic Tactile Noise / Grain Texture */}
        <NoiseOverlay />

        {/* Scroll Progress Bar at very top */}
        <ScrollProgress />

        <Navbar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          isDarkMode={isDarkMode}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={openCommandPalette}
          onOpenRecruiter={openRecruiterModal}
        />

        {/* Reordered content sections: Hero -> Tech Marquee -> Featured Flagship -> Selected Projects -> About -> Skills -> Hackathons -> Experience -> Contact */}
        <main className="relative z-20">
          <Hero />
          <TechMarquee />
          <FeaturedProject />
          <Projects
            externalProject={selectedPaletteProject}
            onClearExternalProject={() => setSelectedPaletteProject(null)}
          />
          <About />
          <Skills />
          <Hackathons />
          <Experience />
          <Contact />
        </main>

        <Footer />
        <ChatBot />

        {/* Global Command Palette & 30s Pitch Modals (Lazy loaded on demand, stays mounted for AnimatePresence exits) */}
        <Suspense fallback={null}>
          {hasLoadedCommandPalette && (
            <CommandPalette
              isOpen={isCommandPaletteOpen}
              onClose={() => setIsCommandPaletteOpen(false)}
              onOpenRecruiter={openRecruiterModal}
              onToggleTheme={toggleTheme}
              isDarkMode={isDarkMode}
              onOpenChat={() => window.__openChat?.()}
              onSelectProject={(proj) => {
                setSelectedPaletteProject(proj);
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          )}

          {hasLoadedRecruiterModal && (
            <RecruiterModal
              isOpen={isRecruiterModalOpen}
              onClose={() => setIsRecruiterModalOpen(false)}
            />
          )}
        </Suspense>
      </div>
    </AppErrorBoundary>
  );
}
