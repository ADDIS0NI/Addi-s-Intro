import { useRef } from 'react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';

// A heading whose lines rise out of a mask the first time it scrolls into view.
export default function SplitHeading({ as: Tag = 'h2', className = 'h-section', start = 'top 85%', children, id }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return undefined;
      const split = SplitText.create(ref.current, {
        type: 'lines',
        linesClass: 'sl',
        autoSplit: true,
        onSplit(self) {
          self.lines.forEach((line) => {
            const mask = document.createElement('div');
            mask.className = 'sl-mask';
            line.parentNode.insertBefore(mask, line);
            mask.appendChild(line);
          });
          return gsap.from(self.lines, {
            yPercent: 110,
            rotate: 2.5,
            transformOrigin: '0% 100%',
            duration: 1.2,
            ease: 'expo.out',
            stagger: 0.09,
            scrollTrigger: { trigger: ref.current, start, once: true },
          });
        },
      });
      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
