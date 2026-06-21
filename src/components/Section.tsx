import React from "react";

export function Section({
  id,
  title,
  children,
  className = "",
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`w-full py-20 px-6 ${className}`}>
      <div className="max-w-6xl mx-auto">
        <div className="relative mb-16 flex items-center justify-center">
          <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-[#c8aa6e]/50 to-transparent"></div>
          <h2 className="relative px-8 text-4xl md:text-5xl font-serif font-bold text-[#c8aa6e] bg-[var(--color-obsidian)] uppercase tracking-widest text-center">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
