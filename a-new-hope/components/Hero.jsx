// Hero.jsx — full-viewport opening. Dot grid is the visual argument.
const { useState, useEffect, useMemo } = React;

const DOT_COUNT = 14;          // confirmed students lost, 2017–2026
const COLS_DESKTOP = 7;
const COLS_MOBILE = 5;

function Hero() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' && window.innerWidth < 640
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const cols = isMobile ? COLS_MOBILE : COLS_DESKTOP;
  const dotSize = isMobile ? 10 : 12;
  const gap = isMobile ? 16 : 22;

  // Subtle stagger-in on mount, so the grid feels hand-placed not rendered
  const dots = useMemo(() => Array.from({ length: DOT_COUNT }), []);

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: 24,
        paddingRight: 24,
        minHeight: '100svh',
        backgroundColor: '#FAFAF7',
        color: '#111110',
      }}
    >
      {/* Top meta — tiny, almost a dateline */}
      <div
        style={{
          position: 'absolute',
          top: 24,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'space-between',
          paddingLeft: 24,
          paddingRight: 24,
          fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
          fontSize: 11,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: '#6B6B68',
        }}
      >
        <span>An investigation</span>
        <span>2017 — 2026</span>
      </div>

      {/* Headline */}
      <h1
        style={{
          textAlign: 'center',
          fontFamily: '"Instrument Serif", "Tiempos", Georgia, serif',
          fontWeight: 400,
          fontSize: 'clamp(40px, 8vw, 76px)',
          lineHeight: 1.02,
          letterSpacing: '-0.01em',
          marginBottom: 'clamp(40px, 7vh, 72px)',
          maxWidth: '18ch',
        }}
      >
        Each dot is a student.
      </h1>

      {/* Dot grid */}
      <div
        role="img"
        aria-label={`${DOT_COUNT} students lost to suicide at IIT Kharagpur, 2017 to 2026`}
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, ${dotSize}px)`,
          columnGap: gap,
          rowGap: gap,
          justifyContent: 'center',
        }}
      >
        {dots.map((_, i) => (
          <span
            key={i}
            style={{
              width: dotSize,
              height: dotSize,
              borderRadius: '50%',
              backgroundColor: '#7A2E2E',
              display: 'block',
              opacity: 0,
              animation: `heroDotIn 600ms ease-out forwards`,
              animationDelay: `${180 + i * 28}ms`,
            }}
          />
        ))}
      </div>

      {/* Caption */}
      <p
        style={{
          textAlign: 'center',
          fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
          fontSize: 'clamp(13px, 1.6vw, 15px)',
          lineHeight: 1.7,
          color: '#3A3A38',
          marginTop: 'clamp(40px, 7vh, 72px)',
          maxWidth: '44ch',
          letterSpacing: '0.005em',
        }}
      >
        Fourteen students in nine years.{' '}
        <span style={{ color: '#111110' }}>
          Four of them in six months during 2025.
        </span>{' '}
        One more, four days ago.
      </p>

      {/* Scroll cue */}
      <button
        onClick={() =>
          window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
        }
        style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          bottom: 28,
          fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
          fontSize: 11,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#6B6B68',
          background: 'transparent',
          border: 0,
          cursor: 'pointer',
          animation: 'heroScrollIn 800ms ease-out 1600ms backwards',
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          style={{
            animation: 'heroChev 2.4s ease-in-out infinite',
          }}
        >
          <path
            d="M3 5.5L7 9.5L11 5.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Scroll</span>
      </button>

      <style>{`
        @keyframes heroDotIn {
          from { opacity: 0; transform: translateY(3px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroScrollIn {
          from { opacity: 0; transform: translate(-50%, 8px); }
          to   { opacity: 0.9; transform: translate(-50%, 0); }
        }
        @keyframes heroChev {
          0%, 100% { transform: translateY(0); opacity: 0.6; }
          50%      { transform: translateY(3px); opacity: 1; }
        }
      `}</style>
    </section>
  );
}

window.Hero = Hero;
