import { Github, Linkedin, Mail } from "lucide-react";
import { USER_PROFILE } from "../data";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 pt-20 pb-16 overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0ac8b9]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center animate-fade-in text-opacity-100 flex flex-col items-center">
        {/* Hextech emblem / decorative top */}
        <div className="mb-8 rotate-45 w-16 h-16 border border-[#c8aa6e] flex items-center justify-center bg-[#091428]/50 overflow-hidden shadow-[0_0_20px_rgba(200,170,110,0.3)]">
          <div className="w-12 h-12 bg-[#0ac8b9]/10 border border-[#0ac8b9]/30"></div>
        </div>

        <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#f0e6d2] mb-6 tracking-wider uppercase text-shadow-glow">
          {USER_PROFILE.name}
        </h1>
        
        <h2 className="text-xl md:text-2xl text-[#c8aa6e] font-serif tracking-widest uppercase mb-8">
          {USER_PROFILE.title}
        </h2>
        
        <p className="text-[#cdbeac] text-lg md:text-xl font-sans max-w-2xl leading-relaxed mb-12">
          {USER_PROFILE.corePitch}
        </p>
        
        <div className="flex gap-6 justify-center">
          <a
            href="https://github.com/sabbir-ul-alam"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-14 h-14 border border-[#c8aa6e]/50 rounded-full hover:border-[#0ac8b9] hover:bg-[#0ac8b9]/10 hover:text-[#0ac8b9] text-[#cdbeac] transition-all duration-300 hover:shadow-[0_0_15px_rgba(10,200,185,0.4)]"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com/in/sabbir-ul-alam-sabbir"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-14 h-14 border border-[#c8aa6e]/50 rounded-full hover:border-[#0ac8b9] hover:bg-[#0ac8b9]/10 hover:text-[#0ac8b9] text-[#cdbeac] transition-all duration-300 hover:shadow-[0_0_15px_rgba(10,200,185,0.4)]"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:sabbir.ul.alam.sabbir@gmail.com"
            className="flex items-center justify-center w-14 h-14 border border-[#c8aa6e]/50 rounded-full hover:border-[#0ac8b9] hover:bg-[#0ac8b9]/10 hover:text-[#0ac8b9] text-[#cdbeac] transition-all duration-300 hover:shadow-[0_0_15px_rgba(10,200,185,0.4)]"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
        </div>
      </div>
    </section>
  );
}
