import { PROJECTS } from "../data";
import { Section } from "./Section";

export function ProjectList() {
  return (
    <Section id="projects" title="Notable Projects">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {PROJECTS.map((project) => (
          <div 
            key={project.id}
            className="group relative p-8 bg-[#091428]/40 border border-[#c8aa6e]/30 overflow-hidden hover:bg-[#091428]/80 transition-all duration-300"
          >
            {/* Hextech accent slide */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0ac8b9]/10 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
            
            <div className="relative z-10 flex flex-col h-full">
              <h3 className="text-2xl font-serif text-[#f0e6d2] mb-3 group-hover:text-[#0ac8b9] transition-colors">
                {project.name}
              </h3>
              <div className="w-12 h-[1px] bg-[#c8aa6e] mb-4 group-hover:bg-[#0ac8b9] transition-colors"></div>
              <p className="text-[#cdbeac] font-sans leading-relaxed flex-1">
                {project.description}
              </p>
            </div>
            
            {/* Bottom right accent corner */}
            <div className="absolute bottom-0 right-0 w-16 h-16 pointer-events-none opacity-20 group-hover:opacity-100 transition-opacity">
              <div className="absolute bottom-[-24px] right-[-24px] w-full h-full border border-[#0ac8b9] rotate-45"></div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
