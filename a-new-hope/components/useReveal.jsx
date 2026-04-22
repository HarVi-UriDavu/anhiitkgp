// useReveal.jsx — shared hook: returns 0..1 progress as element scrolls into view,
// plus a simple "inView" flag. Used by all Toll frames for scroll-driven reveals.
const useRevealState = React.useState;
const useRevealEffect = React.useEffect;
const useRevealRef = React.useRef;

function useReveal({ start = 0.85, end = 0.2 } = {}) {
  const ref = useRevealRef(null);
  const [progress, setProgress] = useRevealState(0);
  const [inView, setInView] = useRevealState(false);

  useRevealEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    const compute = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Map rect.top from (start*vh) down to (end*vh) into 0..1
      const s = start * vh;
      const e = end * vh;
      const raw = (s - rect.top) / (s - e);
      const p = Math.max(0, Math.min(1, raw));
      setProgress(p);
      setInView(rect.bottom > 0 && rect.top < vh);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        compute();
      });
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [start, end]);

  return { ref, progress, inView };
}

window.useReveal = useReveal;
