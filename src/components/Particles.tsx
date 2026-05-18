import { useMemo, memo } from 'react';

/* ─── Global Starfield Particles & Space Dust ─── */
export const Particles = memo(function Particles() {
  const nebulaDust = useMemo(() => {
    const dust: { x: number; y: number; size: number; delay: string; color: string; glowColor: string }[] = [];
    for (let i = 0; i < 65; i++) {
      const isGold = Math.random() > 0.45;
      dust.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1.5 + 0.6, // Delicate microscopic stars (0.6px to 2.1px)
        delay: Math.random() * 10 + 's', // Slower twinkling delay for a peaceful atmosphere
        color: isGold ? '#f5d06f' : '#60a5fa',
        glowColor: isGold ? 'rgba(245, 158, 11, 0.4)' : 'rgba(59, 130, 246, 0.4)'
      });
    }
    return dust;
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      <style>{`
        /* Super lightweight keyframe for peaceful space ambient pulse */
        @keyframes ambient-pulse {
          0%, 100% {
            opacity: 0.4;
          }
          50% {
            opacity: 0.8;
          }
        }

        .anim-ambient-glow {
          animation: ambient-pulse 15s ease-in-out infinite;
        }
      `}</style>

      {/* SVG Global Overlay Viewport */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Central Nebula Ambient Glow (No filters, purely cheap radial gradient) */}
          <radialGradient id="central-nebula" cx="50%" cy="80%" r="60%">
            <stop offset="0%" stopColor="#d4a843" stopOpacity="0.1" />
            <stop offset="35%" stopColor="#3b82f6" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#0a0e1a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ── Layer 1: Space Stars with High-Performance Multi-Layer Glow (0% CPU/GPU Filter usage) ── */}
        {nebulaDust.map((dp, idx) => (
          <g key={`dust-glob-${idx}`} className="anim-twinkle" style={{ animationDelay: dp.delay }}>
            {/* Layer A: Outer Glow Corona (Cheap transparent circle) */}
            <circle
              cx={`${dp.x}%`}
              cy={`${dp.y}%`}
              r={dp.size * 0.25}
              fill={dp.color}
              opacity="0.3"
            />
            {/* Layer B: Inner Saturated Glow */}
            <circle
              cx={`${dp.x}%`}
              cy={`${dp.y}%`}
              r={dp.size * 0.12}
              fill={dp.color}
              opacity="0.6"
            />
            {/* Layer C: White-Hot Core */}
            <circle
              cx={`${dp.x}%`}
              cy={`${dp.y}%`}
              r={dp.size * 0.05}
              fill="#ffffff"
            />
          </g>
        ))}

        {/* ── Layer 2: Global bottom-center glowing horizon flare (Ambient Nebula core) ── */}
        <rect
          x="0"
          y="0"
          width="100"
          height="100"
          fill="url(#central-nebula)"
          className="anim-ambient-glow"
          style={{ transformOrigin: '50% 80%' }}
        />
      </svg>
    </div>
  );
});
