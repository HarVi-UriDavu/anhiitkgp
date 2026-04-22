// TollResponse.jsx — Frame 3 of "The Toll"
// Admin response grid: rows = incidents (date-only), cols = 4 response types.
// Filled oxblood = yes. Empty hairline = no. Most cells empty.

const RESPONSE_COLUMNS = [
  { key: 'statement', label: 'Public statement within 30 days' },
  { key: 'fir',       label: 'FIR filed' },
  { key: 'policy',    label: 'Policy change announced' },
  { key: 'inquiry',   label: 'Independent inquiry' },
];

// Rows are anonymized by date only. Booleans: statement / fir / policy / inquiry.
const RESPONSE_ROWS = [
  { date: 'Jan 2017',  responses: [false, false, false, false] },
  { date: 'Feb 2017',  responses: [false, false, false, false] },
  { date: 'Mar 2017',  responses: [false, false, false, false] },
  { date: 'Apr 2017',  responses: [false, false, false, false] },
  { date: 'Oct 2017',  responses: [false, false, false, false] },
  { date: 'Oct 2018',  responses: [false, false, false, false] },
  {
    date: 'Oct 2022',
    responses: [false, true, false, false],
    note: 'Originally closed as suicide. 2024 forensic re-examination revealed the student was shot and stabbed.',
  },
  { date: 'Oct 2023',  responses: [false, false, false, false] },
  { date: 'Jun 2024',  responses: [false, false, false, false] },
  { date: 'Jan 2025',  responses: [false, false, false, false] },
  { date: 'Apr 2025',  responses: [false, false, false, false] },
  {
    date: 'May 2025',
    responses: [false, false, true, true],
    note: 'First institutional committee formed.',
  },
  {
    date: 'Jul 2025',
    responses: [false, false, true, false],
    note: 'SETU mental health framework launched.',
  },
  {
    date: 'Apr 2026',
    responses: [false, false, false, false],
    note: 'Student Reddit post: "The admin is sending emails about exam entry instructions. They have not yet acknowledged the suicide."',
  },
];

function TollResponse() {
  const { ref, progress } = useReveal({ start: 0.9, end: 0.15 });
  const [isMobile, setIsMobile] = React.useState(
    typeof window !== 'undefined' && window.innerWidth < 680
  );
  React.useEffect(() => {
    const r = () => setIsMobile(window.innerWidth < 680);
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);

  const revealedRows = Math.min(
    RESPONSE_ROWS.length,
    Math.floor(progress * (RESPONSE_ROWS.length + 2))
  );

  const cellSize = isMobile ? 20 : 26;
  const cellGap = isMobile ? 6 : 10;

  return (
    <section
      ref={ref}
      data-screen-label="05 Toll — Response"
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
      <div style={tollStyles.frameLabel}>
        <span style={tollStyles.frameDot} />
        <span>The Toll · 03 / 03</span>
      </div>

      <h2 style={{ ...tollStyles.tollHeadline, marginBottom: isMobile ? 36 : 56 }}>
        The administration's response.
      </h2>

      {/* Legend */}
      <div style={{ maxWidth: 760, alignSelf: 'center', width: '100%', marginBottom: 20, display: 'flex', gap: 20, fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6B6B68', flexWrap: 'wrap' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <span style={{ width: 12, height: 12, borderRadius: 2, backgroundColor: '#7A2E2E', display: 'inline-block' }} />
          Action taken
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <span style={{ width: 12, height: 12, borderRadius: 2, border: '1px solid rgba(17,17,16,0.2)', display: 'inline-block' }} />
          None
        </span>
      </div>

      {/* Grid wrapper */}
      <div style={{ maxWidth: 760, alignSelf: 'center', width: '100%', overflowX: isMobile ? 'auto' : 'visible' }}>
        {/* Column header row */}
        <div style={{ display: 'grid', gridTemplateColumns: `120px repeat(${RESPONSE_COLUMNS.length}, ${cellSize}px)`, gap: cellGap, marginBottom: 8, alignItems: 'end' }}>
          <div />
          {RESPONSE_COLUMNS.map((col) => (
            <div key={col.key} style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A8A85', writingMode: 'vertical-rl', transform: 'rotate(180deg)', height: isMobile ? 70 : 90, display: 'flex', alignItems: 'center', lineHeight: 1.2 }}>
              {col.label}
            </div>
          ))}
        </div>

        {/* Data rows */}
        {RESPONSE_ROWS.map((row, ri) => {
          const revealed = ri < revealedRows;
          const filledCount = row.responses.filter(Boolean).length;
          return (
            <React.Fragment key={row.date}>
              <div style={{ display: 'grid', gridTemplateColumns: `120px repeat(${RESPONSE_COLUMNS.length}, ${cellSize}px)`, gap: cellGap, marginBottom: row.note ? 4 : 5, alignItems: 'center', opacity: revealed ? 1 : 0, transform: revealed ? 'translateY(0)' : 'translateY(4px)', transition: 'opacity 300ms ease, transform 300ms ease', transitionDelay: `${ri * 30}ms` }}>
                <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: isMobile ? 10 : 11, color: filledCount > 0 ? '#3A3A38' : '#8A8A85', letterSpacing: '0.04em', paddingRight: 8, whiteSpace: 'nowrap' }}>
                  {row.date}
                </div>
                {row.responses.map((filled, ci) => (
                  <div key={ci} style={{ width: cellSize, height: cellSize, borderRadius: 3, backgroundColor: filled ? '#7A2E2E' : 'transparent', border: filled ? 'none' : `1px solid rgba(17,17,16,0.15)` }} />
                ))}
              </div>
              {row.note && revealed && (
                <div style={{ marginBottom: 12, fontFamily: 'Inter, system-ui, sans-serif', fontSize: 10, color: '#6B6B68', fontStyle: 'italic', lineHeight: 1.55, maxWidth: 480, borderLeft: '2px solid rgba(122,46,46,0.25)', paddingLeft: 12, marginLeft: isMobile ? 0 : 120 }}>
                  {row.note}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Supreme Court pull-quote */}
      <div style={{ maxWidth: 760, alignSelf: 'center', width: '100%', marginTop: isMobile ? 44 : 64, paddingTop: 32, borderTop: '1px solid rgba(17,17,16,0.1)', opacity: progress > 0.7 ? 1 : 0, transform: progress > 0.7 ? 'translateY(0)' : 'translateY(8px)', transition: 'opacity 600ms ease, transform 600ms ease' }}>
        <p style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontWeight: 400, fontStyle: 'italic', fontSize: 'clamp(18px, 2.4vw, 23px)', lineHeight: 1.55, color: '#111110', margin: 0, maxWidth: '52ch' }}>
          In May 2025, the Supreme Court of India asked IIT Kharagpur whether FIRs were being registered in these "unnatural deaths."
          <span style={{ color: '#7A2E2E', fontStyle: 'normal' }}> In January 2026, the Court set up a National Task Force.</span>
        </p>
      </div>
    </section>
  );
}

window.TollResponse = TollResponse;
