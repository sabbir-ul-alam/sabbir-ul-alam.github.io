import { EDUCATION_CREDENTIALS, CERTIFICATIONS } from "../data";
import { Section } from "./Section";

export function EducationBlock() {
  return (
    <Section id="credentials" title="Education & Certifications" className="bg-[#091428]/30 border-y border-[#c8aa6e]/10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Education */}
        <div>
          <h3 className="text-2xl font-serif text-[#c8aa6e] mb-8 text-center lg:text-left flex items-center lg:justify-start justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#c8aa6e]"></span>
            Academic Background
            <span className="w-8 h-[1px] bg-[#c8aa6e]"></span>
          </h3>
          <div className="space-y-6">
            {EDUCATION_CREDENTIALS.map((edu) => (
              <div key={edu.id} className="relative p-6 border border-[#c8aa6e]/30 bg-[#010a13] group hover:border-[#0ac8b9]/60 transition-colors">
                <div className="font-mono text-sm text-[#0ac8b9] mb-2">{edu.period}</div>
                <h4 className="text-xl font-serif text-[#f0e6d2] mb-1">{edu.degree}</h4>
                <div className="text-[#cdbeac] font-sans">{edu.institution}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-serif text-[#c8aa6e] mb-8 text-center lg:text-left flex items-center lg:justify-start justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#c8aa6e]"></span>
            Certifications
            <span className="w-8 h-[1px] bg-[#c8aa6e]"></span>
          </h3>
          <div className="space-y-4">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.id} className="flex items-center gap-4 p-4 border border-[#c8aa6e]/20 bg-[#010a13] hover:border-[#0ac8b9]/40 transition-colors group">
                <div className="w-3 h-3 rotate-45 border border-[#c8aa6e] group-hover:bg-[#0ac8b9] group-hover:border-[#0ac8b9] transition-all flex-shrink-0"></div>
                <span className="text-[#f0e6d2] font-sans group-hover:text-[#0ac8b9] transition-colors">{cert.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
