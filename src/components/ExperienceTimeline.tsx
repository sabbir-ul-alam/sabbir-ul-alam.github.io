import { WORK_EXPERIENCE } from "../data";
import { Section } from "./Section";

export function ExperienceTimeline() {
  return (
    <Section id="experience" title="Work Experience">
      <div className="relative border-l-2 border-[#c8aa6e]/30 ml-4 md:ml-8">
        {WORK_EXPERIENCE.map((exp, index) => (
          <div key={exp.id} className="relative pl-10 md:pl-16 mb-16 last:mb-0">
            {/* Hextech Point Indicator */}
            <div className="absolute -left-[11px] top-1.5 w-5 h-5 bg-[#091428] border-2 border-[#c8aa6e] rotate-45 group-hover:border-[#0ac8b9] transition-colors duration-300">
              <div className="absolute inset-0 m-1 bg-[#0ac8b9] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            <div className="group bg-[#091428]/50 backdrop-blur-sm border border-[#c8aa6e]/20 p-6 md:p-8 hover:border-[#0ac8b9]/50 transition-colors duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#c8aa6e] to-transparent opacity-50"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-2xl font-serif text-[#f0e6d2] group-hover:text-[#0ac8b9] transition-colors">
                    {exp.role}
                  </h3>
                  <div className="text-[#c8aa6e] uppercase tracking-wide text-sm font-semibold mt-1">
                    {exp.company}
                  </div>
                </div>
                <div className="font-mono text-[#0ac8b9] text-sm bg-[#0ac8b9]/10 px-3 py-1 border border-[#0ac8b9]/20 self-start">
                  {exp.period}
                </div>
              </div>

              <ul className="list-none space-y-3 mt-6 text-[#cdbeac] font-sans">
                {exp.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-[#0ac8b9] mr-3 mt-1.5 leading-none block w-1.5 h-1.5 rotate-45 border border-[#0ac8b9]"></span>
                    <span className="flex-1">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
