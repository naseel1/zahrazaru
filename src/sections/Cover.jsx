import React, { useEffect, useRef } from 'react';
import Img from '../components/Img.jsx';
import SatinCanvas from '../components/SatinCanvas.jsx';
import { gsap, scrollToId } from '../motion.js';

export default function Cover({ ready }) {
  const root = useRef(null);

  useEffect(() => {
    if (!ready) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      root.current.classList.add('is-in');
      return undefined;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.set('.cv-arch', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0 0)' })
        .set('.cv-arch img', { scale: 1.35 })
        .set('.cv-line .w', { yPercent: 115 })
        .to('.cv-arch', { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0 0)', duration: 1.9 }, 0.05)
        .to('.cv-arch img', { scale: 1, duration: 2.4 }, 0.05)
        .to('.cv-line .w', { yPercent: 0, duration: 1.4, stagger: 0.12 }, 0.35)
        .fromTo('.cv-fade', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 }, 1.0)
        .fromTo('.cv-name .ch', { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.03 }, 0.9)
        .fromTo('.cv-rule', { scaleX: 0 }, { scaleX: 1, duration: 1.6, transformOrigin: 'left' }, 1.1)
        .add(() => root.current.classList.add('is-in'), 1.5);
      gsap.to('.cv-scroll i', { yPercent: 120, duration: 1.7, ease: 'power2.inOut', repeat: -1, repeatDelay: 0.25 });
      gsap.to('.cv-arch-wrap', {
        yPercent: -9,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
      gsap.to('.cv-title', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  const name = 'FATHIMATH ZAHRA .M';
  return (
    <section id="cover" data-chapter className="cover" ref={root} aria-labelledby="cover-title">
      <SatinCanvas className="satin-cover" />
      <p className="cv-kicker cv-fade">A Study in Form &amp; Femininity</p>
      <p className="cv-year cv-fade" aria-label="2026"><span>2026</span></p>

      <h1 id="cover-title" className="cv-title">
        <span className="cv-line"><span className="wmask"><span className="w">Fashion</span></span></span>
        <span className="cv-line"><span className="wmask"><span className="w">Design</span></span></span>
        <span className="cv-line cv-line-big"><span className="wmask"><span className="w">Portfolio</span></span></span>
      </h1>

      <div className="cv-arch-wrap">
        <div className="cv-arch">
          <Img name="hero-campaign" eager alt="Fathimath Zahra wearing her pink georgette gown with bell sleeves, on a blush studio backdrop" />
        </div>
        <p className="cv-cap cv-fade">Pink Rose · Look 01</p>
      </div>

      <div className="cv-bottom">
        <p className="cv-name" aria-label="Fathimath Zahra .M">
          {name.split('').map((c, i) => (
            <span className="cmask" aria-hidden="true" key={i}><span className="ch">{c === ' ' ? '\u00a0' : c}</span></span>
          ))}
        </p>
        <span className="cv-rule" />
        <p className="cv-motto cv-fade">Where Fabric Becomes Art.</p>
        <p className="cv-tag cv-fade">An exploration of silhouette, craftsmanship and contemporary femininity.</p>
        <a className="cv-enter cv-fade" href="#collection" onClick={(e) => { e.preventDefault(); scrollToId('collection'); }}><span>Enter the collection</span><i aria-hidden="true">&rarr;</i></a>
      </div>

      <a className="cv-scroll cv-fade" href="#designer" aria-label="Scroll to the next chapter">
        <span>Scroll</span><b><i /></b>
      </a>
    </section>
  );
}
