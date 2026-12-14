(function (global) {
  'use strict';

  /**
   * Initializes:
   * 1. Multi-layer Parallax Scrolling (.skyline-far, .skyline-near, .parallax-hero-portrait, .cyber-horizon-grid)
   * 2. GSAP ScrollTrigger section & component animations
   * 3. Masked Slide-Up Text Reveals (.reveal-line inside .reveal-clip)
   * 4. Cinematic Section Transitions
   * 5. 3D Card Tilt, Neon Spotlight Tracking & Magnetic Buttons
   */
  function initAnimations() {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gsap = global.gsap;
    const ScrollTrigger = global.ScrollTrigger;
    const cleanups = [];

    if (gsap && ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    if (!prefersReduced && gsap && ScrollTrigger) {
      // 1. Multi-Speed Parallax Scrolling Layers
      gsap.to('.parallax-layer-slow', {
        yPercent: -16,
        rotation: 8,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 1.2 }
      });

      gsap.to('.parallax-layer-fast', {
        yPercent: -30,
        rotation: -12,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.9 }
      });

      gsap.to('.parallax-hero-portrait', {
        y: 65,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.9 }
      });

      gsap.to('.cyber-horizon-grid', {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      });

      // Dynamic Section Palette Morphing (matches Three.js 6 morph sculptures)
      const sectionThemes = [
        { id: '#home', a1: '#00E5FF', a2: '#7C5CFC' },
        { id: '#about', a1: '#10B981', a2: '#00E5FF' },
        { id: '#skills', a1: '#6366F1', a2: '#F59E0B' },
        { id: '#projects', a1: '#EC4899', a2: '#00D4FF' },
        { id: '#certificates', a1: '#F59E0B', a2: '#7C5CFC' },
        { id: '#contact', a1: '#00E5FF', a2: '#10B981' }
      ];
      const rootEl = document.documentElement;
      sectionThemes.forEach((theme) => {
        const targetSec = document.querySelector(theme.id);
        if (!targetSec) return;
        ScrollTrigger.create({
          trigger: targetSec,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => gsap.to(rootEl, { '--accent-1': theme.a1, '--accent-2': theme.a2, duration: 0.65, ease: 'power2.out' }),
          onEnterBack: () => gsap.to(rootEl, { '--accent-1': theme.a1, '--accent-2': theme.a2, duration: 0.65, ease: 'power2.out' })
        });
      });

      // 2. Hero Entrance & Masked Title Text Reveal
      gsap.from('.hero .reveal-line', {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      gsap.from('.hero-anim:not(.hero-title)', {
        y: 28,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      // 3. Cinematic Website Section Transitions & Masked Heading Text Reveals
      document.querySelectorAll('main .section').forEach((sec) => {
        gsap.from(sec, {
          scale: 0.97,
          y: 32,
          opacity: 0.3,
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sec,
            start: 'top 90%',
            end: 'top 45%',
            once: true
          }
        });
      });

      document.querySelectorAll('.section .section-header').forEach((header) => {
        const line = header.querySelector('.reveal-line');
        const kicker = header.querySelector('.section-kicker');
        const sub = header.querySelector('.section-sub');

        if (kicker) {
          gsap.from(kicker, {
            x: -22,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: header, start: 'top 86%', once: true }
          });
        }
        if (line) {
          gsap.from(line, {
            yPercent: 110,
            opacity: 0,
            duration: 0.82,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: header, start: 'top 86%', once: true }
          });
        }
        if (sub) {
          gsap.from(sub, {
            y: 16,
            opacity: 0,
            duration: 0.65,
            delay: 0.12,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: header, start: 'top 86%', once: true }
          });
        }
      });

      // 4. Content Blocks ScrollTrigger Animations
      gsap.from('.about-narrative, .pillar-card', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.12,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.about-grid', start: 'top 84%', once: true }
      });

      document.querySelectorAll('.ring-fg').forEach((circle) => {
        const targetOffset = Number(circle.dataset.targetOffset || 0);
        const total = Number(circle.dataset.circumference || 214);
        gsap.fromTo(
          circle,
          { strokeDashoffset: total },
          {
            strokeDashoffset: targetOffset,
            duration: 1.25,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.lang-grid', start: 'top 85%', once: true }
          }
        );
      });

      gsap.from('.lang-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.lang-grid', start: 'top 85%', once: true }
      });

      gsap.from('.tools-grid .tool-card', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.tools-grid', start: 'top 86%', once: true }
      });

      gsap.from('.libs-grid .tool-card', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.libs-grid', start: 'top 86%', once: true }
      });

      gsap.from('.project-card:not(.is-hidden-extra)', {
        y: 36,
        opacity: 0,
        duration: 0.72,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.projects-grid', start: 'top 85%', once: true }
      });

      gsap.from('.cert-card', {
        y: 26,
        opacity: 0,
        duration: 0.62,
        stagger: 0.06,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.certs-grid', start: 'top 86%', once: true }
      });

      gsap.from('.contact-grid > *', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.14,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.contact-grid', start: 'top 86%', once: true }
      });
    }

    function bindTiltAndSpotlight(cards) {
      if (prefersReduced || !window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
      cards.forEach((card) => {
        if (card.dataset.tiltBound === '1') return;
        card.dataset.tiltBound = '1';
        const onMove = (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty('--mx', `${x.toFixed(1)}px`);
          card.style.setProperty('--my', `${y.toFixed(1)}px`);
          const rx = (y / rect.height - 0.5) * -7.5;
          const ry = (x / rect.width - 0.5) * 7.5;
          card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        };
        const onLeave = () => {
          card.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0)';
        };
        card.addEventListener('mousemove', onMove);
        card.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('mousemove', onMove);
          card.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    bindTiltAndSpotlight(document.querySelectorAll('.spotlight-card'));

    if (!prefersReduced && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
      document.querySelectorAll('.btn-magnetic').forEach((btn) => {
        const onMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - rect.left - rect.width / 2) * 0.2;
          const dy = (e.clientY - rect.top - rect.height / 2) * 0.2;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        };
        const onLeave = () => {
          btn.style.transform = '';
        };
        btn.addEventListener('mousemove', onMove);
        btn.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          btn.removeEventListener('mousemove', onMove);
          btn.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    return {
      animateExtraProjects(cards) {
        bindTiltAndSpotlight(cards);
        if (!prefersReduced && gsap && cards.length) {
          gsap.fromTo(
            cards,
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.58, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' }
          );
        }
        if (ScrollTrigger) ScrollTrigger.refresh();
      },
      cleanup() {
        cleanups.forEach((fn) => fn());
        if (ScrollTrigger) ScrollTrigger.getAll().forEach((st) => st.kill());
      }
    };
  }

  global.PortfolioModules = global.PortfolioModules || {};
  global.PortfolioModules.animations = { initAnimations };
})(window);
