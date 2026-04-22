// TollTimeline.jsx — Frame 1 of "The Toll"
// Horizontal timeline 2017 → today. Ticks fade in sequentially as user scrolls.
// Verified from RTI data (Dheeraj Singh) and public records.
// Halls shown only where publicly confirmed. No names, following WHO guidelines.

const TIMELINE_INCIDENTS = [
  { date: '2017-01', hall: 'RK Hall' },
  { date: '2017-02', hall: '—' },
  { date: '2017-03', hall: 'LLR Hall' },
  { date: '2017-04', hall: 'Nehru Hall' },
  { date: '2017-10', hall: 'VS Hall' },
  { date: '2018-10', hall: 'MMM Hall' },
  { date: '2022-10', hall: 'LLR Hall', note: 'Reopened 2024 — forensic evidence of foul play' },
  { date: '2023-10', hall: '—' },
  { date: '2024-06', hall: 'SNIG Hall' },
  { date: '2025-01', hall: '—' },
  { date: '2025-04', hall: 'JCB Hall' },
  { date: '2025-05', hall: '—' },
  { date: '2025-07', hall: '—' },
  { date: '2026-04', hall: 'Nehru Hall', note: 'Four days ago' },
];

const TIMELINE_START = new Date('2017-01-01').getTime();
const TIMELINE_END   = new Date('2026-07-01').getTime();

function formatMonth(iso) {
  const [y, m] = iso.split('-').map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleString('en-US', { month: 'short', year: 'numeric' });
}

function TollTimeline() {
  const { ref, progress } = useReveal({ start: 0.9, end: 0.25 });
  const [isMobile, setIsMobile] = React.useState(
    typeof window !== 'undefined' && window.innerWidth < 640
  );
  React.useEffect(() => {
    const r = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);

  // Which tick indices have revealed yet
  const revealedCount = Math.floor(progress * (TIMELINE_INCIDENTS.length + 2));

  // Year labels on the axis
  const years = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  const xFor = (iso) => {
    const [y, m] = iso.split('-').map(Number);
    const t = new Date(y, m - 1, 1).getTime();
    return ((t - TIMELINE_START) / (TIMELINE_END - TIMELINE_START)) * 100;
  };
  const xForYear = (y) => {
    const t = new Date(y, 0, 1).getTime();
    return ((t - TIMELINE_START) / (TIMELINE_END - TIMELINE_START)) * 100;
  };

  // Currently-featured incident (most recently revealed) — shown in caption for context
  const lastIdx = Math.min(revealedCount - 1, TIMELINE_INCIDENTS.length - 1);
  const featured = lastIdx >= 0 ? TIMELINE_INCIDENTS[lastIdx] : null;

  return (
    <section
      ref={ref}
      data-screen-label="03 Toll — Timeline"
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
      {/* Frame label */}
      <div style={frameLabel}>
        <span style={frameDot} />
        <span>The Toll · 01 / 03</span>
      </div>

      <h2 style={tollHeadline}>This is the timeline.</h2>

      {/* Timeline */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 1100,
          margin: '0 auto',
          height: isMobile ? 200 : 260,
        }}
      >
        {/* Axis */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            height: 1,
            backgroundColor: 'rgba(17,17,16,0.18)',
          }}
        />

        {/* Year labels */}
        {years.map((y) => (
          <div
            key={y}
            style={{
              position: 'absolute',
              left: `${xForYear(y)}%`,
              top: 'calc(50% + 14px)',
              transform: 'translateX(-50%)',
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 10,
              letterSpacing: '0.18em',
              color: '#8A8A85',
            }}
          >
            {y}
          </div>
        ))}

        {/* Ticks */}
        {TIMELINE_INCIDENTS.map((inc, i) => {
          const revealed = i < revealedCount;
          const localProgress = Math.max(
            0,
            Math.min(1, revealedCount - i)
          );
          const tickH = isMobile ? 26 : 36;
          // Staggered vertical offset to reduce collision visually
          const isAbove = i % 2 === 0;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${xFor(inc.date)}%`,
                top: '50%',
                transform: `translate(-50%, ${isAbove ? -tickH : 0}px)`,
                width: 1.5,
                height: tickH,
                backgroundColor: '#7A2E2E',
                opacity: revealed ? 0.9 * localProgress + 0.1 : 0,
                transition: 'opacity 240ms ease-out',
              }}
            />
          );
        })}

        {/* Featured label — the most recently revealed incident */}
        {featured && (() => {
          const tickH = isMobile ? 26 : 36;
          const isAbove = lastIdx % 2 === 0;
          // Label sits on the opposite side of the axis from its tick
          // Tick above axis → label below axis (and vice versa)
          const labelTop = isAbove
            ? `calc(50% + ${tickH + 10}px)`  // tick goes up, label goes below axis
            : `calc(50% - ${tickH + 54}px)`; // tick goes down, label goes above axis
          const xPct = xFor(featured.date);
          const clampedX = Math.min(Math.max(xPct, 6), 88);
          return (
            <div
              key={lastIdx}
              style={{
                position: 'absolute',
                left: `${clampedX}%`,
                top: labelTop,
                transform: 'translateX(-50%)',
                textAlign: 'center',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 11,
                color: '#3A3A38',
                animation: 'tollFeatureIn 260ms ease-out',
                maxWidth: 170,
              }}
            >
              {/* Connector line from label to tick */}
              <div style={{
                width: 1,
                height: 10,
                backgroundColor: '#7A2E2E',
                opacity: 0.4,
                margin: isAbove ? '0 auto 4px' : '4px auto 0',
                order: isAbove ? 0 : 2,
              }} />
              <div style={{ color: '#7A2E2E', fontWeight: 600, fontSize: 12 }}>
                {formatMonth(featured.date)}
              </div>
              {featured.hall !== '—' && (
                <div style={{ color: '#6B6B68', marginTop: 2 }}>
                  {featured.hall}
                </div>
              )}
              {featured.note && (
                <div style={{ color: '#8A8A85', fontSize: 9.5, marginTop: 4, fontStyle: 'italic', maxWidth: 160, lineHeight: 1.4 }}>
                  {featured.note}
                </div>
              )}
            </div>
          );
        })()}
      </div>

      {/* Caption block */}
      <div
        style={{
          marginTop: 48,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        <div style={tollSubCaption}>Every tick is a student.</div>
        <div
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 'clamp(13px, 1.5vw, 15px)',
            color: '#3A3A38',
            textAlign: 'center',
            maxWidth: '52ch',
            lineHeight: 1.65,
            marginTop: 6,
          }}
        >
          Fourteen students in nine years.{' '}
          <span style={{ color: '#111110', fontWeight: 500 }}>
            Four of them in six months during 2025.
          </span>{' '}
          One more, four days ago.
        </div>
        <div style={{ fontSize: 11, color: '#8A8A85', marginTop: 8, maxWidth: '52ch', textAlign: 'center', lineHeight: 1.6 }}>
          No incidents documented 2019–2021. Data from COVID-era campus closures may be incomplete.
        </div>
      </div>

      <style>{`
        @keyframes tollFeatureIn {
          from { opacity: 0; transform: translate(-50%, 4px); }
          to   { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </section>
  );
}

// Shared styles for Toll frames
const frameLabel = {
  position: 'absolute',
  top: 32,
  left: 24,
  fontFamily: 'Inter, system-ui, sans-serif',
  fontSize: 11,
  letterSpacing: '0.22em',
  textTransform: 'uppercase',
  color: '#6B6B68',
  display: 'flex',
  alignItems: 'center',
  gap: 10,
};
const frameDot = {
  width: 7,
  height: 7,
  borderRadius: '50%',
  backgroundColor: '#7A2E2E',
  display: 'inline-block',
};
const tollHeadline = {
  fontFamily: '"Instrument Serif", Georgia, serif',
  fontWeight: 400,
  fontSize: 'clamp(40px, 7vw, 72px)',
  lineHeight: 1.04,
  letterSpacing: '-0.01em',
  textAlign: 'center',
  marginBottom: 'clamp(56px, 9vh, 96px)',
  maxWidth: '22ch',
  alignSelf: 'center',
};
const tollSubCaption = {
  fontFamily: '"Instrument Serif", Georgia, serif',
  fontSize: 'clamp(18px, 2.4vw, 22px)',
  color: '#111110',
  fontStyle: 'italic',
};
const tollFootnote = {
  fontSize: 11,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: '#8A8A85',
};

window.TollTimeline = TollTimeline;
window.tollStyles = { frameLabel, frameDot, tollHeadline, tollSubCaption, tollFootnote,
  frameLabel_section: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 11,
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
    color: '#6B6B68',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  }
};
