// CausesRatRace.jsx — Root Causes 02/04
// 15,000 students, 7 "acceptable" destinations.
// Canvas shows a representative stream toward the same few halos.
// Dots that don't make it fade out. ~5% "win" and reset.

const CAMPUS_SIZE = 15000;
const RAT_DESTINATIONS = [
  { label: 'Consulting', x: 0.86, y: 0.15 },
  { label: 'Quant',      x: 0.91, y: 0.30 },
  { label: 'Big Tech',   x: 0.89, y: 0.47 },
  { label: 'IB',         x: 0.93, y: 0.63 },
  { label: 'PSU',        x: 0.84, y: 0.77 },
  { label: 'MBA',        x: 0.78, y: 0.90 },
  { label: 'Fellowship', x: 0.80, y: 0.06 },
];

function CausesRatRace() {
  const { ref, inView } = useReveal({ start: 0.85, end: 0.4 });
  const canvasRef = React.useRef(null);
  const animRef = React.useRef(null);
  const dotsRef = React.useRef(null);
  const hoveredRef = React.useRef(null);
  const [hoveredDest, setHoveredDest] = React.useState(null);

  React.useEffect(() => { hoveredRef.current = hoveredDest; }, [hoveredDest]);

  React.useEffect(() => {
    if (!inView) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;

    // Use 600 animated dots to represent the 15,000 — label states the real number
    const DOT_COUNT = 600;
    if (!dotsRef.current) {
      dotsRef.current = Array.from({ length: DOT_COUNT }, (_, i) => ({
        x: Math.random() * W() * 0.22,
        y: Math.random() * H(),
        vx: 0.3 + Math.random() * 0.5,
        vy: (Math.random() - 0.5) * 0.22,
        destIdx: i % RAT_DESTINATIONS.length,
        wins: Math.random() < 0.05,
        opacity: 0.55 + Math.random() * 0.45,
        r: 1.8 + Math.random() * 1.4,
      }));
    }

    const draw = () => {
      const w = W(), h = H();
      ctx.clearRect(0, 0, w, h);
      const hov = hoveredRef.current;

      dotsRef.current.forEach((d) => {
        const dest = RAT_DESTINATIONS[d.destIdx];
        const tx = dest.x * w, ty = dest.y * h;
        const dx = tx - d.x, dy = ty - d.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 10) {
          if (d.wins) {
            d.x = Math.random() * w * 0.22;
            d.y = Math.random() * h;
            d.opacity = 0.55 + Math.random() * 0.45;
          } else {
            d.opacity = Math.max(0.04, d.opacity - 0.006);
            if (d.opacity <= 0.05) {
              d.x = Math.random() * w * 0.22;
              d.y = Math.random() * h;
              d.opacity = 0.55 + Math.random() * 0.45;
            }
          }
        } else {
          d.x += d.vx + (dx / dist) * 0.55;
          d.y += d.vy + (dy / dist) * 0.18;
        }

        const isHigh = hov === d.destIdx;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = isHigh ? '#7A2E2E' : '#111110';
        ctx.globalAlpha = isHigh ? Math.min(d.opacity + 0.35, 1) : d.opacity * 0.38;
        ctx.fill();
      });

      RAT_DESTINATIONS.forEach((dest, i) => {
        const cx = dest.x * w, cy = dest.y * h;
        const isH = hov === i;
        ctx.beginPath();
        ctx.arc(cx, cy, isH ? 16 : 11, 0, Math.PI * 2);
        ctx.fillStyle = '#7A2E2E';
        ctx.globalAlpha = isH ? 0.95 : 0.6;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = isH ? '#111110' : '#5A5A58';
        ctx.font = `${isH ? '600' : '400'} 11px Inter, sans-serif`;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(dest.label, cx - 20, cy);
      });

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [inView]);

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const w = canvas.offsetWidth, h = canvas.offsetHeight;
    let found = null;
    RAT_DESTINATIONS.forEach((dest, i) => {
      const dx = mx - dest.x * w, dy = my - dest.y * h;
      if (Math.sqrt(dx * dx + dy * dy) < 24) found = i;
    });
    setHoveredDest(found);
  };

  return (
    <section
      ref={ref}
      data-screen-label="07 Causes — Rat Race"
      style={{
        minHeight: '100svh',
        backgroundColor: '#F4F4EF',
        color: '#111110',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '96px 24px',
        position: 'relative',
      }}
    >
      <div style={{ position: 'absolute', top: 32, left: 24, fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#6B6B68', display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#7A2E2E', display: 'inline-block' }} />
        <span>Root Causes · 02 / 04</span>
      </div>

      <h2 style={{ ...tollStyles.tollHeadline, marginBottom: 'clamp(16px, 3vh, 32px)' }}>The rat race.</h2>

      <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 'clamp(13px, 1.4vw, 15px)', color: '#6B6B68', textAlign: 'center', maxWidth: '52ch', alignSelf: 'center', lineHeight: 1.65, marginBottom: 'clamp(16px, 3vh, 32px)', marginTop: 0 }}>
        IIT Kharagpur is one of the best institutes in India. The people here are brilliant and driven.
        That same energy turns cut-throat. Everything converges on the same few outcomes — and the ones who don't fit are left wondering if they ever belonged.
      </p>

      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredDest(null)}
        style={{ width: '100%', maxWidth: 900, alignSelf: 'center', height: 'clamp(240px, 40vh, 440px)', display: 'block', cursor: 'default' }}
      />

      <div style={{ marginTop: 28, textAlign: 'center', maxWidth: 560, alignSelf: 'center' }}>
        <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13, color: '#3A3A38', letterSpacing: '0.05em' }}>
          Students on campus:{' '}
          <span style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontSize: 22, color: '#111110' }}>
            {CAMPUS_SIZE.toLocaleString('en-IN')}
          </span>
          {'   ·   '}
          Acceptable destinations:{' '}
          <span style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontSize: 22, color: '#7A2E2E' }}>
            {RAT_DESTINATIONS.length}
          </span>
        </div>
        <p style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(18px, 2.4vw, 22px)', lineHeight: 1.45, color: '#111110', marginTop: 16 }}>
          Everyone is running the same race.{' '}
          <span style={{ color: '#7A2E2E', fontStyle: 'normal' }}>Most are told they've lost.</span>
        </p>
      </div>
    </section>
  );
}

window.CausesRatRace = CausesRatRace;
