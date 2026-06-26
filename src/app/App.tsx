import { useEffect, useRef } from "react";

const MARQUEE_LIGHTS: { x: number; y: number; delay: number; size: number }[] = [
  { x: 5, y: 12, delay: 0, size: 3 },
  { x: 8, y: 8, delay: 0.4, size: 2 },
  { x: 12, y: 15, delay: 0.8, size: 3 },
  { x: 3, y: 25, delay: 1.2, size: 2 },
  { x: 90, y: 10, delay: 0.2, size: 3 },
  { x: 95, y: 18, delay: 0.6, size: 2 },
  { x: 88, y: 22, delay: 1.0, size: 3 },
  { x: 93, y: 30, delay: 1.4, size: 2 },
  { x: 15, y: 85, delay: 0.3, size: 2 },
  { x: 20, y: 90, delay: 0.7, size: 3 },
  { x: 10, y: 78, delay: 1.1, size: 2 },
  { x: 82, y: 82, delay: 0.5, size: 3 },
  { x: 87, y: 88, delay: 0.9, size: 2 },
  { x: 78, y: 92, delay: 1.3, size: 2 },
  { x: 50, y: 4, delay: 0.15, size: 2 },
  { x: 45, y: 96, delay: 0.55, size: 2 },
  { x: 55, y: 97, delay: 0.95, size: 3 },
];

function FilmReel({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="6" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 6" />
      <circle cx="100" cy="100" r="22" fill="currentColor" />
      <circle cx="100" cy="100" r="10" fill="none" stroke="#0a0805" strokeWidth="3" />
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 100 + 22 * Math.cos(rad);
        const y1 = 100 + 22 * Math.sin(rad);
        const x2 = 100 + 86 * Math.cos(rad);
        const y2 = 100 + 86 * Math.sin(rad);
        return <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="5" />;
      })}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 100 + 74 * Math.cos(rad);
        const cy = 100 + 74 * Math.sin(rad);
        return <circle key={angle} cx={cx} cy={cy} r="7" fill="#0a0805" stroke="currentColor" strokeWidth="2" />;
      })}
      <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

function Clapperboard({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 200" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="60" width="220" height="130" rx="4" fill="currentColor" />
      <rect x="20" y="70" width="200" height="110" rx="2" fill="#0a0805" />
      {[90, 110, 130, 150, 170].map((y) => (
        <line key={y} x1="20" y1={y} x2="220" y2={y} stroke="currentColor" strokeWidth="1" opacity="0.3" />
      ))}
      <rect x="10" y="20" width="220" height="45" rx="4" fill="currentColor" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={10 + i * 33} y="20" width="18" height="45" fill="#0a0805" />
      ))}
      <rect x="10" y="58" width="220" height="8" fill="currentColor" opacity="0.7" />
      <rect x="25" y="75" width="90" height="20" rx="2" fill="currentColor" opacity="0.15" />
      <rect x="25" y="100" width="130" height="12" rx="2" fill="currentColor" opacity="0.1" />
      <rect x="25" y="118" width="110" height="12" rx="2" fill="currentColor" opacity="0.1" />
    </svg>
  );
}

function VintageCamera({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 200" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="50" width="160" height="120" rx="6" fill="currentColor" />
      <circle cx="130" cy="110" r="45" fill="#0a0805" stroke="currentColor" strokeWidth="4" />
      <circle cx="130" cy="110" r="35" fill="#0a0805" stroke="currentColor" strokeWidth="2" />
      <circle cx="130" cy="110" r="22" fill="currentColor" opacity="0.2" />
      <circle cx="130" cy="110" r="12" fill="currentColor" opacity="0.4" />
      <rect x="200" y="60" width="50" height="35" rx="3" fill="currentColor" />
      <rect x="205" y="65" width="40" height="25" rx="2" fill="#0a0805" />
      <rect x="70" y="25" width="100" height="28" rx="4" fill="currentColor" />
      <rect x="80" y="30" width="80" height="18" rx="2" fill="#0a0805" />
      <rect x="200" y="110" width="30" height="55" rx="4" fill="currentColor" />
      <rect x="100" y="170" width="60" height="12" rx="3" fill="currentColor" />
      <circle cx="55" cy="80" r="8" fill="#0a0805" stroke="currentColor" strokeWidth="2" />
      <circle cx="55" cy="140" r="8" fill="#0a0805" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function DirectorsChair({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 220" className={className} xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="20" x2="50" y2="220" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      <line x1="140" y1="20" x2="110" y2="220" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      <line x1="30" y1="220" x2="80" y2="100" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      <line x1="130" y1="220" x2="80" y2="100" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      <path d="M35 145 Q80 155 125 145" stroke="currentColor" strokeWidth="14" fill="none" strokeLinecap="round" />
      <rect x="15" y="30" width="130" height="55" rx="4" fill="currentColor" />
      <rect x="10" y="85" width="35" height="10" rx="3" fill="currentColor" />
      <rect x="115" y="85" width="35" height="10" rx="3" fill="currentColor" />
      <rect x="30" y="42" width="100" height="30" rx="3" fill="#0a0805" />
      <text x="80" y="62" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="Cinzel, serif" fontWeight="600">DIRECTOR</text>
    </svg>
  );
}

function FilmStrip({ className }: { className?: string }) {
  const frames = Array.from({ length: 9 });
  return (
    <svg viewBox="0 0 720 100" className={className} xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
      <rect x="0" y="0" width="720" height="100" fill="currentColor" />
      {frames.map((_, i) => (
        <rect key={`t${i}`} x={10 + i * 80} y="6" width="22" height="14" rx="3" fill="#0a0805" />
      ))}
      {frames.map((_, i) => (
        <rect key={`b${i}`} x={10 + i * 80} y="80" width="22" height="14" rx="3" fill="#0a0805" />
      ))}
      {frames.map((_, i) => (
        <rect key={`f${i}`} x={6 + i * 80} y="24" width="60" height="52" rx="2" fill="#0a0805" />
      ))}
      {frames.map((_, i) => (
        <line key={`d${i}`} x1={68 + i * 80} y1="24" x2={68 + i * 80} y2="76" stroke="currentColor" strokeWidth="3" />
      ))}
    </svg>
  );
}

function GlamourSilhouette({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 280" className={className} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="28" rx="22" ry="26" fill="currentColor" />
      <path d="M38 18 Q30 8 38 2 Q50 -2 55 10" fill="currentColor" />
      <path d="M82 18 Q90 8 82 2 Q70 -2 65 10" fill="currentColor" />
      <path d="M42 30 Q34 38 36 48" fill="currentColor" />
      <rect x="52" y="52" width="16" height="18" rx="4" fill="currentColor" />
      <path d="M20 70 Q30 60 60 65 Q90 60 100 70 L108 200 Q80 215 60 210 Q40 215 12 200 Z" fill="currentColor" />
      <path d="M12 200 Q0 230 10 260 Q35 270 60 265 Q85 270 110 260 Q120 230 108 200 Q80 215 60 210 Q40 215 12 200 Z" fill="currentColor" />
      <path d="M20 70 Q5 90 8 120 Q12 130 20 128 Q24 115 25 95 L20 70Z" fill="currentColor" />
      <path d="M100 70 Q115 90 112 120 Q108 130 100 128 Q96 115 95 95 L100 70Z" fill="currentColor" />
      <path d="M46 68 Q60 78 74 68" stroke="#f0d060" strokeWidth="2" fill="none" />
      <circle cx="60" cy="79" r="3" fill="#f0d060" />
    </svg>
  );
}

function ActorSilhouette({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 290" className={className} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="22" rx="38" ry="8" fill="currentColor" />
      <rect x="32" y="4" width="56" height="22" rx="6" fill="currentColor" />
      <ellipse cx="60" cy="48" rx="20" ry="22" fill="currentColor" />
      <rect x="52" y="68" width="16" height="14" rx="3" fill="currentColor" />
      <path d="M20 82 Q35 72 60 76 Q85 72 100 82 L96 190 H24 Z" fill="currentColor" />
      <path d="M60 76 L48 100 L60 96 L72 100 Z" fill="#0a0805" />
      <circle cx="60" cy="86" r="3" fill="#c9a84c" />
      <rect x="24" y="188" width="32" height="90" rx="4" fill="currentColor" />
      <rect x="64" y="188" width="32" height="90" rx="4" fill="currentColor" />
      <ellipse cx="40" cy="280" rx="20" ry="8" fill="currentColor" />
      <ellipse cx="80" cy="280" rx="20" ry="8" fill="currentColor" />
      <path d="M20 82 Q4 110 8 145 Q14 155 22 150 Q26 130 28 105 L20 82Z" fill="currentColor" />
      <path d="M100 82 Q116 110 112 145 Q106 155 98 150 Q94 130 92 105 L100 82Z" fill="currentColor" />
    </svg>
  );
}

function DiamondDivider() {
  return (
    <div className="flex items-center gap-4 w-full max-w-lg mx-auto">
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, #c9a84c)" }} />
      <svg viewBox="0 0 40 20" width="40" height="20" style={{ color: "#c9a84c", flexShrink: 0 }}>
        <polygon points="20,2 38,10 20,18 2,10" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <polygon points="20,6 32,10 20,14 8,10" fill="currentColor" opacity="0.5" />
      </svg>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, #c9a84c)" }} />
    </div>
  );
}

function OrnamentalCorner({ flipX = false, flipY = false }: { flipX?: boolean; flipY?: boolean }) {
  return (
    <svg
      viewBox="0 0 80 80"
      width="80"
      height="80"
      style={{ color: "#c9a84c", transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})` }}
    >
      <path d="M4 4 L40 4 L4 40 Z" fill="currentColor" opacity="0.15" />
      <path d="M4 4 L22 4 L4 22" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M4 4 L32 4 L4 32" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <circle cx="4" cy="4" r="4" fill="currentColor" />
      <path d="M14 4 Q14 14 4 14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="4" r="2" fill="currentColor" opacity="0.6" />
      <circle cx="4" cy="24" r="2" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.offsetWidth || window.innerWidth || 1280;
    const h = canvas.offsetHeight || window.innerHeight || 800;
    canvas.width = w;
    canvas.height = h;
    if (w <= 0 || h <= 0) return;
    const imageData = ctx.createImageData(w, h);
    for (let i = 0; i < imageData.data.length; i += 4) {
      const v = Math.random() * 30;
      imageData.data[i] = v;
      imageData.data[i + 1] = v * 0.8;
      imageData.data[i + 2] = 0;
      imageData.data[i + 3] = Math.random() * 40;
    }
    ctx.putImageData(imageData, 0, 0);
  }, []);

  return (
    <div
      className="relative w-full min-h-screen overflow-hidden bg-background text-foreground"
      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
    >
      {/* Film grain */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10 mix-blend-overlay opacity-40"
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      {/* Corner gold glow */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: [
            "radial-gradient(ellipse 40% 40% at 0% 0%, rgba(201,168,76,0.08) 0%, transparent 70%)",
            "radial-gradient(ellipse 40% 40% at 100% 0%, rgba(201,168,76,0.08) 0%, transparent 70%)",
            "radial-gradient(ellipse 40% 40% at 0% 100%, rgba(201,168,76,0.08) 0%, transparent 70%)",
            "radial-gradient(ellipse 40% 40% at 100% 100%, rgba(201,168,76,0.08) 0%, transparent 70%)",
          ].join(", "),
        }}
      />

      {/* Outer border frame */}
      <div
        className="absolute z-20 pointer-events-none"
        style={{
          inset: "16px",
          border: "1px solid rgba(201,168,76,0.5)",
          boxShadow: "inset 0 0 0 4px rgba(201,168,76,0.12), inset 0 0 0 6px rgba(201,168,76,0.06)",
        }}
      />
      <div
        className="absolute z-20 pointer-events-none"
        style={{ inset: "22px", border: "1px solid rgba(201,168,76,0.2)" }}
      />

      {/* Corner ornaments */}
      <div className="absolute top-4 left-4 z-30 pointer-events-none">
        <OrnamentalCorner />
      </div>
      <div className="absolute top-4 right-4 z-30 pointer-events-none">
        <OrnamentalCorner flipX />
      </div>
      <div className="absolute bottom-4 left-4 z-30 pointer-events-none">
        <OrnamentalCorner flipY />
      </div>
      <div className="absolute bottom-4 right-4 z-30 pointer-events-none">
        <OrnamentalCorner flipX flipY />
      </div>

      {/* Marquee lights */}
      {MARQUEE_LIGHTS.map((light, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none z-20"
          style={{
            left: `${light.x}%`,
            top: `${light.y}%`,
            width: `${light.size}px`,
            height: `${light.size}px`,
            background: "#f0d060",
            boxShadow: `0 0 ${light.size * 3}px ${light.size}px rgba(240,208,96,0.6)`,
            animation: `marqueePulse 2.4s ease-in-out ${light.delay}s infinite`,
          }}
        />
      ))}

      {/* Film reel — large, left bleed */}
      <div
        className="absolute pointer-events-none z-20"
        style={{ left: "-60px", top: "10%", opacity: 0.28 }}
      >
        <FilmReel
          className="text-[#c9a84c]"
          style={{ width: "300px", height: "300px", animation: "slowSpin 40s linear infinite" }}
        />
      </div>

      {/* Film reel — small, right bleed */}
      <div
        className="absolute pointer-events-none z-20"
        style={{ right: "-40px", bottom: "18%", opacity: 0.22 }}
      >
        <FilmReel
          className="text-[#c9a84c]"
          style={{ width: "200px", height: "200px", animation: "slowSpin 28s linear infinite reverse" }}
        />
      </div>

      {/* Clapperboard — upper right */}
      <div
        className="absolute pointer-events-none z-20"
        style={{ right: "4%", top: "6%", opacity: 0.35, transform: "rotate(8deg)" }}
      >
        <Clapperboard className="w-40 h-32 text-[#c9a84c]" />
      </div>

      {/* Vintage camera — lower right */}
      <div
        className="absolute pointer-events-none z-20"
        style={{ right: "3%", bottom: "10%", opacity: 0.35, transform: "rotate(-5deg)" }}
      >
        <VintageCamera className="w-48 h-36 text-[#c9a84c]" />
      </div>

      {/* Director's chair — lower left */}
      <div
        className="absolute pointer-events-none z-20"
        style={{ left: "3%", bottom: "8%", opacity: 0.30, transform: "rotate(3deg)" }}
      >
        <DirectorsChair className="w-28 h-44 text-[#c9a84c]" />
      </div>

      {/* Film strip — bottom */}
      <div
        className="absolute pointer-events-none z-20"
        style={{ bottom: "3.5%", left: "5%", right: "5%", opacity: 0.4 }}
      >
        <FilmStrip className="w-full h-14 text-[#8b6914]" />
      </div>

      {/* Glamour actress silhouette */}
      <div
        className="absolute pointer-events-none z-25"
        style={{
          bottom: "14%",
          left: "16%",
          filter: "drop-shadow(0 0 24px rgba(201,168,76,0.25))",
          animation: "float 6s ease-in-out infinite",
        }}
      >
        <GlamourSilhouette className="w-24 h-60 text-[#8b6914] opacity-70" />
      </div>

      {/* Actor silhouette */}
      <div
        className="absolute pointer-events-none z-25"
        style={{
          bottom: "14%",
          right: "18%",
          filter: "drop-shadow(0 0 20px rgba(201,168,76,0.2))",
          animation: "float 7s ease-in-out 1s infinite",
        }}
      >
        <ActorSilhouette className="w-20 h-56 text-[#7a5c12] opacity-65" />
      </div>

      {/* Second actress — faint far right */}
      <div
        className="absolute pointer-events-none z-20 hidden sm:block"
        style={{ bottom: "15%", right: "7%", opacity: 0.35 }}
      >
        <GlamourSilhouette className="w-16 h-44 text-[#5a4010]" />
      </div>

      {/* ── Central typography ── */}
      <div className="relative z-30 flex flex-col items-center justify-center min-h-screen px-8 py-20">
        {/* Top ornament */}
        <div className="mb-6 opacity-70">
          <svg viewBox="0 0 200 20" width="200" height="20" style={{ color: "#c9a84c" }}>
            <line x1="0" y1="10" x2="70" y2="10" stroke="currentColor" strokeWidth="1" />
            <polygon points="80,2 88,10 80,18 72,10" fill="currentColor" opacity="0.8" />
            <polygon points="100,4 112,10 100,16 88,10" fill="none" stroke="currentColor" strokeWidth="1" />
            <polygon points="120,2 128,10 120,18 112,10" fill="currentColor" opacity="0.8" />
            <line x1="130" y1="10" x2="200" y2="10" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>

        <p
          className="text-xs tracking-[0.4em] uppercase mb-3"
          style={{ fontFamily: "'Cinzel', serif", color: "#a08040", opacity: 0.6 }}
        >
          Presents
        </p>

        <h1
          className="text-center leading-none mb-2 uppercase tracking-widest"
          style={{
            fontFamily: "'Cinzel', serif",
            fontWeight: 900,
            fontSize: "clamp(2.8rem, 10vw, 8rem)",
            background: "linear-gradient(135deg, #8b6914 0%, #c9a84c 30%, #f0d060 50%, #c9a84c 70%, #8b6914 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            backgroundSize: "200% 100%",
            animation: "shimmer 4s ease-in-out infinite",
            filter: "drop-shadow(0 0 30px rgba(201,168,76,0.4))",
          }}
        >
          Hollywood
        </h1>

        <p
          className="text-center mt-3 mb-6"
          style={{
            fontFamily: "'IM Fell English', 'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: "clamp(1rem, 2.5vw, 1.5rem)",
            color: "#c9a84c",
            letterSpacing: "0.08em",
            opacity: 0.85,
          }}
        >
          The Golden Age of Cinema
        </p>

        <DiamondDivider />

        <p
          className="mt-5 tracking-[0.6em] text-xs"
          style={{ fontFamily: "'Cinzel', serif", color: "#c9a84c", opacity: 0.5 }}
        >
          MCMXXVII · MCMLX
        </p>

        <p
          className="mt-8 text-center max-w-xs text-sm"
          style={{
            fontFamily: "'IM Fell English', Georgia, serif",
            fontStyle: "italic",
            color: "#f5ead0",
            lineHeight: 1.7,
            opacity: 0.4,
          }}
        >
          "Every great film should seem new every time you see it."
        </p>
        <p
          className="mt-1 text-xs tracking-widest"
          style={{ fontFamily: "'Cinzel', serif", color: "#c9a84c", opacity: 0.3 }}
        >
          — Roger Ebert
        </p>
      </div>

      <style>{`
        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes marqueePulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }
        @keyframes slowSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
}
