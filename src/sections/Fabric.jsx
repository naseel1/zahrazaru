import React, { useRef } from 'react';
import Img from '../components/Img.jsx';
import Words from '../components/Words.jsx';
import { SWATCHES } from '../data/content.js';
import { useRichMotion } from '../hooks/useMedia.js';
import { useHorizontal } from '../hooks/useHorizontal.js';

export default function Fabric() {
  const section = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);
  const rich = useRichMotion();
  useHorizontal(section, track, rich, (p) => bar.current && (bar.current.style.transform = `scaleX(${p})`));

  return (
    <section id="fabric" data-chapter className={`fabric ${rich ? 'is-h' : 'is-native'}`} ref={section} aria-labelledby="fabric-title">
      <div className="hs-track" ref={track} tabIndex={rich ? undefined : 0} aria-label="Colour and fabric gallery, scroll sideways">
        <div className="fb-panel fb-intro">
          <p className="eyebrow">04 &mdash; Colour Palette &amp; Fabric Selection</p>
          <h2 id="fabric-title"><Words text="Colour in Texture" split={rich} /></h2>
          <p className="fb-lede">Five shades of pink and rose, set against satin, chiffon and organza.</p>
          <span className="fb-hint" aria-hidden="true">{rich ? 'Keep scrolling' : 'Swipe'} &rarr;</span>
        </div>

        <div className="fb-panel fb-swatches" role="list" aria-label="Colour palette">
          {SWATCHES.map((s, i) => (
            <button type="button" role="listitem" className="sw" style={{ '--c': s.hex, '--i': i }} key={s.hex} aria-label={`Colour ${s.hex}`}>
              <span className="sw-hex">{s.hex}</span>
            </button>
          ))}
        </div>

        <figure className="fb-panel fb-fab fb-satin" data-cursor="Satin">
          <div className="fb-img"><Img name="mood-satin" alt="Swirled pink satin fabric with a glossy sheen" /></div>
          <figcaption><b>01</b> Satin</figcaption>
        </figure>

        <figure className="fb-panel fb-fab fb-chiffon" data-cursor="Chiffon">
          <div className="fb-img"><Img name="fabric-chiffon" alt="Sheer pink chiffon fabric in soft folds" /></div>
          <figcaption><b>02</b> Chiffon</figcaption>
        </figure>

        <figure className="fb-panel fb-fab fb-organza" data-cursor="Organza">
          <div className="fb-img"><Img name="fabric-organza" alt="Pink organza fabric, crisp and translucent" /></div>
          <figcaption><b>03</b> Organza</figcaption>
        </figure>

        <div className="fb-panel fb-end" aria-hidden="true"><span>Illustration</span></div>
      </div>
      {rich && <div className="hs-progress" aria-hidden="true"><i ref={bar} /></div>}
    </section>
  );
}
