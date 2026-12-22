import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
export { gsap, ScrollTrigger };

// Scroll-triggered reveals shared by every chapter. Hidden start states are set here, in JS,
// only when the visitor has not asked for reduced motion, so content is never hidden otherwise.
export function initGlobalMotion(root) {
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    root.querySelectorAll('[data-split]').forEach((el) => {
      const words = el.querySelectorAll('.w');
      gsap.set(words, { yPercent: 112 });
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => gsap.to(words, { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.04 }),
      });
    });

    root.querySelectorAll('[data-reveal="clip"]').forEach((el) => {
      const img = el.querySelector('img');
      gsap.set(el, { clipPath: 'inset(0% 0% 100% 0%)' });
      if (img) gsap.set(img, { scale: 1.28 });
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.out', onComplete: () => gsap.set(el, { clearProps: 'clipPath' }) });
          if (img) gsap.to(img, { scale: 1, duration: 2, ease: 'expo.out', onComplete: () => gsap.set(img, { clearProps: 'transform' }) });
        },
      });
    });

    root.querySelectorAll('[data-reveal="up"]').forEach((el) => {
      gsap.set(el, { opacity: 0, y: 44 });
      ScrollTrigger.create({
        trigger: el,
        start: 'top 92%',
        once: true,
        onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: parseFloat(el.dataset.delay || 0) }),
      });
    });

    root.querySelectorAll('[data-reveal="line"]').forEach((el) => {
      gsap.set(el, { scaleX: 0, transformOrigin: 'left center' });
      ScrollTrigger.create({
        trigger: el,
        start: 'top 95%',
        once: true,
        onEnter: () => gsap.to(el, { scaleX: 1, duration: 1.4, ease: 'expo.out' }),
      });
    });

    root.querySelectorAll('[data-parallax]').forEach((el) => {
      const s = parseFloat(el.dataset.parallax) || 0.1;
      gsap.fromTo(
        el,
        { y: () => s * window.innerHeight * 0.5 },
        {
          y: () => -s * window.innerHeight * 0.5,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
        }
      );
    });

    root.querySelectorAll('[data-float]').forEach((el, i) => {
      gsap.to(el, { y: '+=9', duration: 3.2 + (i % 3) * 0.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    });
  });
  return mm;
}

export function scrollToId(id, instant = false) {
  const el = document.getElementById(id);
  if (!el) return;
  gsap.to(window, { scrollTo: { y: el, offsetY: 0, autoKill: false }, duration: instant ? 0 : 1.4, ease: 'power3.inOut' });
}
