// CausesEchoChamber.jsx — Root Causes 03/04
// 15,000 students on one campus. All conversations converge on 4 topics.
// If you don't care about Placements / CGPA / PORs / Internships — you're invisible.
// The echo chamber compounds loneliness: you're surrounded by people and still alone.

const ECHO_TOPICS = [
  { label: 'Placements' },
  { label: 'CGPA' },
  { label: 'PORs' },
  { label: 'Internships' },
];

function CausesEchoChamber() {
  const { ref, inView } = useReveal({ start: 0.85, end: 0.35 });
  const canvasRef = React.useRef(null);
  const animRef = React.useRef(null);

  React.useEffect(() => {
    if (!inView) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    ctx.scale(dpr, dpr);

    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    const cx = W / 2, cy = H / 2;
    const outerR = Math.min(W, H) * 0.42;
    const innerR = Math.min(W, H) * 0.13;
    const N = 100;

    const studentDots = Array.from({ length: N }, (_, i) => {
      const angle = (i / N) * Math.PI * 2;
      const jitter = outerR * (0.80 + Math.random() * 0.20);
      return {
        x: cx + Math.cos(angle) * jitter,
        y: cy + Math.sin(angle) * jitter,
        destTopic: i % ECHO_TOPICS.length,
        phase: Math.random() * Math.PI * 2,
        // "disengaged" dots don't connect to any topic
        disengaged: Math.random() < 0.2,
      };
    });

    const topics = ECHO_TOPICS.map((t, i) => {
      const angle = (i / ECHO_TOPICS.length) * Math.PI * 2 - Math.PI / 2;
      return { ...t, x: cx + Math.cos(angle) * innerR, y: cy + Math.sin(angle) * innerR };
    });

    let tick = 0;
    const draw = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, W, H);

      studentDots.forEach((d) => {
        if (!d.disengaged) {
          const tp = topics[d.destTopic];
          const pulse = 0.28 + 0.22 * Math.sin(tick * 1.3 + d.phase);
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(tp.x, tp.y);
          ctx.strokeStyle = '#7A2E2E';
          ctx.globalAlpha = pulse * 0.22;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = d.disengaged ? '#111110' : '#111110';
        ctx.globalAlpha = d.disengaged ? 0.15 : 0.55;
        ctx.fill();
      });

      topics.forEach((tp) => {
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, 22, 0, Math.PI * 2);
        ctx.fillStyle = '#7A2E2E';
        ctx.globalAlpha = 0.88;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#FAFAF7';
        ctx.font = '600 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tp.label, tp.x, tp.y);
      });

      // Label for disengaged dots
      const disengagedCount = studentDots.filter(d => d.disengaged).length;
      ctx.fillStyle = '#8A8A85';
      ctx.globalAlpha = 0.7;
      ctx.font = '400 10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(`${disengagedCount} dots disconnected — don't fit the script`, cx, H - 24);

      animRef.current = requestAnimationFrame(draw);
    };
    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [inView]);

  return (
    <section
      ref={ref}
      data-screen-label="08 Causes — Echo Chamber"
      style={{
        minHeight: '100svh',
        backgroundColor: '#FAFAF7',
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
        <span>Root Causes · 03 / 04</span>
      </div>

      <h2 style={{ ...tollStyles.tollHeadline, marginBottom: 'clamp(16px, 3vh, 32px)' }}>The echo chamber.</h2>

      <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 'clamp(13px, 1.4vw, 15px)', color: '#6B6B68', textAlign: 'center', maxWidth: '52ch', alignSelf: 'center', lineHeight: 1.65, marginBottom: 'clamp(16px, 3vh, 32px)', marginTop: 0 }}>
        At a premier institute, competition becomes identity.
        The entire social fabric revolves around the same four metrics —
        and anyone who doesn't play is quietly left out.
      </p>

      <canvas
        ref={canvasRef}
        style={{ width: '100%', maxWidth: 620, alignSelf: 'center', height: 'clamp(280px, 46vh, 500px)', display: 'block' }}
      />

      <div style={{ marginTop: 28, textAlign: 'center', maxWidth: 500, alignSelf: 'center' }}>
        <p style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(18px, 2.4vw, 22px)', lineHeight: 1.45, color: '#111110', margin: '0 0 10px' }}>
          Every conversation converges on the same four points.{' '}
          <span style={{ color: '#7A2E2E', fontStyle: 'normal' }}>
            If you don't care about them, you don't belong.
          </span>
        </p>
        <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13, color: '#6B6B68', lineHeight: 1.6, margin: 0 }}>
          Combine a cut-throat echo chamber with the growing loneliness epidemic —
          and you get students who feel like the entire world is against them.
        </p>
      </div>
    </section>
  );
}

window.CausesEchoChamber = CausesEchoChamber;
