// TollRate.jsx — Frame 2 of "The Toll"
// IIT-system bar comparison. RTI data from Dheeraj Singh, 2005–2024.
// KGP is highlighted in oxblood. The point: it's not alone. That's the problem.

const IIT_DATA = [
  { label: 'IIT Madras',     count: 26, highlight: false },
  { label: 'IIT Kanpur',     count: 18, highlight: false },
  { label: 'IIT Kharagpur',  count: 13, highlight: true  },
];
const IIT_MAX = 26;

function TollRate() {
  const { ref, progress } = useReveal({ start: 0.85, end: 0.3 });
  const [isMobile, setIsMobile] = React.useState(
    typeof window !== 'undefined' && window.innerWidth < 640
  );
  React.useEffect(() => {
    const r = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);

  return (
    <section
      ref={ref}
      data-screen-label="04 Toll — Rate"
      style={{
        minHeight: '100svh',
        backgroundColor: '#F4F4EF',
        color: '#111110',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '96px 24px',
        position: 'relative',
        borderTop: '1px solid rgba(17,17,16,0.06)',
        borderBottom: '1px solid rgba(17,17,16,0.06)',
      }}
    >
      <div style={tollStyles.frameLabel}>
        <span style={tollStyles.frameDot} />
        <span>The Toll · 02 / 03</span>
      </div>

      <h2 style={{ ...tollStyles.tollHeadline, marginBottom: isMobile ? 48 : 72 }}>
        Kharagpur is not alone.<br />That's the point.
      </h2>

      {/* Bar chart */}
      <div
        style={{
          width: '100%',
          maxWidth: 680,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: isMobile ? 28 : 36,
        }}
      >
        {IIT_DATA.map((iit, idx) => {
          const barStart = idx * 0.22;
          const barEnd = barStart + 0.55;
          const localProgress = Math.max(
            0,
            Math.min(1, (progress - barStart) / (barEnd - barStart))
          );
          const barWidth = (iit.count / IIT_MAX) * 100 * localProgress;

          return (
            <div key={iit.label}>
              {/* Label row */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: 10,
                  fontFamily: 'Inter, system-ui, sans-serif',
                }}
              >
                <span
                  style={{
                    fontSize: iit.highlight ? 'clamp(15px, 1.8vw, 17px)' : 13,
                    fontWeight: iit.highlight ? 600 : 400,
                    color: iit.highlight ? '#111110' : '#3A3A38',
                  }}
                >
                  {iit.label}
                </span>
                <span
                  style={{
                    fontFamily: '"Instrument Serif", Georgia, serif',
                    fontSize: iit.highlight
                      ? 'clamp(36px, 5.5vw, 52px)'
                      : 'clamp(22px, 2.8vw, 30px)',
                    lineHeight: 1,
                    color: iit.highlight ? '#7A2E2E' : '#6B6B68',
                    opacity: localProgress > 0 ? 1 : 0.12,
                    transition: 'opacity 300ms ease',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {iit.count}
                </span>
              </div>

              {/* Bar track */}
              <div
                style={{
                  width: '100%',
                  height: iit.highlight ? (isMobile ? 12 : 16) : (isMobile ? 7 : 9),
                  backgroundColor: 'rgba(17,17,16,0.07)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${barWidth}%`,
                    backgroundColor: iit.highlight ? '#7A2E2E' : '#111110',
                    opacity: iit.highlight ? 0.95 : 0.5,
                    transition: 'width 600ms cubic-bezier(.2,.7,.2,1)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Sub-caption */}
      <div
        style={{
          marginTop: isMobile ? 52 : 80,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          maxWidth: 640,
          alignSelf: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 'clamp(13px, 1.5vw, 15px)',
            color: '#3A3A38',
            lineHeight: 1.65,
            textAlign: 'center',
            opacity: progress > 0.5 ? 1 : 0,
            transform: progress > 0.5 ? 'translateY(0)' : 'translateY(6px)',
            transition: 'opacity 500ms ease, transform 500ms ease',
          }}
        >
          115 student suicides across the IIT system in 20 years.{' '}
          <span style={{ color: '#111110' }}>
            13 of 23 IITs responded to the RTI.
          </span>{' '}
          The Ministry of Education initially refused to release data.
        </div>
        <div style={tollStyles.tollFootnote}>
          RTI data: Dheeraj Singh · 2005–2024 · Only responding IITs shown
        </div>
      </div>
    </section>
  );
}

window.TollRate = TollRate;
