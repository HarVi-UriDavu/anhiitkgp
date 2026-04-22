// WhatComesNext.jsx — Section 4: a movement dashboard, not a contact form.
// Tiles: Survey, Organizing, Resources. Plus a flowchart showing "what we're doing right now".

const SURVEY_URL = 'https://lnkd.in/gcGJg28Q';
const SURVEY_COUNT = 164;          // [PLACEHOLDER] responses received
const SURVEY_GOAL = 1000;
const ORGANIZING_MEMBERS = 82;     // [PLACEHOLDER]

function useCountUp(target, { duration = 1800, trigger = true } = {}) {
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    if (!trigger) return;
    let raf;
    const start = performance.now();
    const loop = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, trigger]);
  return val;
}

function WhatComesNext() {
  const { ref, inView } = useReveal({ start: 0.9, end: 0.4 });
  const [isMobile, setIsMobile] = React.useState(
    typeof window !== 'undefined' && window.innerWidth < 860
  );
  React.useEffect(() => {
    const r = () => setIsMobile(window.innerWidth < 860);
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);

  const surveyCount = useCountUp(SURVEY_COUNT, { trigger: inView });
  const memberCount = useCountUp(ORGANIZING_MEMBERS, { trigger: inView });

  return (
    <section
      ref={ref}
      data-screen-label="10 What Comes Next"
      style={{
        minHeight: '100svh',
        backgroundColor: '#FAFAF7',
        color: '#111110',
        padding: '96px 24px 120px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ ...tollStyles.frameLabel_section }}>
          <span style={tollStyles.frameDot} />
          <span>03 — What comes next</span>
          <span style={{ flex: 1 }} />
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><LivePulse /><span>Live</span></span>
        </div>
        <h2 style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontWeight: 400, fontSize: 'clamp(32px, 5vw, 54px)', lineHeight: 1.08, letterSpacing: '-0.01em', maxWidth: '22ch', margin: 0 }}>
          The administration responds to pressure, not to death.{' '}
          <span style={{ color: '#7A2E2E' }}>We are the pressure.</span>
        </h2>
      </div>

      <div style={{ maxWidth: 1200, margin: '56px auto 0', width: '100%', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? 16 : 18 }}>
        <SurveyTile surveyCount={surveyCount} />
        <OrganizingTile memberCount={memberCount} />
        <StrugglingTile />
      </div>

      <Flowchart isMobile={isMobile} />

      <footer style={{ maxWidth: 1200, margin: '64px auto 0', width: '100%', borderTop: '1px solid rgba(17,17,16,0.1)', paddingTop: 32, display: 'flex', flexDirection: 'column', gap: 10, fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, lineHeight: 1.6, color: '#3A3A38', maxInlineSize: 720 }}>
        <div>Built anonymously by students of IIT Kharagpur.</div>
        <div>This site does not display photos or names of those we've lost, following WHO media guidelines on suicide reporting.</div>
        <div style={{ fontStyle: 'italic', color: '#6B6B68' }}>We remember them differently.</div>
      </footer>
    </section>
  );
}

function LivePulse() {
  return (
    <span style={{ position: 'relative', display: 'inline-block', width: 7, height: 7 }}>
      <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', backgroundColor: '#7A2E2E' }} />
      <span style={{ position: 'absolute', inset: -3, borderRadius: '50%', border: '1px solid #7A2E2E', animation: 'livePulse 1.8s ease-out infinite', opacity: 0 }} />
      <style>{`@keyframes livePulse { 0% { transform: scale(0.6); opacity: 0.6; } 80% { transform: scale(1.9); opacity: 0; } 100% { transform: scale(1.9); opacity: 0; } }`}</style>
    </span>
  );
}

function SurveyTile({ surveyCount }) {
  const pct = Math.min(100, (surveyCount / SURVEY_GOAL) * 100);
  return (
    <div style={tileStyle}>
      <TileHeader label="Tile 01" title="Survey" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 16 }}>
        <div>
          <div style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontSize: 'clamp(72px, 10vw, 120px)', lineHeight: 0.9, letterSpacing: '-0.02em', color: '#111110', fontVariantNumeric: 'tabular-nums' }}>
            {surveyCount.toLocaleString('en-IN')}
          </div>
          <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#3A3A38', marginTop: 10 }}>
            students have responded
          </div>
        </div>
        <div style={{ width: '100%', marginTop: 8 }}>
          <div style={{ position: 'relative', width: '100%', height: 2, backgroundColor: 'rgba(17,17,16,0.08)' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, backgroundColor: '#7A2E2E', transition: 'width 600ms ease' }} />
            <div style={{ position: 'absolute', left: `${pct}%`, top: '50%', transform: 'translate(-50%, -50%)', width: 8, height: 8, borderRadius: '50%', backgroundColor: '#7A2E2E' }} />
          </div>
          <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: '#6B6B68', marginTop: 10, fontVariantNumeric: 'tabular-nums' }}>
            {surveyCount.toLocaleString('en-IN')} / {SURVEY_GOAL.toLocaleString('en-IN')} responses
          </div>
          <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: '#8A8A85', marginTop: 4 }}>
            Your responses become the evidence report for stakeholders.
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
        <a href={SURVEY_URL} target="_blank" rel="noopener noreferrer" style={{ width: '100%', padding: '14px 16px', backgroundColor: '#7A2E2E', color: '#FAFAF7', border: 0, fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', textDecoration: 'none', textAlign: 'center', boxSizing: 'border-box', display: 'block' }}>
          Take the survey →
        </a>
        <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, lineHeight: 1.55, color: '#6B6B68', margin: 0 }}>
          Anonymous. ~5 minutes. Your answers feed the evidence report in Track B.
        </p>
      </div>
    </div>
  );
}

function OrganizingTile({ memberCount }) {
  const visible = Math.min(memberCount, 120);
  return (
    <div style={tileStyle}>
      <TileHeader label="Tile 02" title="A New Hope" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontSize: 'clamp(26px, 3.2vw, 34px)', fontWeight: 400, lineHeight: 1.12, margin: 0, letterSpacing: '-0.005em' }}>
          Join the organizing group.
        </h3>
        <div style={{ marginTop: 22, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 6, alignContent: 'start' }}>
          {Array.from({ length: 120 }).map((_, i) => {
            const on = i < visible;
            return (
              <span key={i} style={{ width: '100%', aspectRatio: '1 / 1', borderRadius: '50%', backgroundColor: on ? '#7A2E2E' : 'rgba(17,17,16,0.07)', transition: 'background-color 240ms ease', transitionDelay: `${(i % 20) * 18}ms`, display: 'block' }} />
            );
          })}
        </div>
        <div style={{ marginTop: 14, fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, color: '#3A3A38', fontVariantNumeric: 'tabular-nums' }}>
          <span style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontSize: 22, marginRight: 8, color: '#111110' }}>{memberCount}</span>
          students organizing
        </div>
      </div>
      <div style={{ marginTop: 24 }}>
        <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, lineHeight: 1.6, color: '#6B6B68', margin: 0 }}>
          Protest coordination. RTI filings. Administration accountability.<br />
          <span style={{ color: '#111110' }}>Not a support group — a working group.</span>
        </p>
        <p style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8A8A85', marginTop: 12 }}>
          Invite shared through trusted channels only.
        </p>
      </div>
    </div>
  );
}

const learnLinkStyle = {
  display: 'flex',
  flexDirection: 'column',
  padding: '14px 16px',
  border: '1px solid rgba(17,17,16,0.14)',
  backgroundColor: 'rgba(250,250,247,0.6)',
  textDecoration: 'none',
  color: '#111110',
  fontFamily: 'Inter, system-ui, sans-serif',
  transition: 'border-color 180ms ease, background-color 180ms ease',
};

function StrugglingTile() {
  return (
    <div style={{ ...tileStyle, position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)', gap: 10, padding: 24, opacity: 0.1, pointerEvents: 'none' }}>
        {Array.from({ length: 140 }).map((_, i) => (
          <span key={i} style={{ width: '100%', aspectRatio: '1 / 1', borderRadius: '50%', backgroundColor: '#7A2E2E' }} />
        ))}
      </div>
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <TileHeader label="Tile 03" title="Right now" />
        <h3 style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontSize: 'clamp(26px, 3.2vw, 34px)', fontWeight: 400, lineHeight: 1.12, margin: 0, letterSpacing: '-0.005em' }}>
          If you are struggling right now.
        </h3>

        <p style={{ marginTop: 16, fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 13.5, lineHeight: 1.55, color: '#3A3A38' }}>
          Crisis helplines are available 24/7 — numbers at the top of the page.
          They are independent of IIT Kharagpur.{' '}
          <span style={{ color: '#111110' }}>Your call is confidential.</span>
        </p>

        {/* Understanding sub-section */}
        <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(17,17,16,0.1)', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8A85', marginBottom: 16 }}>
            Understand what you're going through
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
            <a href="https://pubmed.ncbi.nlm.nih.gov/34538372/" target="_blank" rel="noopener noreferrer"
              style={learnLinkStyle}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#7A2E2E'; e.currentTarget.style.backgroundColor = '#FAFAF7'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(17,17,16,0.14)'; e.currentTarget.style.backgroundColor = 'rgba(250,250,247,0.6)'; }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>The Three-Step Theory</span>
                <span style={{ fontSize: 10.5, color: '#6B6B68', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Paper ↗</span>
              </div>
              <div style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 13, color: '#3A3A38', lineHeight: 1.5, marginTop: 6 }}>
                Klonsky et al., 2021 · <span style={{ fontStyle: 'normal' }}>Pain. Hopelessness. Connection. Capability.</span>
              </div>
              <div style={{ fontSize: 11.5, color: '#6B6B68', marginTop: 6, lineHeight: 1.55 }}>
                An evidence-based framework for why ideation turns into attempt — and where intervention actually works. If you're in it, "connection" is the step that matters most.
              </div>
            </a>
            <a href="https://youtu.be/Y0hl_HRgQtc" target="_blank" rel="noopener noreferrer"
              style={learnLinkStyle}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#7A2E2E'; e.currentTarget.style.backgroundColor = '#FAFAF7'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(17,17,16,0.14)'; e.currentTarget.style.backgroundColor = 'rgba(250,250,247,0.6)'; }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>Facts & Misconceptions</span>
                <span style={{ fontSize: 10.5, color: '#6B6B68', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Video · 8m ↗</span>
              </div>
              <div style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 13, color: '#3A3A38', lineHeight: 1.5, marginTop: 6 }}>
                Dr. Mark Schechter, Mass General Brigham
              </div>
              <div style={{ fontSize: 11.5, color: '#6B6B68', marginTop: 6, lineHeight: 1.55 }}>
                Dispels the myths that keep people silent — that asking about suicide plants the idea, that attempts are "attention-seeking," that most happen without warning. Share with someone you're worried about.
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===================================================================
// Flowchart — "What we're doing right now"
// ===================================================================
function Flowchart({ isMobile }) {
  const trackA = [
    { title: 'Open house Q&A', sub: 'Elaborative questions' },
    { title: 'Conduct open house', sub: '' },
  ];
  const trackMain = [
    { title: 'Proposal', sub: '' },
    { title: 'Charter', sub: 'With legal backing from acts' },
    { title: 'Sign', sub: '' },
  ];
  const trackB = [
    { title: 'Surveys', sub: 'Currently live →' },
    { title: 'EDA', sub: 'Exploratory data analysis' },
    { title: 'Evidence report', sub: 'Proof for stakeholders' },
  ];

  const accentA = '#3F6E5A';
  const accentM = '#7A2E2E';
  const accentB = '#9B4A2E';

  return (
    <div style={{ maxWidth: 1200, margin: '72px auto 0', width: '100%' }}>
      <div style={{ ...tollStyles.frameLabel_section, marginBottom: 20 }}>
        <span style={tollStyles.frameDot} />
        <span>What we're doing right now</span>
      </div>
      <h3 style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontWeight: 400, fontSize: 'clamp(28px, 4vw, 40px)', lineHeight: 1.1, margin: '0 0 32px', maxWidth: '22ch' }}>
        Three tracks. One destination.
      </h3>

      {isMobile ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <TrackColumn label="Parallel track A" items={trackA} accent={accentA} />
          <TrackColumn label="Main track" items={trackMain} accent={accentM} highlight />
          <TrackColumn label="Parallel track B" items={trackB} accent={accentB} />
          <ConsolidateBox />
        </div>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, alignItems: 'start', position: 'relative' }}>
            <TrackColumn label="Parallel track A" items={trackA} accent={accentA} />
            <TrackColumn label="Main track" items={trackMain} accent={accentM} highlight />
            <TrackColumn label="Parallel track B" items={trackB} accent={accentB} />
          </div>
          <div style={{ textAlign: 'center', fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11, color: '#8A8A85', marginTop: 16, fontStyle: 'italic' }}>
            runs simultaneously
          </div>
          <ConsolidateBox />
        </>
      )}
    </div>
  );
}

function TrackColumn({ label, items, accent, highlight }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
      <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8A85', marginBottom: 16, textAlign: 'center' }}>
        {label}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0, alignItems: 'center' }}>
        {items.map((item, i) => (
          <React.Fragment key={i}>
            <div style={{ width: '100%', maxWidth: 240, padding: '14px 16px', border: `1px solid ${accent}`, backgroundColor: highlight ? accent : 'transparent', color: highlight ? '#FAFAF7' : '#111110', textAlign: 'center', fontFamily: 'Inter, system-ui, sans-serif' }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{item.title}</div>
              {item.sub && (
                <div style={{ fontSize: 10.5, color: highlight ? 'rgba(250,250,247,0.75)' : accent, marginTop: 4, letterSpacing: '0.02em' }}>
                  {item.sub}
                </div>
              )}
            </div>
            {i < items.length - 1 && (
              <div style={{ width: 1, height: 22, backgroundColor: accent, opacity: 0.5 }} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function ConsolidateBox() {
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0 0' }}>
        <svg width="40" height="32" viewBox="0 0 40 32" fill="none">
          <path d="M20 0 V30 M12 22 L20 30 L28 22" stroke="#7A2E2E" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{ margin: '0 auto', maxWidth: 400, padding: '16px 20px', backgroundColor: '#111110', color: '#FAFAF7', textAlign: 'center', fontFamily: 'Inter, system-ui, sans-serif' }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>Consolidate and present</div>
        <div style={{ fontSize: 11, color: 'rgba(250,250,247,0.65)', marginTop: 4 }}>All tracks feed in</div>
      </div>
    </>
  );
}

const tileStyle = {
  backgroundColor: '#F4F4EF',
  border: '1px solid rgba(17,17,16,0.08)',
  padding: 24,
  minHeight: 480,
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
};

function TileHeader({ label, title }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Inter, system-ui, sans-serif', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8A8A85', marginBottom: 20 }}>
      <span>{label}</span>
      <span>{title}</span>
    </div>
  );
}

window.WhatComesNext = WhatComesNext;
