import { useState, useEffect } from 'react';
import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import NotesSection from './components/NotesSection';
import { skills } from './data/skills';
import { projects } from './data/projects';
import { downloadResume } from './utils/downloadResume';

const sections = ['home', 'about', 'projects', 'contact', 'notes'];

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${darkMode
        ? 'bg-slate-950 text-white'
        : 'bg-gradient-to-br from-purple-400 via-purple-500 to-pink-200 text-white'
        }`}
    >
      <NavBar
        sections={sections}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
      />

      <main className="pt-24">
        <HeroSection onCtaClick={() => scrollToSection('about')} />
        <AboutSection skills={skills} />
        <ProjectsSection projects={projects} />
        <ContactSection onDownloadResume={downloadResume} />
        <NotesSection />
      </main>
    </div>
  );
}

export default App;
