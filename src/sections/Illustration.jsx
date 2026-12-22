import React from 'react';
import Img from '../components/Img.jsx';
import { ILLUSTRATIONS } from '../data/content.js';

export default function Illustration() {
  return (
    <section id="illustration" data-chapter className="illus" aria-labelledby="illus-title">
      <header className="il-head">
        <p className="eyebrow" data-reveal="up">05 &mdash; Fashion Illustration</p>
        <h2 id="illus-title" data-reveal="up">The Art of Silhouette</h2>
      </header>
      {ILLUSTRATIONS.map((it, i) => (
        <article className={`il il-${it.id}`} key={it.id} aria-labelledby={`il-${it.id}-t`}>
          <span className="il-ghost" aria-hidden="true">{it.label}</span>
          <div className="il-art" data-parallax={i === 1 ? '0.07' : '0.05'}>
            <div className="il-frame" data-reveal="clip" data-cursor={it.label}>
              <Img name={it.img} alt={it.alt} />
              <span className="il-tag" aria-hidden="true">{it.label}</span>
            </div>
          </div>
          <div className="il-text">
            <span className="il-n" data-reveal="up">{it.n}</span>
            <h3 id={`il-${it.id}-t`} data-reveal="up" data-delay="0.1">{it.label}</h3>
            <span className="rule" data-reveal="line" />
            <p data-reveal="up" data-delay="0.15">{it.caption}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
