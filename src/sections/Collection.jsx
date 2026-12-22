import React, { useCallback, useEffect, useRef, useState } from 'react';
import Img from '../components/Img.jsx';
import { IMG } from '../data/imgMeta.js';
import { LOOKS } from '../data/content.js';
import { gsap, ScrollTrigger } from '../motion.js';
import { useRichMotion } from '../hooks/useMedia.js';

export default function Collection() {
  const root = useRef(null);
  const stage = useRef(null);
  const idxRef = useRef(0);
  const busy = useRef(false);
  const rich = useRichMotion();
  const [idx, setIdx] = useState(0);
  const n = LOOKS.length;

  const show = useCallback(
    (to, instant) => {
      if (to === idxRef.current && !instant) return;
      const from = idxRef.current;
      const dir = to > from ? 1 : -1;
      idxRef.current = to;
      setIdx(to);
      const slides = stage.current.querySelectorAll('.rw-slide');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const bg = LOOKS[to].bg;
      if (instant || reduce) {
        slides.forEach((s, i) => gsap.set(s, { autoAlpha: i === to ? 1 : 0, xPercent: 0, clearProps: 'clipPath' }));
        gsap.set(root.current, { backgroundColor: bg });
        return;
      }
      gsap.to(root.current, { backgroundColor: bg, duration: 1.1, ease: 'power2.inOut', overwrite: true });
      const out = slides[from];
      const inn = slides[to];
      gsap.killTweensOf([out, inn, out.querySelector('img'), inn.querySelector('img')]);
      gsap.set(inn, { autoAlpha: 1, zIndex: 2 });
      gsap.set(out, { zIndex: 1 });
      gsap.fromTo(inn.querySelector('.rw-photo'), { clipPath: dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)', xPercent: dir * 14 }, { clipPath: 'inset(0% 0% 0% 0%)', xPercent: 0, duration: 1.5, ease: 'expo.out' });
      gsap.fromTo(inn.querySelector('img'), { scale: 1.3, xPercent: dir * -8 }, { scale: 1, xPercent: 0, duration: 1.8, ease: 'expo.out' });
      gsap.fromTo(inn.querySelectorAll('.rw-meta > *'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', stagger: 0.07, delay: 0.25 });
      gsap.to(out.querySelector('.rw-photo'), { xPercent: dir * -18, opacity: 0, duration: 1.0, ease: 'power3.inOut' });
      gsap.to(out, { autoAlpha: 0, duration: 0.2, delay: 1.0, onComplete: () => gsap.set(out.querySelector('.rw-photo'), { clearProps: 'all' }) });
    },
    []
  );

  useEffect(() => {
    show(0, true);
  }, [show]);

  // Pinned scroll-through (desktop): scroll position chooses the look.
  useEffect(() => {
    if (!rich) return undefined;
    const st = ScrollTrigger.create({
      trigger: root.current,
      pin: true,
      start: 'top top',
      end: () => `+=${n * 75}%`,
      anticipatePin: 1,
      onUpdate: (self) => {
        const to = Math.min(n - 1, Math.floor(self.progress * n * 0.999));
        if (to !== idxRef.current) show(to);
      },
    });
    return () => st.kill();
  }, [rich, n, show]);

  // Scroll to a given look (keeps buttons and scroll in sync while pinned).
  const go = (to) => {
    to = (to + n) % n;
    if (rich && root.current) {
      const st = ScrollTrigger.getAll().find((t) => t.trigger === root.current && t.pin);
      if (st) {
        const y = st.start + (to / n + 0.5 / n) * (st.end - st.start);
        gsap.to(window, { scrollTo: { y, autoKill: false }, duration: 1.2, ease: 'power3.inOut' });
        return;
      }
    }
    show(to);
  };

  // Keyboard arrows while the runway is the active chapter.
  useEffect(() => {
    const onKey = (e) => {
      if (!root.current) return;
      const r = root.current.getBoundingClientRect();
      const visible = r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5;
      if (!visible || e.target.closest('input,textarea,[role=dialog]')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(idxRef.current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(idxRef.current - 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rich]);

  // Swipe (touch and pen).
  const sx = useRef(null);
  const onDown = (e) => { sx.current = e.clientX; };
  const onUp = (e) => {
    if (sx.current === null) return;
    const dx = e.clientX - sx.current;
    sx.current = null;
    if (Math.abs(dx) > 48) go(idxRef.current + (dx < 0 ? 1 : -1));
  };

  const look = LOOKS[idx];
  return (
    <section
      id="collection"
      data-chapter
      className="runway"
      ref={root}
      aria-roledescription="carousel"
      aria-label="The finished collection"
      style={{ '--ink': look.ink, backgroundColor: LOOKS[0].bg }}
      onPointerDown={onDown}
      onPointerUp={onUp}
      onPointerCancel={() => (sx.current = null)}
    >
      <span className="rw-ghost" aria-hidden="true">Pink Rose</span>
      <header className="rw-head">
        <p className="eyebrow">09 &mdash; The Finished Collection</p>
        <h2 className="rw-title">The Final Expression</h2>
      </header>

      <div className="rw-stage" ref={stage} aria-live="polite">
        {LOOKS.map((l, i) => (
          <div className="rw-slide" key={l.id} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}: ${l.label}`} aria-hidden={i !== idx}>
            <div className="rw-photo" data-cursor="Drag or press arrows" style={{ aspectRatio: `${IMG[l.img][0]} / ${IMG[l.img][1]}` }}>
              <Img name={l.img} alt={l.alt} eager={i === 0} />
              <span className="rw-shadow" aria-hidden="true" />
            </div>
            <div className="rw-meta">
              <span className="rw-n">{String(i + 1).padStart(2, '0')}<small> / {String(n).padStart(2, '0')}</small></span>
              <h3>{l.label}</h3>
              <dl>
                <div><dt>Collection</dt><dd>Pink Rose</dd></div>
                <div><dt>Target wearer</dt><dd>Teenagers</dd></div>
                <div><dt>Occasion</dt><dd>Party wear</dd></div>
              </dl>
            </div>
          </div>
        ))}
      </div>

      <div className="rw-ctrl">
        <button type="button" onClick={() => go(idx - 1)} aria-label="Previous look">&larr;</button>
        <ol aria-label="Choose a look">
          {LOOKS.map((l, i) => (
            <li key={l.id}>
              <button type="button" className={i === idx ? 'on' : ''} onClick={() => go(i)} aria-label={l.label} aria-current={i === idx}>
                <i />
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => go(idx + 1)} aria-label="Next look">&rarr;</button>
      </div>
    </section>
  );
}
