import { useMemo, memo } from 'react';

/* ─── Sparkles / Twinkling Stars ─── */
const Sparkles = memo(function Sparkles({ count = 15 }: { count?: number }) {
  const stars = useMemo(() => {
    return Array.from({ length: count }).map((_) => {
      const top = Math.random() * 100 + '%';
      const left = Math.random() * 100 + '%';
      const size = Math.random() * 1.5 + 0.6; 
      const delay = Math.random() * 8 + 's'; 
      return { top, left, size, delay };
    });
  }, [count]);

  return (
    <>
      {stars.map((star, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white anim-twinkle"
          style={{ 
            top: star.top, 
            left: star.left, 
            width: star.size, 
            height: star.size, 
            animationDelay: star.delay, 
            boxShadow: '0 0 4px rgba(255,255,255,0.85)' // Clean, filter-free box-shadow
          }}
        />
      ))}
    </>
  );
});

/* ─── 1. Problem Section (Disjointed grid / Searching) ─── */
export const ProblemBackground = memo(function ProblemBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[-1]">
      <Sparkles count={10} />

      {/* High-tech disjointed grid and wandering data paths */}
      <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="tech-grid" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            <circle cx="0" cy="0" r="2" fill="rgba(212,168,67,0.1)" />
          </pattern>
        </defs>

        {/* Background Grid */}
        <rect width="100%" height="100%" fill="url(#tech-grid)" style={{ transform: 'perspective(1000px) rotateX(60deg) scale(2)', transformOrigin: 'top center' }} />

        {/* Searching / Broken Data Lines */}
        <g stroke="#d4a843" strokeWidth="1.5" fill="none" opacity="0.3">
          <path d="M -50 200 L 200 200 L 250 300 L 500 300 L 550 150 L 900 150" />
          <path d="M 300 600 L 400 500 L 700 500 L 750 650 L 1200 650" stroke="rgba(255,255,255,0.3)" />
        </g>

        {/* Sweeping data streams along paths */}
        <path d="M -50 200 L 200 200 L 250 300 L 500 300 L 550 150 L 900 150" fill="none" stroke="#f5d06f" strokeWidth="2.5" className="anim-data-stream" />
        <path d="M 300 600 L 400 500 L 700 500 L 750 650 L 1200 650" fill="none" stroke="#fff" strokeWidth="2" className="anim-data-stream" style={{ animationDelay: '3s', strokeDasharray: '80 1600' }} />
      </svg>
    </div>
  );
});

/* ─── 2. Solution Section (Dynamic Geodesic Dome Connection & Celestial Particles) ─── */
export const SolutionBackground = memo(function SolutionBackground() {
  const cx = 500;
  const cy = 480;

  const { points, sparkles } = useMemo(() => {
    const layers = [
      { r: 230, count: 12, color: '#3b82f6' },
      { r: 300, count: 16, color: '#f59e0b' },
      { r: 370, count: 20, color: '#3b82f6' },
      { r: 430, count: 14, color: '#f59e0b' },
    ];

    const pts: { x: number; y: number; layerIdx: number; ptIdx: number; color: string; size: number }[] = [];

    // 1. Generate points along the semi-circular arc (from 180 to 360 degrees)
    layers.forEach((layer, layerIdx) => {
      for (let i = 0; i < layer.count; i++) {
        const angleFraction = i / (layer.count - 1);
        const angle = Math.PI + angleFraction * Math.PI;

        // Deterministic noise coordinates based on indexing to create that organic, custom starry neural shape
        const jitterR = ((layerIdx * 19 + i * 29) % 20) - 10; // -10px to +10px
        const jitterA = (((layerIdx * 31 + i * 17) % 8) - 4) * (Math.PI / 180); // -4 to +4 degrees

        const finalR = layer.r + jitterR;
        const finalAngle = angle + jitterA;

        const x = cx + finalR * Math.cos(finalAngle);
        const y = cy + finalR * Math.sin(finalAngle);

        const size = 1.4 + ((layerIdx * 3 + i * 7) % 1.8);

        pts.push({
          x,
          y,
          layerIdx,
          ptIdx: i,
          color: layer.color,
          size
        });
      }
    });

    const blueLines: string[] = [];
    const goldLines: string[] = [];

    // 2. Arc lines (connecting nodes sequentially on the same curve)
    pts.forEach((p) => {
      const next = pts.find(n => n.layerIdx === p.layerIdx && n.ptIdx === p.ptIdx + 1);
      if (next) {
        const isGold = p.layerIdx === 1 || p.layerIdx === 3;
        if (isGold) {
          goldLines.push(`M ${p.x} ${p.y} L ${next.x} ${next.y}`);
        } else {
          blueLines.push(`M ${p.x} ${p.y} L ${next.x} ${next.y}`);
        }
      }
    });

    // 3. Geodesic triangulation (cross-connecting neighbor layers to form the signature triangular net mesh)
    pts.forEach((p) => {
      if (p.layerIdx < layers.length - 1) {
        const nextLayerPoints = pts.filter(n => n.layerIdx === p.layerIdx + 1);
        const ratio = p.ptIdx / (layers[p.layerIdx].count - 1);
        const targetIdx = Math.round(ratio * (layers[p.layerIdx + 1].count - 1));

        // direct link
        const direct = nextLayerPoints.find(n => n.ptIdx === targetIdx);
        if (direct) {
          blueLines.push(`M ${p.x} ${p.y} L ${direct.x} ${direct.y}`);
        }

        // diagonal left triangulation link
        const diagLeft = nextLayerPoints.find(n => n.ptIdx === targetIdx - 1);
        if (diagLeft) {
          goldLines.push(`M ${p.x} ${p.y} L ${diagLeft.x} ${diagLeft.y}`);
        }

        // diagonal right triangulation link
        const diagRight = nextLayerPoints.find(n => n.ptIdx === targetIdx + 1);
        if (diagRight) {
          blueLines.push(`M ${p.x} ${p.y} L ${diagRight.x} ${diagRight.y}`);
        }
      }
    });

    // Programmatic celestial sparkles and space dust concentrated around the dome arch, matching the user's reference photo
    const sps: { x: number; y: number; size: number; delay: string; color: string }[] = [];
    for (let i = 0; i < 70; i++) {
      const angleFraction = Math.random();
      const angle = Math.PI + angleFraction * Math.PI;

      // We concentrate some sparks around the arch line (radius 210 to 460)
      const radius = 210 + Math.random() * 250;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);

      const isGold = Math.random() > 0.45; // Mix of gold and blue nebular dust
      sps.push({
        x,
        y,
        size: Math.random() * 1.2 + 0.5,
        delay: Math.random() * 8 + 's',
        color: isGold ? '#f59e0b' : '#3b82f6'
      });
    }

    return {
      points: pts,
      bluePathData: blueLines.join(' '),
      goldPathData: goldLines.join(' '),
      sparkles: sps
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[-1]">
      <Sparkles count={12} />

      {/* SVG Dome/Arch Container */}
      <svg
        className="absolute inset-0 w-full h-full opacity-85 md:opacity-95"
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Bottom horizon glowing flare gradient (No filters, extremely fast) */}
          <radialGradient id="horizon-flare" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f5d06f" stopOpacity="0.45" />
            <stop offset="35%" stopColor="#d4a843" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#0a0e1a" stopOpacity="0" />
          </radialGradient>

          {/* Horizontal line laser gradient */}
          <linearGradient id="laser-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(245,158,11,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.9)" />
            <stop offset="52%" stopColor="rgba(245,158,11,0.8)" />
            <stop offset="100%" stopColor="rgba(245,158,11,0)" />
          </linearGradient>
        </defs>

        {/* ── Layer 1: Celestial dust and space sparkles (Micro-size + Multi-layered static overlay!) ── */}
        {sparkles.map((sp, idx) => (
          <g key={`dust-${idx}`} className="anim-twinkle" style={{ animationDelay: sp.delay }}>
            {/* Outer halo */}
            <circle
              cx={sp.x}
              cy={sp.y}
              r={sp.size * 2.0}
              fill={sp.color}
              opacity="0.25"
            />
            {/* White core */}
            <circle
              cx={sp.x}
              cy={sp.y}
              r={sp.size * 0.8}
              fill="#ffffff"
            />
          </g>
        ))}



        {/* ── Layer 3: Interactive neural nodes (Micro-size + Multi-layered corona + white hot core) ── */}
        <g>
          {points.map((pt, idx) => {
            const isGold = pt.layerIdx === 1 || pt.layerIdx === 3;
            const blinkDelay = (pt.ptIdx * 0.3) % 4;
            return (
              <g 
                key={`node-${idx}`} 
                className="anim-node-blink" 
                style={{ 
                  animationDelay: `${blinkDelay}s`, 
                  animationDuration: `${3.5 + (pt.ptIdx % 3)}s` // Slow, majestic pulsing
                }}
              >
                {/* Layer 1: Saturated outer corona */}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={pt.size * 2.2}
                  fill={isGold ? '#f59e0b' : '#3b82f6'}
                  opacity="0.18"
                />
                {/* Layer 2: Saturated inner core glow */}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={pt.size * 1.2}
                  fill={isGold ? '#f59e0b' : '#3b82f6'}
                  opacity="0.55"
                />
                {/* Layer 3: Sharp white-hot center */}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={pt.size * 0.45}
                  fill="#ffffff"
                />
              </g>
            );
          })}
        </g>

        {/* ── Layer 4: Giant glowing sunflare at the bottom center of the arch ── */}
        <ellipse
          cx={cx}
          cy={cy + 10}
          rx="250"
          ry="65"
          fill="url(#horizon-flare)"
          className="anim-orb-breathe"
        />

        {/* Bright horizontal base laser light framing the bottom, hãm vệt sáng cực đẹp */}
        <path
          d={`M ${cx - 400} ${cy + 10} L ${cx + 400} ${cy + 10}`}
          stroke="url(#laser-line)"
          strokeWidth="2.0"
          opacity="0.85"
        />
      </svg>
    </div>
  );
});

/* ─── 3. How It Works Section (Process / PCB Traces) ─── */
export const HowItWorksBackground = memo(function HowItWorksBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[-1]">
      <Sparkles count={15} />

      {/* High-tech PCB traces representing process and flow */}
      <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
        {/* Base circuit traces */}
        <g stroke="rgba(212,168,67,0.15)" strokeWidth="2" fill="none">
          <path d="M -100 150 L 200 150 L 250 200 L 800 200 L 850 150 L 1500 150" />
          <path d="M -100 350 L 300 350 L 350 300 L 900 300 L 950 350 L 1500 350" stroke="rgba(255,255,255,0.1)" />
          <path d="M -100 550 L 150 550 L 200 600 L 700 600 L 750 550 L 1500 550" />
        </g>

        {/* Nodes at intersections */}
        <g className="anim-node-blink">
          <circle cx="200" cy="150" r="4" />
          <circle cx="800" cy="200" r="4" />
          <circle cx="300" cy="350" r="4" />
          <circle cx="900" cy="300" r="4" />
          <circle cx="150" cy="550" r="4" />
          <circle cx="700" cy="600" r="4" />
        </g>

        {/* Data flowing left to right */}
        <path d="M -100 150 L 200 150 L 250 200 L 800 200 L 850 150 L 1500 150" fill="none" stroke="#f5d06f" strokeWidth="3" className="anim-data-stream" style={{ animationDuration: '8s' }} />
        <path d="M -100 350 L 300 350 L 350 300 L 900 300 L 950 350 L 1500 350" fill="none" stroke="#fff" strokeWidth="2.5" className="anim-data-stream" style={{ animationDuration: '7s', animationDelay: '2s' }} />
        <path d="M -100 550 L 150 550 L 200 600 L 700 600 L 750 550 L 1500 550" fill="none" stroke="#f5d06f" strokeWidth="3" className="anim-data-stream" style={{ animationDuration: '9s', animationDelay: '4s' }} />
      </svg>
    </div>
  );
});

/* ─── 4. Testimonials Section (Constellation / Connections) ─── */
export const TestimonialsBackground = memo(function TestimonialsBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[-1]">
      <Sparkles count={25} />

      {/* Abstract constellation network (Community of users) */}
      <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
        {/* Network connections */}
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none">
          <path d="M 10% 20% L 30% 15% L 40% 40% L 10% 20%" />
          <path d="M 40% 40% L 70% 30% L 85% 50% L 60% 70% L 40% 40%" />
          <path d="M 60% 70% L 30% 80% L 20% 60% L 40% 40%" />
          <path d="M 70% 30% L 90% 20%" />
        </g>

        {/* Constellation Nodes */}
        <circle cx="10%" cy="20%" r="3" fill="#d4a843" className="anim-node-blink" style={{ animationDelay: '0s' }} />
        <circle cx="30%" cy="15%" r="4" fill="#fff" className="anim-node-blink" style={{ animationDelay: '1s' }} />
        <circle cx="40%" cy="40%" r="5" fill="#d4a843" className="anim-node-blink" style={{ animationDelay: '0.5s' }} />
        <circle cx="70%" cy="30%" r="4" fill="#fff" className="anim-node-blink" style={{ animationDelay: '2s' }} />
        <circle cx="85%" cy="50%" r="3" fill="#d4a843" className="anim-node-blink" style={{ animationDelay: '1.5s' }} />
        <circle cx="60%" cy="70%" r="5" fill="#fff" className="anim-node-blink" style={{ animationDelay: '0.2s' }} />
        <circle cx="30%" cy="80%" r="3" fill="#d4a843" className="anim-node-blink" style={{ animationDelay: '2.5s' }} />
        <circle cx="20%" cy="60%" r="4" fill="#fff" className="anim-node-blink" style={{ animationDelay: '1.2s' }} />
        <circle cx="90%" cy="20%" r="3" fill="#d4a843" className="anim-node-blink" style={{ animationDelay: '0.8s' }} />
      </svg>
    </div>
  );
});

/* ─── 5. CTA Section (Vertical Beams / Ascend) ─── */
export const CTABackground = memo(function CTABackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[-1]">
      <Sparkles count={30} />

      {/* High-tech vertical light beams shooting upward */}
      <div className="absolute inset-0 flex justify-around opacity-40">
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} className="relative w-[2px] h-full bg-white/5">
            <div
              className="absolute bottom-0 w-full h-[200px] bg-gradient-to-t from-transparent via-gold to-transparent anim-beam-up filter drop-shadow-[0_0_10px_rgba(212,168,67,0.8)]"
              style={{ animationDelay: `${Math.random() * 4}s`, animationDuration: `${Math.random() * 2 + 3}s` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
});
