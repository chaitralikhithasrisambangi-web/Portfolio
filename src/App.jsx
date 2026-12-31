import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import WinterDecor from './components/WinterDecor';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0B1C30] text-[#F8FCFF] overflow-x-clip">
      <Navbar />
      <main>
        {/* Original Frozen Hero preserved completely unchanged */}
        <Hero />

        {/* Matching dark Frozen winter blue atmosphere across all sections below */}
        <div className="relative snow-surface-texture overflow-hidden">
          <WinterDecor />

          <div className="relative z-10">
            <About />
            <div className="frost-divider mx-auto max-w-6xl opacity-70" />
            <Education />
            <div className="frost-divider mx-auto max-w-6xl opacity-70" />
            <Skills />
            <div className="frost-divider mx-auto max-w-6xl opacity-70" />
            <Projects />
            <div className="frost-divider mx-auto max-w-6xl opacity-70" />
            <Experience />
            <div className="frost-divider mx-auto max-w-6xl opacity-70" />
            <Certificates />
            <Contact />
          </div>
        </div>
      </main>
    </div>
  );
}
