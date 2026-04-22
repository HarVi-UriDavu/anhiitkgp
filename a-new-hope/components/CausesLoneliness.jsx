// CausesLoneliness.jsx — Root Causes 04/04
// Grid of 15,000 dots (150×100) representing the entire IIT KGP campus.
// Most are dimmed. Only a handful are "connected" with flickering lines.
// The emptiness of connection at maximum density is the argument.

const CAMPUS_TOTAL = 15000;
const GRID_COLS = 150;
const GRID_ROWS = 100; // 150 × 100 = 15,000

function CausesLoneliness() {
  const { ref, inView } = useReveal({ start: 0.85, end: 0.4 });
  const canvasRef = React.useRef(null);
  const animRef = React.useRef(null);

  React.useEffect(() => {
    if (!inView) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const colGap = W / GRID_COLS;
    const rowGap = H / GRID_ROWS;
    const r = Math.min(colGap, rowGap) * 0.28;

    // Pre-compute dot positions
    const dots = [];
    for (let row = 0; row < GRID_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        dots.push({
          x: (col + 0.5) * colGap,
          y: (row + 0.5) * rowGap,
          idx: row * GRID_COLS + col,
        });
      }
    }

    // Only ~12 pairs share a visible connection — out of 15,000
    const pairs = [];
    const used = new Set();
    while (pairs.length < 12) {
      const a = Math.floor(Math.random() * dots.length);
      // Pick partner near-ish but not adjacent
      const offset = 8 + Math.floor(Math.random() * 40);
      const b = (a + offset) % dots.length;
      if (!used.has(a) && !used.has(b) && a !== b) {
        pairs.push([a, b]);
        used.add(a);
        used.add(b);
      }
    }
    const connectedSet = new Set(pairs.flat());

    let tick = 0;

    const draw = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, W, H);

      // Draw all dots (single pass, grouped by opacity for performance)
      dots.forEach((d) => {
        const isConnected = connectedSet.has(d.idx);
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isConnected ? '#7A2E2E' : '#111110';
        ctx.globalAlpha = isConnected ? 0.85 : 0.12;
        ctx.fill();
      });

      // Draw flickering connection lines on top
      pairs.forEach(([ai, bi]) => {
        const a = dots[ai], b = dots[bi];
        const pulse = 0.3 + 0.25 * Math.sin(tick * 1.5 + ai * 0.4);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = '#7A2E2E';
        ctx.globalAlpha = pulse * 0.75;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      });

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [inView]);

  return (
    <section
      ref={ref}
      data-screen-label="09 Causes — Loneliness"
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
        <span>Root Causes · 04 / 04</span>
      </div>

      <h2 style={{ ...tollStyles.tollHeadline, marginBottom: 'clamp(20px, 3vh, 40px)' }}>Alone in a crowd.</h2>

      {/* Counter line */}
      <div style={{ textAlign: 'center', fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6B6B68', marginBottom: 16, alignSelf: 'center' }}>
        Each dot is one student —{' '}
        <span style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontSize: 18, textTransform: 'none', letterSpacing: 0, color: '#111110' }}>
          {CAMPUS_TOTAL.toLocaleString('en-IN')}
        </span>
        {' '}on one campus
      </div>

      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          maxWidth: 960,
          alignSelf: 'center',
          height: 'clamp(200px, 38vh, 400px)',
          display: 'block',
        }}
      />

      <div style={{ marginTop: 28, textAlign: 'center', maxWidth: 520, alignSelf: 'center' }}>
        <p style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(20px, 2.6vw, 26px)', lineHeight: 1.45, color: '#111110', margin: '0 0 12px' }}>
          15,000 people on one campus.{' '}
          <span style={{ color: '#7A2E2E', fontStyle: 'normal' }}>
            Most conversations end at "how are you."
          </span>
        </p>
        <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13, color: '#6B6B68', lineHeight: 1.6, margin: 0, letterSpacing: '0.01em' }}>
          Loneliness scales with density, not distance.
        </p>
      </div>
    </section>
  );
}

window.CausesLoneliness = CausesLoneliness;
