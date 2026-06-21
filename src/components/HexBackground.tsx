import { useEffect, useState } from "react";
import { motion } from "motion/react";

const ParticleHexagon = ({ delay, duration, startX, startY, endX, endY, size, opacity }: any) => (
  <motion.div
    className="absolute pointer-events-none"
    initial={{ x: startX, y: startY, opacity: 0, rotate: 0 }}
    animate={{ x: endX, y: endY, opacity: [0, opacity, opacity, 0], rotate: 360 }}
    transition={{
      duration: duration,
      delay: delay,
      repeat: Infinity,
      ease: "linear",
    }}
    style={{
      width: size,
      height: size,
      left: 0,
      top: 0
    }}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_5px_rgba(10,200,185,0.8)]">
      <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" fill="none" stroke="#0ac8b9" strokeWidth="2" opacity="0.6"/>
      <polygon points="50,20 75,35 75,65 50,80 25,65 25,35" fill="none" stroke="#c8aa6e" strokeWidth="1" opacity="0.4"/>
    </svg>
  </motion.div>
);

export function HexBackground() {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    // Generate static random values for drifting particles client-side
    const p = Array.from({ length: 15 }).map((_, i) => {
      const size = Math.random() * 30 + 15; // 15px to 45px
      const startX = `${Math.random() * 100}vw`;
      const startY = `${100 + Math.random() * 20}vh`; // Start below screen
      const endX = `${Math.random() * 100}vw`;
      const endY = `-${20 + Math.random() * 20}vh`; // End above screen
      const delay = Math.random() * 10;
      const duration = Math.random() * 40 + 20; // 20s to 60s
      const opacity = Math.random() * 0.3 + 0.1;

      return { id: i, size, startX, startY, endX, endY, delay, duration, opacity };
    });
    setParticles(p);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[var(--color-obsidian)]">
      {/* Radial glow around center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-[#0ac8b9]/5 to-[#c8aa6e]/5 blur-[120px]"></div>
      
      {/* Hex pattern overlay */}
      <svg width="100%" height="100%" className="absolute inset-0 opacity-[0.03]">
        <defs>
          <pattern id="hexagons" width="60" height="103.923" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
            <path stroke="#c8aa6e" strokeWidth="1.5" fill="none" d="M30 0l25.9808 15v30L30 60 4.0192 45V15zM60 51.9615l25.9808 15v30L60 111.9615 34.0192 96.9615v-30zM0 51.9615l25.9808 15v30L0 111.9615l-25.9808-15v-30z" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hexagons)" />
      </svg>
      
      {/* Floating Particles */}
      {particles.map((p) => (
        <ParticleHexagon key={p.id} {...p} />
      ))}

      {/* Central Hextech Logo/Emblem */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10">
        <svg width="600" height="600" viewBox="0 0 200 200" className="animate-[spin_180s_linear_infinite]">
          {/* Outer ring */}
          <circle cx="100" cy="100" r="90" stroke="#c8aa6e" strokeWidth="0.5" fill="none" strokeDasharray="4 8" />
          {/* Inner ring */}
          <circle cx="100" cy="100" r="75" stroke="#0ac8b9" strokeWidth="1.5" fill="none" />
          {/* Hexagon */}
          <polygon points="100,25 164.95,62.5 164.95,137.5 100,175 35.05,137.5 35.05,62.5" stroke="#c8aa6e" strokeWidth="1" fill="none" />
          <polygon points="100,40 151.96,70 151.96,130 100,160 48.04,130 48.04,70" stroke="#0ac8b9" strokeWidth="0.5" fill="none" strokeDasharray="2 4"/>
          <path d="M100 0 L100 20 M100 180 L100 200 M0 100 L20 100 M180 100 L200 100" stroke="#c8aa6e" strokeWidth="1" />
          <path d="M29.29 29.29 L43.43 43.43 M170.71 170.71 L156.57 156.57 M170.71 29.29 L156.57 43.43 M29.29 170.71 L43.43 156.57" stroke="#0ac8b9" strokeWidth="0.5" />
          {/* Core crystal focus */}
          <polygon points="100,70 115,100 100,130 85,100" stroke="#0ac8b9" strokeWidth="1.5" fill="none" />
        </svg>
      </div>
    </div>
  );
}
