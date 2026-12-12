import { useEffect, useRef } from 'react';
import './FeedStrips.css';

// Tractor-feed perforations down both page edges. They scroll with the page like
// continuous printer paper.
export default function FeedStrips() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      el.style.setProperty('--feed', `${-(window.scrollY % 32)}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="feed" ref={ref} aria-hidden="true">
      <span className="feed-strip feed-left" />
      <span className="feed-strip feed-right" />
    </div>
  );
}
