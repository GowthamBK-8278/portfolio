import Lenis from 'https://esm.sh/lenis@1.1.18';
import gsap from 'https://esm.sh/gsap@3.12.5';
import { ScrollTrigger } from 'https://esm.sh/gsap@3.12.5/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Integrates Lenis smooth scrolling with GSAP ScrollTrigger.
 * Returns a cleanup handler and scroll helper.
 */
export function initSmoothScroll(onAnchorScroll) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    return {
      lenis: null,
      scrollToTarget(target) {
        const el = typeof target === 'string' ? document.querySelector(target) : target;
        if (el) el.scrollIntoView({ behavior: 'auto' });
      },
      destroy() {}
    };
  }

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4
  });

  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  function handleAnchorClick(e) {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const targetEl = document.querySelector(href);
    if (!targetEl) return;

    e.preventDefault();
    lenis.scrollTo(targetEl, { offset: -72, duration: 1.1 });
    if (typeof onAnchorScroll === 'function') onAnchorScroll(href);
  }
  document.addEventListener('click', handleAnchorClick);

  return {
    lenis,
    scrollToTarget(target) {
      lenis.scrollTo(target, { offset: -72, duration: 1.1 });
    },
    destroy() {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    }
  };
}
