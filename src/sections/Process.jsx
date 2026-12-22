import React, { useRef } from 'react';
import Img from '../components/Img.jsx';
import Words from '../components/Words.jsx';
import { PROCESS } from '../data/content.js';
import { useRichMotion } from '../hooks/useMedia.js';
import { useHorizontal } from '../hooks/useHorizontal.js';

export default function Process() {
  const section = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);
  const nodes = useRef([]);
  const rich = useRichMotion();

  useHorizontal(section, track, rich, (p) => {
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    const n = PROCESS.length;
    nodes.current.forEach((el, i) => el && el.classList.toggle('on', p >= i / (n - 1) - 0.02));
  });

  return (
    <section id="process" data-chapter className={`proc ${rich ? 'is-h' : 'is-native'}`} ref={section} aria-labelledby="proc-title">
      {rich && (
        <div className="pc-rail" aria-hidden="true">
          <div className="pc-line"><i ref={bar} /></div>
          <ol>
            {PROCESS.map((s, i) => (
              <li key={s.n} ref={(el) => (nodes.current[i] = el)}><b>{s.n}</b><span>{s.title}</span></li>
            ))}
          </ol>
        </div>
      )}
      <div className="hs-track" ref={track} tabIndex={rich ? undefined : 0} aria-label="Garment process, scroll sideways">
        <div className="pc-panel pc-intro">
          <p className="eyebrow">07 &mdash; Pattern Making, Cutting &amp; Stitching</p>
          <h2 id="proc-title"><Words text="From Pattern to Form" split={rich} /></h2>
          <p className="pc-lede">Four stages, photographed as the garment was made.</p>
          <span className="fb-hint" aria-hidden="true">{rich ? 'Keep scrolling' : 'Swipe'} &rarr;</span>
        </div>
        {PROCESS.map((s, i) => (
          <figure className={`pc-panel pc-step pc-s${i + 1}`} key={s.n}>
            <span className="pc-num" aria-hidden="true">{s.n}</span>
            <div className="pc-img" data-cursor={s.title}>
              <Img name={s.img} alt={s.alt} />
            </div>
            <figcaption>
              <h3>{s.title}</h3>
              <p>{s.caption}</p>
            </figcaption>
          </figure>
        ))}
        <div className="pc-panel pc-outro" aria-hidden="true"><span>Embroidery</span></div>
      </div>
    </section>
  );
}
