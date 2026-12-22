import React, { useEffect, useRef, useState } from 'react';
import Img from '../components/Img.jsx';
import { JOURNEY } from '../data/content.js';
import { gsap, ScrollTrigger } from '../motion.js';
import { useRichMotion } from '../hooks/useMedia.js';

export default function Journey() {
  const root = useRef(null);
  const cur = useRef(0);
  const rich = useRichMotion();
  const [idx, setIdx] = useState(0);
  const n = JOURNEY.length;

  useEffect(() => {
    if (!rich) return undefined;
    const imgs = root.current.querySelectorAll('.jn-img');
    gsap.set(imgs, { autoAlpha: 0 });
    gsap.set(imgs[0], { autoAlpha: 1 });
    const swap = (to) => {
      const from = cur.current;
      cur.current = to;
      setIdx(to);
      gsap.to(imgs[from], { autoAlpha: 0, scale: 1.08, duration: 1.1, ease: 'power2.inOut', overwrite: true });
      gsap.fromTo(imgs[to], { autoAlpha: 0, scale: 0.94, clipPath: 'inset(8% 8% 8% 8%)' }, { autoAlpha: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out', overwrite: true });
      gsap.fromTo(root.current.querySelectorAll('.jn-copy > *'), { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08, ease: 'power3.out', overwrite: true });
    };
    const st = ScrollTrigger.create({
      trigger: root.current,
      pin: true,
      start: 'top top',
      end: () => `+=${n * 70}%`,
      anticipatePin: 1,
      onUpdate: (self) => {
        const to = Math.min(n - 1, Math.floor(self.progress * n * 0.999));
        if (to !== cur.current) swap(to);
        const bar = root.current.querySelector('.jn-bar i');
        if (bar) bar.style.transform = `scaleY(${self.progress})`;
      },
    });
    return () => {
      st.kill();
      gsap.set(imgs, { clearProps: 'all' });
    };
  }, [rich, n]);

  return (
    <section id="journey" data-chapter className={`journey ${rich ? 'is-pin' : 'is-stack'}`} ref={root} aria-labelledby="jn-title">
      <p className="eyebrow jn-eyebrow">11 &mdash; Behind the Creation</p>
      <h2 id="jn-title" className="sr-only">Behind the Creation</h2>

      {rich ? (
        <>
          <div className="jn-visual" aria-hidden="true">
            {JOURNEY.map((s) => (<div className="jn-img" key={s.n}><Img name={s.img} alt="" /></div>))}
          </div>
          <div className="jn-copy" aria-live="polite">
            <span className="jn-n">{JOURNEY[idx].n}<small> / 0{n}</small></span>
            <h3>{JOURNEY[idx].title}</h3>
            <p>{JOURNEY[idx].line}</p>
          </div>
          <ol className="jn-list" aria-label="Stages">
            {JOURNEY.map((s, i) => (<li key={s.n} className={i === idx ? 'on' : i < idx ? 'done' : ''}><b>{s.n}</b> {s.title}</li>))}
          </ol>
          <div className="jn-bar" aria-hidden="true"><i /></div>
        </>
      ) : (
        <ol className="jn-stack">
          {JOURNEY.map((s) => (
            <li key={s.n}>
              <div className="jn-s-img" data-reveal="clip"><Img name={s.img} alt={s.alt} /></div>
              <div className="jn-s-copy" data-reveal="up">
                <span className="jn-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
