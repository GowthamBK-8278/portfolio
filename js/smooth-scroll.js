(function (global) {
  'use strict';

  /**
   * Integrates Lenis smooth scrolling with GSAP ScrollTrigger.
   * Falls back cleanly to native scrolling when Lenis is unavailable or reduced-motion is active.
   */
  function initSmoothScroll(onAnchorScroll) {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const LenisCtor = global.Lenis;
    const gsap = global.gsap;
    const ScrollTrigger = global.ScrollTrigger;

    if (gsap && ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    if (prefersReduced || typeof LenisCtor !== 'function') {
      function fallbackAnchor(e) {
        const anchor = e.target.closest('a[href^="#"]');
        if (!anchor) return;
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const targetEl = document.querySelector(href);
        if (!targetEl) return;
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        if (typeof onAnchorScroll === 'function') onAnchorScroll(href);
      }
      document.addEventListener('click', fallbackAnchor);

      return {
        lenis: null,
        scrollToTarget(target) {
          const el = typeof target === 'string' ? document.querySelector(target) : target;
          if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        },
        destroy() {
          document.removeEventListener('click', fallbackAnchor);
        }
      };
    }

    const lenis = new LenisCtor({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4
    });

    if (ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
    }

    let rafId = 0;
    let tickFn = null;

    if (gsap) {
      tickFn = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tickFn);
      gsap.ticker.lagSmoothing(0);
    } else {
      const loop = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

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
        if (tickFn && gsap) gsap.ticker.remove(tickFn);
        if (rafId) cancelAnimationFrame(rafId);
        lenis.destroy();
      }
    };
  }

  global.PortfolioModules = global.PortfolioModules || {};
  global.PortfolioModules.smoothScroll = { initSmoothScroll };
})(window);
