import React, { useEffect, useRef, useState } from 'react';
import Img from '../components/Img.jsx';
import Words from '../components/Words.jsx';
import { EMBROIDERY } from '../data/content.js';
import { IMG } from '../data/imgMeta.js';

function Viewer({ item, onClose }) {
  const box = useRef(null);
  const closeBtn = useRef(null);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const prev = document.activeElement;
    closeBtn.current && closeBtn.current.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        e.preventDefault();
        closeBtn.current && closeBtn.current.focus();
      }
      if (e.key === 'Enter' && document.activeElement === box.current) setZoom((z) => !z);
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('no-scroll');
      prev && prev.focus && prev.focus();
    };
  }, [onClose]);

  const [w, h] = IMG[item.img];
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label={`${item.title}, detail view`} onClick={onClose}>
      <button type="button" className="viewer-x" ref={closeBtn} onClick={onClose} aria-label="Close detail view">Close &times;</button>
      <div
        className={`viewer-box ${zoom ? 'zoom' : ''}`}
        ref={box}
        tabIndex={0}
        style={{ aspectRatio: `${w} / ${h}`, '--ox': `${pos.x}%`, '--oy': `${pos.y}%` }}
        onClick={(e) => { e.stopPropagation(); setZoom((z) => !z); }}
        onMouseMove={move}
      >
        <Img name={item.img} alt={item.alt} eager />
      </div>
      <p className="viewer-cap">{item.title} <span>{zoom ? 'Click to zoom out' : 'Click to magnify'}</span></p>
    </div>
  );
}

export default function Embroidery() {
  const [open, setOpen] = useState(null);
  const close = React.useCallback(() => setOpen(null), []);
  return (
    <section id="embroidery" data-chapter className="emb" aria-labelledby="emb-title">
      <header className="em-head">
        <p className="eyebrow" data-reveal="up">08 &mdash; Embroidery &amp; Surface Ornamentation</p>
        <h2 id="emb-title"><Words text="The Beauty of Craft" /></h2>
      </header>
      <div className="em-stage">
        {EMBROIDERY.map((e, i) => (
          <figure className={`em em-${e.id}`} key={e.id} data-parallax={['0.06', '0.16', '0.1'][i]}>
            <button type="button" className="em-btn" onClick={() => setOpen(e)} data-cursor="Magnify" aria-label={`Open ${e.title} detail`}>
              <span className="em-clip" data-reveal="clip">
                <Img name={e.img} alt={e.alt} />
              </span>
            </button>
            <figcaption><b>0{i + 1}</b> {e.title}</figcaption>
          </figure>
        ))}
      </div>
      {open && <Viewer item={open} onClose={close} />}
    </section>
  );
}
