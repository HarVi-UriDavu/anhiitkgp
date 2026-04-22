// HelplineBanner.jsx — persistent top strip with crisis helpline numbers.
// Always visible; gives the phone numbers their own space so the StrugglingTile
// doesn't have to carry them.

const HELPLINES = [
  { name: 'iCall',                 phone: '9152987821',    hours: 'Mon–Sat 8am–10pm' },
  { name: 'Vandrevala Foundation', phone: '1860-2662-345', hours: '24/7' },
  { name: 'AASRA',                 phone: '9820466627',    hours: '24/7' },
];

function HelplineBanner() {
  const [isMobile, setIsMobile] = React.useState(
    typeof window !== 'undefined' && window.innerWidth < 640
  );
  React.useEffect(() => {
    const r = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);

  return (
    <div
      style={{
        width: '100%',
        backgroundColor: '#111110',
        color: '#FAFAF7',
        fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
        fontSize: 11,
        letterSpacing: '0.05em',
        padding: isMobile ? '8px 16px' : '7px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: isMobile ? 12 : 28,
        flexWrap: 'wrap',
        zIndex: 100,
        position: 'relative',
      }}
    >
      <span style={{ color: '#8A8A85', letterSpacing: '0.16em', textTransform: 'uppercase', fontSize: 10, whiteSpace: 'nowrap' }}>
        If you're struggling →
      </span>
      {HELPLINES.map((h) => (
        <a
          key={h.name}
          href={`tel:${h.phone.replace(/[^0-9]/g, '')}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            color: '#FAFAF7',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ color: '#8A8A85', fontSize: 10 }}>{h.name}</span>
          <span
            style={{
              fontFamily: '"Instrument Serif", Georgia, serif',
              fontSize: 14,
              color: '#C97C7C',
              letterSpacing: '0.02em',
            }}
          >
            {h.phone}
          </span>
          <span style={{ color: '#555554', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {h.hours}
          </span>
        </a>
      ))}
    </div>
  );
}

window.HelplineBanner = HelplineBanner;
