import { TECHNICAL_EXPERTISE } from "../data";
import { Section } from "./Section";

export function SkillHexGrid() {
  return (
    <Section id="expertise" title="Technical Expertise" className="bg-[#091428]/30 border-y border-[#c8aa6e]/10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TECHNICAL_EXPERTISE.map((category, idx) => (
          <div 
            key={idx} 
            className="group relative bg-[#010a13] border border-[#c8aa6e]/20 p-6 hover:border-[#0ac8b9]/60 transition-all duration-300"
          >
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#c8aa6e] group-hover:border-[#0ac8b9]"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#c8aa6e] group-hover:border-[#0ac8b9]"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#c8aa6e] group-hover:border-[#0ac8b9]"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#c8aa6e] group-hover:border-[#0ac8b9]"></div>

            <h3 className="text-xl font-serif text-[#c8aa6e] mb-4 text-center group-hover:text-shadow-glow">
              {category.category}
            </h3>
            
            <div className="flex flex-wrap gap-2 justify-center">
              {category.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx} 
                  className="px-3 py-1 font-mono text-sm text-[#cdbeac] border border-[#c8aa6e]/30 bg-[#091428] hover:bg-[#0ac8b9]/10 hover:text-[#0ac8b9] hover:border-[#0ac8b9]/50 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
