import { useEffect, useState } from 'react';

export function useMedia(query) {
  const get = () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false);
  const [m, setM] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return m;
}

// Desktop-sized screens that have not asked for reduced motion get the pinned, scroll-driven chapters.
export const MOTION_QUERY = '(min-width: 900px) and (prefers-reduced-motion: no-preference)';
export function useRichMotion() {
  return useMedia(MOTION_QUERY);
}
export function useReducedMotion() {
  return useMedia('(prefers-reduced-motion: reduce)');
}
