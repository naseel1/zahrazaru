import React, { useEffect, useRef, useState } from 'react';
import { CHAPTERS } from '../data/content.js';
import { gsap, ScrollTrigger, scrollToId } from '../motion.js';

const DOCK = [
  { id: 'cover', label: 'Home', icon: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z' },
  { id: 'designer', label: 'About', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 9a8 8 0 0 1 16 0' },
  { id: 'inspiration', label: 'Inspiration', icon: 'M12 3l2.4 5.6L20 9l-4.2 3.9L17 19l-5-3-5 3 1.2-6.1L4 9l5.6-.4z' },
  { id: 'collection', label: 'Collection', icon: 'M5 3h14l-2 18H7zM9 8h6' },
  { id: 'process', label: 'Craftsmanship', icon: 'M4 20L20 4M14 4h6v6M4 4l7 7' },
  { id: 'reflection', label: 'Contact', icon: 'M3 6h18v12H3zM3 7l9 7 9-7' },
];

export default function Nav({ ready }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const bar = useRef(null);
  const curtain = useRef(null);
  const menuBtn = useRef(null);
  const firstLink = useRef(null);

  useEffect(() => {
    const pick = () => {
      const line = window.innerHeight * 0.55;
      let cur = 0;
      CHAPTERS.forEach((c, i) => {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= line) cur = i;
      });
      setActive(cur);
    };
    const triggers = [ScrollTrigger.create({ start: 0, end: 'max', onUpdate: pick, onRefresh: pick })];
    const prog = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => bar.current && (bar.current.style.transform = `scaleX(${self.progress})`),
    });
    return () => {
      triggers.forEach((t) => t.kill());
      prog.kill();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (open) firstLink.current && firstLink.current.focus();
    else if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.menu')) menuBtn.current && menuBtn.current.focus();
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setOpen(false);
      scrollToId(id, true);
      return;
    }
    // Page-transition curtain: wipe in, jump while covered, wipe out.
    const tl = gsap.timeline();
    tl.set(curtain.current, { display: 'block', yPercent: 100 })
      .to(curtain.current, { yPercent: 0, duration: 0.55, ease: 'expo.inOut' })
      .add(() => {
        setOpen(false);
        gsap.set(window, { scrollTo: { y: document.getElementById(id), autoKill: false } });
        ScrollTrigger.update();
      })
      .to(curtain.current, { yPercent: -100, duration: 0.65, ease: 'expo.inOut' }, '+=0.12')
      .set(curtain.current, { display: 'none' });
  };

  return (
    <>
      <a className="skip" href="#cover" onClick={go('cover')}>Skip to content</a>
      <div className="progress" aria-hidden="true"><i ref={bar} /></div>
      <header className={`topbar ${ready ? 'on' : ''}`}>
        <a href="#cover" className="brand" onClick={go('cover')} aria-label="Fathimath Zahra .M, back to the cover">
          <span className="brand-z">Z</span>
          <span className="brand-t">Fathimath Zahra .M</span>
        </a>
        <p className="counter" aria-live="polite">
          <b>{CHAPTERS[active].n}</b> / 12 <span>{CHAPTERS[active].title}</span>
        </p>
        <button
          ref={menuBtn}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-label">{open ? 'Close' : 'Menu'}</span>
          <span className="burger" aria-hidden="true"><i /><i /></span>
        </button>
      </header>

      <nav id="menu" className={`menu ${open ? 'open' : ''}`} aria-label="Portfolio chapters" aria-hidden={!open}>
        <ol>
          {CHAPTERS.map((c, i) => (
            <li key={c.id} className={i === active ? 'is-active' : ''} style={{ '--i': i }}>
              <a ref={i === 0 ? firstLink : null} href={`#${c.id}`} onClick={go(c.id)} tabIndex={open ? 0 : -1}>
                <span className="mn">{c.n}</span>
                <span className="mt">{c.title}</span>
              </a>
            </li>
          ))}
        </ol>
        <p className="menu-foot">Pink Rose · Fashion Design Portfolio · 2026</p>
      </nav>

      <nav className="dock" aria-label="Quick navigation">
        {DOCK.map((d) => {
          const [a, b] = d.id === 'collection' ? [8, 8] : d.id === 'process' ? [6, 7] : d.id === 'inspiration' ? [2, 4] : d.id === 'designer' ? [1, 1] : d.id === 'cover' ? [0, 0] : [9, 11];
          const on = active >= a && active <= b;
          return (
            <a key={d.id} href={`#${d.id}`} className={on ? 'on' : ''} onClick={go(d.id)} aria-current={on ? 'true' : undefined} aria-label={d.label}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d.icon} /></svg>
              <span>{d.label}</span>
            </a>
          );
        })}
      </nav>
      <a className={`totop ${active > 1 ? 'on' : ''}`} href="#cover" onClick={go('cover')} aria-label="Back to top" tabIndex={active > 1 ? 0 : -1}>&uarr;</a>

      <ul className="dots" aria-hidden="true">
        {CHAPTERS.map((c, i) => (
          <li key={c.id} className={i === active ? 'on' : ''} />
        ))}
      </ul>
      <div className="curtain" ref={curtain} aria-hidden="true" />
    </>
  );
}
