import React, { useEffect, useRef, useState } from 'react';
import { gsap } from '../motion.js';

const PRELOAD = ['monogram'];

export default function Loader({ onDone }) {
  const root = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    const base = import.meta.env.BASE_URL;
    const loads = PRELOAD.map(
      (n) =>
        new Promise((res) => {
          const im = new Image();
          im.onload = im.onerror = () => res();
          im.src = `${base}img/${n}.webp`;
          setTimeout(res, 2500);
        })
    );
    const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    const minTime = new Promise((r) => setTimeout(r, reduce ? 200 : 1900));
    const counter = { v: 0 };
    const tween = gsap.to(counter, {
      v: 92,
      duration: reduce ? 0.2 : 1.8,
      ease: 'power2.out',
      onUpdate: () => setCount(Math.round(counter.v)),
    });
    Promise.all([...loads, fonts, minTime]).then(() => {
      if (cancelled) return;
      tween.kill();
      setCount(100);
      const tl = gsap.timeline({ onComplete: () => onDone && onDone() });
      if (reduce) {
        tl.to(root.current, { opacity: 0, duration: 0.3 });
      } else {
        tl.to('.ld-name .ld-ch', { yPercent: -110, duration: 0.7, ease: 'power3.in', stagger: 0.015 }, 0.15)
          .to('.ld-meta', { opacity: 0, duration: 0.4 }, 0.1)
          .to('.ld-panel', { yPercent: -101, duration: 1.15, ease: 'expo.inOut', stagger: 0.09 }, 0.55);
      }
      tl.to('.ld-inner', { opacity: 0, duration: 0.2 }, 0.9).set(root.current, { display: 'none' });
    });
    return () => {
      cancelled = true;
      tween.kill();
    };
  }, [onDone]);

  const name = 'FATHIMATH ZAHRA .M';
  return (
    <div className="loader" ref={root} role="status" aria-live="polite" aria-label="Loading the portfolio">
      <div className="ld-panel" />
      <div className="ld-panel p2" />
      <div className="ld-panel p3" />
      <div className="ld-inner">
        <p className="ld-meta">Fashion Design Portfolio · 2026</p>
        <p className="ld-name" aria-hidden="true">
          {name.split('').map((c, i) => (
            <span className="ld-mask" key={i}>
              <span className="ld-ch">{c === ' ' ? '\u00a0' : c}</span>
            </span>
          ))}
        </p>
        <p className="ld-meta ld-count">{String(count).padStart(3, '0')}</p>
      </div>
    </div>
  );
}
