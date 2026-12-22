import React, { useState } from 'react';
import Img from '../components/Img.jsx';
import Words from '../components/Words.jsx';
import { SPEC } from '../data/content.js';

// Hotspots point at features named in the original garment specification (MS-01). Positions are % of the drawing.
const SPOTS = [
  { id: 'neckline', view: 'front', x: 50, y: 21, row: 2, label: 'Square neckline' },
  { id: 'sleeve', view: 'front', x: 61, y: 44, row: 3, label: 'Full-length bell sleeve' },
  { id: 'bodice', view: 'front', x: 50, y: 33, row: 6, label: 'Beaded trim at the bodice' },
  { id: 'hem', view: 'front', x: 50, y: 88, row: 6, label: 'Beaded trim at the hem' },
  { id: 'closure', view: 'back', x: 50, y: 36, row: 4, label: 'Invisible zipper' },
];

export default function Technical() {
  const [on, setOn] = useState(null);
  const row = on ? SPOTS.find((s) => s.id === on).row : -1;

  const renderSpots = (view) =>
    SPOTS.filter((s) => s.view === view).map((s) => (
      <button
        type="button"
        key={s.id}
        className={`hot ${on === s.id ? 'on' : ''}`}
        style={{ left: `${s.x}%`, top: `${s.y}%` }}
        aria-label={s.label}
        aria-pressed={on === s.id}
        onMouseEnter={() => setOn(s.id)}
        onMouseLeave={() => setOn(null)}
        onFocus={() => setOn(s.id)}
        onBlur={() => setOn(null)}
        onClick={() => setOn(on === s.id ? null : s.id)}
      >
        <i />
        <span>{s.label}</span>
      </button>
    ));

  return (
    <section id="technical" data-chapter className="tech" aria-labelledby="tech-title">
      <div className="tc-grid" aria-hidden="true" />
      <header className="tc-head">
        <p className="eyebrow" data-reveal="up">06 &mdash; Technical Flats &amp; Details</p>
        <h2 id="tech-title"><Words text="Design in Detail" /></h2>
      </header>

      <div className="tc-views">
        <figure className="tc-view">
          <figcaption>Front view</figcaption>
          <div className="tc-plate" data-reveal="clip">
            <Img name="flat-front" alt="Technical drawing, front view: floor-length gown with a square neckline, bell sleeves and beaded trim" />
            {renderSpots('front')}
          </div>
        </figure>
        <figure className="tc-view">
          <figcaption>Back view</figcaption>
          <div className="tc-plate" data-reveal="clip">
            <Img name="flat-back" alt="Technical drawing, back view of the same gown with the bell sleeves and beaded hem" />
            {renderSpots('back')}
          </div>
        </figure>
      </div>

      <div className="tc-spec" data-reveal="up">
        <h3>Garment specification</h3>
        <dl>
          {SPEC.map((s, i) => (
            <div key={s.k} className={row === i ? 'hi' : ''}>
              <dt>{s.k}</dt>
              <dd>{s.v}</dd>
            </div>
          ))}
        </dl>
        <p className="tc-note">Hover or focus a marker on a drawing to find it in the specification.</p>
      </div>
    </section>
  );
}
