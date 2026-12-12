import { useRef } from 'react';
import { useGSAP, prefersReducedMotion } from '../../lib/gsap';

// Builds a looping GSAP timeline that only plays while the visual is on screen.
// `build(root)` returns the timeline. `still(root)` sets a calm final frame for
// people who prefer reduced motion.
export function useLoop(build, still) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        still?.(root.current);
        return undefined;
      }
      const tl = build(root.current);
      tl.pause();
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) tl.play();
          else tl.pause();
        },
        { threshold: 0.25 },
      );
      io.observe(root.current);
      return () => io.disconnect();
    },
    { scope: root },
  );

  return root;
}
