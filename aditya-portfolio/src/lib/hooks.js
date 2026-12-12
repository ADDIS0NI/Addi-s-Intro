import { useEffect, useState } from 'react';

const istFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

// Current time in India, refreshed every 20 seconds.
export function useISTClock() {
  const [time, setTime] = useState(() => istFormat.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(istFormat.format(new Date())), 20000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}
