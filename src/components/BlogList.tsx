import { PUBLICATIONS } from "../data";
import { Section } from "./Section";

export function BlogList() {
  return (
    <Section id="publications" title="Publications">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {PUBLICATIONS.map((pub) => (
          <div key={pub.id} className="group cursor-pointer">
            <div className="relative p-8 border border-[#c8aa6e]/30 bg-[#091428]/40 hover:bg-[#010a13] hover:border-[#0ac8b9]/60 transition-all duration-300">
              
              {/* Corner decor */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#c8aa6e]/30 group-hover:border-[#0ac8b9] transition-all duration-300"></div>

              <div className="font-mono text-xs tracking-widest text-[#c8aa6e] uppercase mb-4 group-hover:text-[#0ac8b9] transition-colors flex items-center gap-2">
                <span className="w-4 h-[1px] bg-current"></span>
                {pub.platform}
              </div>
              
              <h3 className="text-xl font-serif text-[#f0e6d2] leading-snug group-hover:text-[#0ac8b9] transition-colors">
                {pub.title}
              </h3>
              
              <div className="mt-8 flex items-center justify-end">
                <span className="text-[#c8aa6e] group-hover:text-[#0ac8b9] text-sm uppercase tracking-wider font-mono flex items-center transition-colors">
                  Read Article
                  <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
