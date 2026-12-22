import { useEffect } from 'react';
import { gsap } from '../motion.js';

// Pins a section and moves its track sideways as the visitor scrolls down.
export function useHorizontal(section, track, enabled, onProgress) {
  useEffect(() => {
    if (!enabled || !section.current || !track.current) return undefined;
    const ctx = gsap.context(() => {
      const dist = () => Math.max(0, track.current.scrollWidth - window.innerWidth);
      gsap.to(track.current, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          pin: true,
          scrub: 0.7,
          start: 'top top',
          end: () => `+=${dist()}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => onProgress && onProgress(self.progress),
        },
      });
    }, section);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
}
