import { Hero } from "./components/Hero";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { SkillHexGrid } from "./components/SkillHexGrid";
import { ProjectList } from "./components/ProjectList";
import { EducationBlock } from "./components/EducationBlock";
import { BlogList } from "./components/BlogList";
import { Navbar } from "./components/Navbar";
import { HexBackground } from "./components/HexBackground";

export default function App() {
  return (
    <div className="font-sans min-h-screen text-[var(--color-cream-white)] selection:bg-[var(--color-hextech-blue)] selection:text-[var(--color-obsidian)] pb-24">
      
      <HexBackground />
      <Navbar />
      
      <main className="relative z-10 flex flex-col gap-8 pt-10">
        <Hero />
        <ExperienceTimeline />
        <SkillHexGrid />
        <ProjectList />
        <EducationBlock />
        <BlogList />
      </main>

      <footer className="relative z-10 mt-20 border-t border-[#c8aa6e]/20 text-center py-8">
        <div className="flex items-center justify-center gap-4 mb-4 opacity-50">
          <div className="w-2 h-2 rotate-45 border border-[#c8aa6e]"></div>
          <div className="w-16 h-[1px] bg-[#c8aa6e]"></div>
          <div className="w-2 h-2 rotate-45 border border-[#c8aa6e]"></div>
        </div>
        <p className="font-mono text-sm text-[#cdbeac]/50 uppercase tracking-widest">
          Sabbir-Ul-Alam Sabbir &copy; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
