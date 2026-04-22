// StickyNav.jsx — hidden on first view. Reveals once the user scrolls past the hero.
const { useState: useNavState, useEffect: useNavEffect } = React;

function StickyNav() {
  const [visible, setVisible] = useNavState(false);

  useNavEffect(() => {
    const onScroll = () => {
      // Reveal once we're past ~60% of the first viewport
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '14px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(250, 250, 247, 0.86)',
        backdropFilter: 'saturate(140%) blur(8px)',
        WebkitBackdropFilter: 'saturate(140%) blur(8px)',
        borderBottom: '1px solid rgba(17, 17, 16, 0.08)',
        fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
        fontSize: 12,
        letterSpacing: '0.02em',
        color: '#111110',
        transform: visible ? 'translateY(0)' : 'translateY(-100%)',
        opacity: visible ? 1 : 0,
        transition: 'transform 420ms cubic-bezier(.2,.7,.2,1), opacity 300ms ease',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span
          aria-hidden
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#7A2E2E',
            display: 'inline-block',
          }}
        />
        <span style={{ fontWeight: 500 }}>Each dot is a student</span>
      </div>
      <div
        style={{
          display: 'flex',
          gap: 22,
          fontSize: 11,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: '#3A3A38',
        }}
      >
        <a href="https://pubmed.ncbi.nlm.nih.gov/34538372/" target="_blank" rel="noopener noreferrer" style={navLinkStyle}>The 3-Step Theory ↗</a>
        <a href="https://youtu.be/Y0hl_HRgQtc" target="_blank" rel="noopener noreferrer" style={navLinkStyle}>Myths about suicide ↗</a>
      </div>
    </nav>
  );
}

const navLinkStyle = {
  color: 'inherit',
  textDecoration: 'none',
};

window.StickyNav = StickyNav;
