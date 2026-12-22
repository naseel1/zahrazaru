import React, { useCallback, useEffect, useRef, useState } from 'react';
import Loader from './components/Loader.jsx';
import Nav from './components/Nav.jsx';
import Cursor from './components/Cursor.jsx';
import Cover from './sections/Cover.jsx';
import Designer from './sections/Designer.jsx';
import Inspiration from './sections/Inspiration.jsx';
import Fabric from './sections/Fabric.jsx';
import Illustration from './sections/Illustration.jsx';
import Technical from './sections/Technical.jsx';
import Process from './sections/Process.jsx';
import Embroidery from './sections/Embroidery.jsx';
import Collection from './sections/Collection.jsx';
import Digital from './sections/Digital.jsx';
import Journey from './sections/Journey.jsx';
import Reflection from './sections/Reflection.jsx';
import { initGlobalMotion, ScrollTrigger } from './motion.js';

export default function App() {
  const [ready, setReady] = useState(false);
  const main = useRef(null);
  const done = useCallback(() => setReady(true), []);

  useEffect(() => {
    document.documentElement.classList.add('loading');
    window.scrollTo(0, 0);
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    if (!main.current) return undefined;
    const mm = initGlobalMotion(main.current);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    return () => {
      window.removeEventListener('load', refresh);
      mm.revert();
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.remove('loading');
    ScrollTrigger.refresh();
  }, [ready]);

  return (
    <>
      <Loader onDone={done} />
      <Cursor />
      <Nav ready={ready} />
      <main id="top" ref={main}>
        <Cover ready={ready} />
        <Designer />
        <Inspiration />
        <Fabric />
        <Illustration />
        <Technical />
        <Process />
        <Embroidery />
        <Collection />
        <Digital />
        <Journey />
        <Reflection />
      </main>
    </>
  );
}
