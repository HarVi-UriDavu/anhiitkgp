// CausesBlackBox.jsx — Root Causes 01/04
// 40% of grade + entire placement/internship process feed into an opaque black box.
// Two outputs: grade and placement — both emerge as dots you can't predict or appeal.
// Hover → "Does not open". Click/tap → shakes and reads "Still closed".

function CausesBlackBox() {
  const { ref, inView } = useReveal({ start: 0.85, end: 0.4 });
  const [clicked, setClicked] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);

  const inputLabels = [
    { text: 'effort', weight: 400 },
    { text: 'all-nighters', weight: 400 },
    { text: 'hours', weight: 400 },
    { text: 'internships', weight: 500 },
    { text: 'PORs', weight: 500 },
    { text: 'assignments', weight: 400 },
    { text: 'effort', weight: 400 },
    { text: 'projects', weight: 400 },
  ];

  return (
    <section
      ref={ref}
      data-screen-label="06 Causes — Black Box"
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
        <span>Root Causes · 01 / 04</span>
      </div>

      <h2 style={{ ...tollStyles.tollHeadline, marginBottom: 'clamp(24px, 4vh, 56px)' }}>The black box.</h2>

      {/* Sub-headline */}
      <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 'clamp(13px, 1.5vw, 15px)', color: '#6B6B68', textAlign: 'center', maxWidth: '52ch', alignSelf: 'center', lineHeight: 1.65, marginBottom: 'clamp(28px, 5vh, 56px)', marginTop: 0 }}>
        40% of your grade is determined by professors — no rubric, no appeal.
        Your placement depends on a shortlisting process you cannot see.
        You work, and work, and work. Then you wait.
      </p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'clamp(12px, 3vw, 48px)', flexWrap: 'wrap', maxWidth: 960, alignSelf: 'center', width: '100%' }}>

        {/* Input stream — left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11, alignItems: 'flex-end', flex: '0 0 auto', minWidth: 140 }}>
          {inputLabels.map((item, i) => (
            <div
              key={i}
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 11,
                fontWeight: item.weight,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#7A2E2E',
                opacity: inView ? (0.35 + (i % 4) * 0.15) : 0,
                transition: `opacity 500ms ease ${i * 70}ms`,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              {item.text}
              <svg width="28" height="1" viewBox="0 0 28 1">
                <line x1="0" y1="0.5" x2="28" y2="0.5" stroke="#7A2E2E" strokeWidth="1" strokeDasharray="3 2" opacity="0.4"/>
              </svg>
            </div>
          ))}
        </div>

        {/* The black box — center */}
        <div
          onClick={() => setClicked(true)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            width: 'clamp(120px, 16vw, 200px)',
            height: 'clamp(120px, 16vw, 200px)',
            backgroundColor: '#111110',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
            gap: 6,
            animation: clicked ? 'boxShake 380ms ease' : 'none',
            transition: 'transform 200ms ease',
            transform: hovered && !clicked ? 'scale(1.03)' : 'scale(1)',
          }}
        >
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 9,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: clicked ? '#C97C7C' : hovered ? '#6B6B68' : 'transparent',
              transition: 'color 200ms ease',
            }}
          >
            {clicked ? 'Still closed' : 'Does not open'}
          </span>
          <span style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            border: `1.5px solid ${hovered ? '#6B6B68' : 'transparent'}`,
            transition: 'border-color 200ms ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {hovered && !clicked && (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5h6M6 3l2 2-2 2" stroke="#6B6B68" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </span>
        </div>

        {/* Dual outputs — right */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start', flex: '0 0 auto', minWidth: 140 }}>
          {/* Output 1: Grade */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, opacity: inView ? 1 : 0, transition: 'opacity 700ms ease 400ms' }}>
            <svg width="28" height="1" viewBox="0 0 28 1">
              <line x1="0" y1="0.5" x2="28" y2="0.5" stroke="#7A2E2E" strokeWidth="1" strokeDasharray="3 2" opacity="0.4"/>
            </svg>
            <span style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#7A2E2E', display: 'inline-block', animation: inView ? 'dotPulse 2.2s ease-in-out infinite' : 'none', animationDelay: '0ms' }} />
            <div>
              <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#111110' }}>Grade</div>
              <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 9, color: '#8A8A85', marginTop: 2, letterSpacing: '0.1em' }}>No rubric · No appeal</div>
            </div>
          </div>

          {/* Output 2: Placement */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, opacity: inView ? 1 : 0, transition: 'opacity 700ms ease 600ms' }}>
            <svg width="28" height="1" viewBox="0 0 28 1">
              <line x1="0" y1="0.5" x2="28" y2="0.5" stroke="#7A2E2E" strokeWidth="1" strokeDasharray="3 2" opacity="0.4"/>
            </svg>
            <span style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#7A2E2E', display: 'inline-block', animation: inView ? 'dotPulse 2.2s ease-in-out infinite' : 'none', animationDelay: '600ms' }} />
            <div>
              <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#111110' }}>Placement</div>
              <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 9, color: '#8A8A85', marginTop: 2, letterSpacing: '0.1em' }}>No shortlist criteria · No feedback</div>
            </div>
          </div>
        </div>
      </div>

      {/* Caption */}
      <div style={{ marginTop: 'clamp(32px, 5vh, 64px)', textAlign: 'center', maxWidth: 520, alignSelf: 'center' }}>
        <p style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 'clamp(20px, 2.6vw, 26px)', lineHeight: 1.45, color: '#111110', margin: '0 0 20px' }}>
          Your entire future runs through a system{' '}
          <span style={{ color: '#7A2E2E', fontStyle: 'normal' }}>you are not allowed to see.</span>
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          {['Subjective grading', 'Placement shortlisting', 'Internship selection'].map((chip) => (
            <span key={chip} style={{ padding: '6px 14px', border: '1px solid rgba(17,17,16,0.18)', fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: '#3A3A38', letterSpacing: '0.05em' }}>
              {chip}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes dotPulse {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50% { transform: scale(1.35); opacity: 1; }
        }
        @keyframes boxShake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-7px); }
          40% { transform: translateX(7px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
      `}</style>
    </section>
  );
}

window.CausesBlackBox = CausesBlackBox;
