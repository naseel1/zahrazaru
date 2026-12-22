import React from 'react';
import Img from '../components/Img.jsx';
import Words from '../components/Words.jsx';

export default function Inspiration() {
  return (
    <section id="inspiration" data-chapter className="insp" aria-labelledby="insp-title">
      <header className="insp-head">
        <p className="eyebrow" data-reveal="up">03 &mdash; Inspiration &amp; Mood Board</p>
        <h2 id="insp-title"><Words text="The Art of Inspiration" /></h2>
      </header>

      <div className="insp-board">
        <figure className="mb mb-rose" data-parallax="0.05">
          <div data-reveal="clip" data-cursor="Inspiration"><Img name="mood-rose" alt="A pink rose covered in dew drops" /></div>
          <figcaption>Inspiration</figcaption>
        </figure>
        <figure className="mb mb-satin" data-parallax="0.14">
          <div data-reveal="clip" data-cursor="Fabric"><Img name="mood-satin" alt="Folds of soft pink satin" /></div>
          <figcaption>Fabric textures</figcaption>
        </figure>
        <figure className="mb mb-sil" data-parallax="0.09">
          <div data-reveal="clip" data-cursor="Silhouette"><Img name="mood-silhouette" alt="Original fashion illustration of the pink gown silhouette" /></div>
          <figcaption>Silhouettes</figcaption>
        </figure>
        <figure className="mb mb-neck" data-parallax="0.2">
          <div data-reveal="clip" data-cursor="Detail"><Img name="mood-detail-neck" alt="Close-up of a beaded square neckline on pink fabric" /></div>
          <figcaption>Details</figcaption>
        </figure>
        <figure className="mb mb-hem" data-parallax="0.11">
          <div data-reveal="clip" data-cursor="Detail"><Img name="mood-detail-hem" alt="Close-up of a scalloped beaded edge on pink fabric" /></div>
        </figure>
        <div className="mb-note" data-reveal="up">
          <span>Design story</span>
          <p>Inspired by the timeless beauty of roses, this collection celebrates femininity through soft fabrics, delicate details and graceful silhouettes.</p>
        </div>
        <span className="mb-ghost" aria-hidden="true">Rose</span>
      </div>
    </section>
  );
}
