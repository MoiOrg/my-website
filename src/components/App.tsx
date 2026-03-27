import { CustomCursor } from './CustomCursor';
import { InteractiveGridBackground } from './InteractiveGridBackground';
import { MountainWireframe } from './MountainWireframe';
import { HeroInteractive } from './HeroInteractive';
import { AboutInteractive } from './AboutInteractive';
import { BentoSkills } from './BentoSkills';
import { ProjectsCheatSheet } from './ProjectsCheatSheet';
import { Interests } from './Interests';
import { Contact } from './Contact';
import { MiniTerminal } from './MiniTerminal';

export default function App() {
  return (
    <div className="h-screen overflow-y-scroll overflow-x-hidden bg-[#0a0a0a] text-white snap-y snap-mandatory scroll-smooth" style={{ scrollBehavior: 'smooth' }}>
      <style>{`
        /* ===== GLOBAL STYLES ===== */
        * {
          font-family: 'Inter', sans-serif;
          cursor: none;
        }
        
        h1, h2, h3, .font-mono {
          font-family: 'JetBrains Mono', monospace;
        }
        
        html, body {
          scroll-behavior: smooth;
        }

        body, a, button {
          cursor: none !important;
        }

        body {
          background: #0a0a0a;
          color: #ffffff;
        }

        /* ===== SCROLLBAR STYLING ===== */
        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.2);
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(34, 211, 238, 0.5);
          border-radius: 9999px;
          border: 2px solid rgba(10, 10, 10, 0.8);
        }

        ::-webkit-scrollbar-thumb:hover {
          background: rgba(34, 211, 238, 0.8);
        }

        /* ===== SCROLL SNAP SECTIONS ===== */
        section[data-scroll-snap] {
          scroll-snap-align: start;
          scroll-snap-stop: always;
          height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: stretch;
          flex-shrink: 0;
          overflow: hidden;
        }

        /* Base layout for all sections */
        section {
          height: auto;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: stretch;
          flex-shrink: 0;
          overflow-y: auto;
          scroll-behavior: smooth;
        }

        /* Ensure no content escapes snap sections */
        section[data-scroll-snap] > * {
          flex-shrink: 0;
        }

        /* ===== RESPONSIVE ADJUSTMENTS ===== */
        @media (max-width: 768px) {
          ::-webkit-scrollbar {
            width: 6px;
          }
        }
      `}</style>

      {/* Background layers - positioned absolutely */}
      <CustomCursor />
      <InteractiveGridBackground />
      <MountainWireframe />
      <MiniTerminal />

      {/* Main content container with z-index above backgrounds */}
      <div className="relative z-10">
        {/* HERO SECTION */}
        <section data-scroll-snap className="py-20">
          <HeroInteractive />
        </section>

        {/* ABOUT SECTION */}
        <section data-scroll-snap className="py-20">
          <AboutInteractive />
        </section>

        {/* SKILLS SECTION */}
        <section data-scroll-snap className="py-20">
          <BentoSkills />
        </section>

        {/* PROJECTS SECTION - No snap to allow free scrolling through list */}
        <section className="py-20 scroll-snap-align-none">
          <ProjectsCheatSheet />
        </section>

        {/* INTERESTS SECTION */}
        <section data-scroll-snap className="py-20">
          <Interests />
        </section>

        {/* CONTACT SECTION */}
        <section data-scroll-snap className="py-20">
          <Contact />
        </section>
      </div>
    </div>
  );
}