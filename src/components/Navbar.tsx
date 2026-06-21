import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Profile", href: "#hero" },
  { label: "Experience", href: "#experience" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Credentials", href: "#credentials" },
  { label: "Publications", href: "#publications" }
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#010a13]/90 backdrop-blur-md border-b border-[#c8aa6e]/30 shadow-[0_0_15px_rgba(200,170,110,0.1)] py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rotate-45 border border-[#c8aa6e] flex items-center justify-center bg-[#0ac8b9]/10 group-hover:border-[#0ac8b9] transition-colors shadow-[0_0_10px_rgba(200,170,110,0.2)]">
            <div className="w-3 h-3 bg-[#c8aa6e] group-hover:bg-[#0ac8b9] transition-colors"></div>
          </div>
          <span className="font-serif font-bold text-xl text-[#f0e6d2] tracking-widest uppercase group-hover:text-shadow-glow">Sabbir</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-8">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.href} 
              href={item.href}
              className="text-[#cdbeac] font-mono text-xs xl:text-sm uppercase tracking-widest hover:text-[#0ac8b9] transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#0ac8b9] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-[#c8aa6e] hover:text-[#0ac8b9] transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#010a13]/95 backdrop-blur-xl border-b border-[#c8aa6e]/30 flex flex-col py-4 px-6 gap-2 shadow-lg shadow-[#0ac8b9]/10 animate-fade-in">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.href} 
              href={item.href}
              className="text-[#cdbeac] font-mono text-sm uppercase tracking-widest hover:text-[#0ac8b9] py-3 border-b border-[#c8aa6e]/10 last:border-b-0"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
