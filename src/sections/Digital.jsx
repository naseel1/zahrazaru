import React, { useEffect, useRef, useState } from 'react';
import Img from '../components/Img.jsx';
import Words from '../components/Words.jsx';
import { gsap } from '../motion.js';

const TILES = [
  { id: 'rose', name: 'Rose print', pos: '0% 0%' },
  { id: 'triangle', name: 'Geometric print', pos: '100% 0%' },
  { id: 'leaf', name: 'Leaf print', pos: '0% 100%' },
  { id: 'dot', name: 'Dot print', pos: '100% 100%' },
];

export default function Digital() {
  const root = useRef(null);
  const [tile, setTile] = useState(0);
  const src = `${import.meta.env.BASE_URL}img/cad-prints.webp`;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.set('.scan-clip', { clipPath: 'inset(0% 100% 0% 0%)' });
      gsap.set('.scan-line', { left: '0%' });
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.win-flats', start: 'top 80%', end: 'bottom 35%', scrub: 0.8 } });
      tl.to('.scan-clip', { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }, 0).to('.scan-line', { left: '100%', ease: 'none' }, 0).to('.scan-line', { opacity: 0, duration: 0.05 }, 0.97);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="digital" data-chapter className="digi" ref={root} aria-labelledby="digi-title">
      <header className="dg-head">
        <p className="eyebrow" data-reveal="up">10 &mdash; Computer-Aided Fashion Design</p>
        <h2 id="digi-title"><Words text="The Digital Atelier" /></h2>
        <p className="dg-soft" data-reveal="up">Software used: Adobe Photoshop</p>
      </header>

      <div className="dg-desk">
        <figure className="win win-illus" data-parallax="0.06">
          <div className="win-bar"><i /><i /><i /><span>Digital fashion illustration</span></div>
          <div className="win-body" data-reveal="clip" data-cursor="Illustration">
            <Img name="cad-illustration" alt="Digital fashion illustration of the pink bell-sleeved gown" />
          </div>
        </figure>

        <figure className="win win-flats" data-parallax="0.14">
          <div className="win-bar"><i /><i /><i /><span>Technical flats</span></div>
          <div className="win-body scan">
            <div className="scan-clip">
              <Img name="cad-flats" alt="Black line drawings of the gown, front and back, as technical flats" />
            </div>
            <span className="scan-line" aria-hidden="true" />
          </div>
        </figure>

        <figure className="win win-prints" data-parallax="0.04">
          <div className="win-bar"><i /><i /><i /><span>Textile print development</span></div>
          <div className="win-body prints">
            <div className="pr-main" role="img" aria-label={`${TILES[tile].name}, enlarged`} style={{ backgroundImage: `url(${src})`, backgroundPosition: TILES[tile].pos }} />
            <ul className="pr-tiles" aria-label="Choose a print">
              {TILES.map((t, i) => (
                <li key={t.id}>
                  <button type="button" className={i === tile ? 'on' : ''} aria-label={t.name} aria-pressed={i === tile} onClick={() => setTile(i)} onMouseEnter={() => setTile(i)} style={{ backgroundImage: `url(${src})`, backgroundPosition: t.pos }} />
                </li>
              ))}
            </ul>
            <p className="pr-name">{TILES[tile].name}</p>
          </div>
        </figure>
      </div>
    </section>
  );
}
