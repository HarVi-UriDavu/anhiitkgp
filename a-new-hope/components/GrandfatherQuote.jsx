// GrandfatherQuote.jsx — pull-quote section between Hero and The Toll.
// Sardarsinh's words frame the institutional failure before the data begins.

function GrandfatherQuote() {
  const { ref, inView } = useReveal({ start: 0.85, end: 0.4 });

  return (
    <section
      ref={ref}
      style={{
        backgroundColor: '#111110',
        color: '#FAFAF7',
        padding: 'clamp(64px, 10vh, 120px) clamp(24px, 6vw, 96px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60svh',
        position: 'relative',
      }}
    >
      {/* Decorative quotation mark */}
      <div
        aria-hidden
        style={{
          fontFamily: '"Instrument Serif", Georgia, serif',
          fontSize: 'clamp(80px, 14vw, 160px)',
          lineHeight: 0.8,
          color: '#7A2E2E',
          opacity: 0.35,
          userSelect: 'none',
          marginBottom: 8,
          alignSelf: 'flex-start',
          maxWidth: 720,
          width: '100%',
        }}
      >
        "
      </div>

      <blockquote
        style={{
          maxWidth: 720,
          width: '100%',
          margin: 0,
          padding: 0,
          border: 0,
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(12px)',
          transition: 'opacity 700ms ease, transform 700ms ease',
        }}
      >
        <p
          style={{
            fontFamily: '"Instrument Serif", Georgia, serif',
            fontWeight: 400,
            fontStyle: 'italic',
            fontSize: 'clamp(20px, 2.8vw, 28px)',
            lineHeight: 1.55,
            letterSpacing: '0.005em',
            color: '#FAFAF7',
            margin: 0,
          }}
        >
          He did not have any pressure. It was situational pressure from this
          college. Like, people not talking to you properly, or saying 'If you
          don't do this, I will do that'. If you say such things to a boy with 99
          percentile, he might stay silent while being targeted.{' '}
          <span style={{ fontStyle: 'normal', color: '#C97C7C' }}>
            I don't believe he can die by suicide. If such pressure is put on
            them that there is no other way, only then does it happen.
          </span>
        </p>

        <footer
          style={{
            marginTop: 28,
            fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
            fontSize: 12,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#6B6B68',
          }}
        >
          — Sardarsinh, grandfather of the student who died in April 2026
        </footer>
      </blockquote>
    </section>
  );
}

window.GrandfatherQuote = GrandfatherQuote;
