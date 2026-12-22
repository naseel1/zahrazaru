import React, { useEffect, useRef } from 'react';
import Img from '../components/Img.jsx';
import SatinCanvas from '../components/SatinCanvas.jsx';
import Words from '../components/Words.jsx';
import { DESIGNER, REFLECTION } from '../data/content.js';
import { gsap, ScrollTrigger } from '../motion.js';

export default function Reflection() {
  const root = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.set('.rf-mono', { opacity: 0, scale: 0.86, rotate: -6 });
      gsap.set('.rf-sig .ch', { yPercent: 115 });
      gsap.set('.rf-end-line', { scaleX: 0, transformOrigin: 'center' });
      gsap.set('.rf-fin > *', { opacity: 0, y: 20 });
      ScrollTrigger.create({
        trigger: '.rf-sig',
        start: 'top 85%',
        once: true,
        onEnter: () => {
          const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
          tl.to('.rf-end-line', { scaleX: 1, duration: 1.8 }, 0)
            .to('.rf-mono', { opacity: 1, scale: 1, rotate: 0, duration: 2.2 }, 0.2)
            .to('.rf-sig .ch', { yPercent: 0, duration: 1.2, stagger: 0.035 }, 0.5)
            .to('.rf-fin > *', { opacity: 1, y: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out' }, 1.2);
        },
      });
      gsap.to('.rf-bg', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } });
    }, root);
    return () => ctx.revert();
  }, []);

  const sig = 'FATHIMATH ZAHRA .M';
  return (
    <section id="reflection" data-chapter className="reflect" ref={root} aria-labelledby="rf-title">
      <SatinCanvas className="satin-dark" colors={['#F7C3D9', '#A8456F', '#3A0E21']} intensity={0.8} />
      <span className="rf-bg" aria-hidden="true">Pink Rose</span>
      <p className="eyebrow" data-reveal="up">12 &mdash; Project Reflection</p>
      <h2 id="rf-title" className="rf-head">
        <Words text="A Journey" />
        <Words text="of Creation." />
      </h2>
      <div className="rf-body">
        <p className="rf-text" data-reveal="up">{REFLECTION}</p>
      </div>

      <div className="rf-close">
        <span className="rf-end-line" aria-hidden="true" />
        <div className="rf-mono"><Img name="monogram" alt="Monogram: the letter Z entwined with green leaves" /></div>
        <p className="rf-sig" aria-label="Fathimath Zahra .M">
          {sig.split('').map((c, i) => (<span className="cmask" aria-hidden="true" key={i}><span className="ch">{c === ' ' ? '\u00a0' : c}</span></span>))}
        </p>
        <div className="rf-fin">
          <p className="rf-title">Fashion Design Portfolio &mdash; 2026</p>
          <ul className="rf-contact">
            <li><a href={`mailto:${DESIGNER.email}`}>{DESIGNER.email}</a></li>
            <li><a href={`tel:${DESIGNER.phone}`}>{DESIGNER.phone}</a></li>
            <li><a href={`https://www.instagram.com/${DESIGNER.instagram}/`} target="_blank" rel="noreferrer noopener">Instagram &middot; {DESIGNER.instagram}</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
