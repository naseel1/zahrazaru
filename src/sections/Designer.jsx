import React from 'react';
import Img from '../components/Img.jsx';
import Words from '../components/Words.jsx';
import { DESIGNER } from '../data/content.js';

export default function Designer() {
  return (
    <section id="designer" data-chapter className="designer" aria-labelledby="designer-title">
      <div className="dz-photo">
        <p className="eyebrow" data-reveal="up">02 &mdash; The Designer</p>
        <div className="dz-frame" data-parallax="0.06">
          <div data-reveal="clip" data-cursor="Zahra">
            <Img name="portrait" alt="Portrait of Fathimath Zahra in a red dress and scarf, standing among green plants" />
          </div>
        </div>
        <span className="dz-vert" aria-hidden="true">Fashion Design Student</span>
      </div>

      <div className="dz-copy">
        <h2 id="designer-title" className="dz-name">
          <Words text="Fathimath" />
          <Words text="Zahra .M" />
        </h2>
        <span className="rule" data-reveal="line" />
        <p className="dz-intro" data-reveal="up">{DESIGNER.intro}</p>

        <div className="dz-grid">
          <div data-reveal="up" data-delay="0.05">
            <h3>Education</h3>
            <p>{DESIGNER.education[0]}</p>
            <p>{DESIGNER.education[1]}</p>
            <p className="yr">{DESIGNER.education[2]}</p>
          </div>
          <div data-reveal="up" data-delay="0.12">
            <h3>Interests</h3>
            <ul>{DESIGNER.interests.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
          <div data-reveal="up" data-delay="0.2">
            <h3>Core skills</h3>
            <ul>{DESIGNER.skills.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>

        <p className="dz-statement" data-reveal="up">Fashion is a language of creativity, emotion and individuality. Through exploration of form, texture and craftsmanship, I express my vision of contemporary femininity and the beauty of thoughtful design.</p>
        <blockquote className="dz-quote" data-reveal="up">
          <span aria-hidden="true">&ldquo;</span>{DESIGNER.story}
        </blockquote>
      </div>
    </section>
  );
}
