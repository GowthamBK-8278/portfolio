(function (global) {
  'use strict';

  /**
   * Initializes:
   * 1. Multi-layer Parallax Scrolling & Section-Shifting Palettes
   * 2. GSAP ScrollTrigger Outside-to-Inside Scroll Convergence for every section
   * 3. Masked Slide-Up Text Reveals (.reveal-line inside .reveal-clip)
   * 4. Animated Circular Skill Ring Gauges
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
      const isMobile = window.innerWidth < 768;
      const slideDist = isMobile ? 48 : 115;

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

      // Dynamic Section Palette Morphing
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

      // 3. Whole-Section Outside-to-Inside Scrub Convergence on Scroll
      document.querySelectorAll('main .section').forEach((sec) => {
        gsap.fromTo(
          sec,
          { scale: 1.045, y: 42, opacity: 0.22 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 95%',
              end: 'top 52%',
              scrub: 0.75
            }
          }
        );
      });

      // Section Headers glide inward cleanly on scroll
      document.querySelectorAll('.section .section-header').forEach((header) => {
        const line = header.querySelector('.reveal-line');
        const kicker = header.querySelector('.section-kicker');
        const sub = header.querySelector('.section-sub');

        if (kicker) {
          gsap.fromTo(
            kicker,
            { x: -slideDist * 0.55, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: { trigger: header, start: 'top 92%', end: 'top 56%', scrub: 0.7 }
            }
          );
        }
        if (line) {
          gsap.fromTo(
            line,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              ease: 'power3.out',
              scrollTrigger: { trigger: header, start: 'top 92%', end: 'top 56%', scrub: 0.7 }
            }
          );
        }
        if (sub) {
          gsap.fromTo(
            sub,
            { x: slideDist * 0.4, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: { trigger: header, start: 'top 90%', end: 'top 55%', scrub: 0.7 }
            }
          );
        }
      });

      // Helper for Outside-to-Inside Grid Convergence (left items from left, right from right, middle inward)
      function animateOutsideInGrid(selector, triggerSelector) {
        const items = Array.from(document.querySelectorAll(selector));
        if (!items.length) return;
        const triggerEl = document.querySelector(triggerSelector) || items[0];

        items.forEach((item, idx) => {
          let fromX = 0;
          let fromY = 36;
          if (isMobile) {
            fromX = idx % 2 === 0 ? -slideDist : slideDist;
            fromY = 24;
          } else {
            const col = idx % 3;
            if (col === 0) fromX = -slideDist;
            else if (col === 2) fromX = slideDist;
            else fromY = 54;
          }

          gsap.fromTo(
            item,
            { x: fromX, y: fromY, scale: 0.92, opacity: 0 },
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: isMobile ? item : triggerEl,
                start: 'top 94%',
                end: isMobile ? 'top 62%' : 'top 50%',
                scrub: 0.8
              }
            }
          );
        });
      }

      // 4A. About: Narrative from Left Outside, Pillars from Right Outside -> Inward
      gsap.fromTo(
        '.about-narrative',
        { x: -slideDist, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.about-grid', start: 'top 94%', end: 'top 48%', scrub: 0.85 }
        }
      );

      document.querySelectorAll('.pillar-card').forEach((card, idx) => {
        gsap.fromTo(
          card,
          { x: slideDist + idx * 24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.about-grid', start: 'top 92%', end: 'top 46%', scrub: 0.85 }
          }
        );
      });

      // 4B. Skills: Circular Ring Gauges & Tools/Libraries converge Outside -> Inward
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

      document.querySelectorAll('.lang-card').forEach((card, idx, list) => {
        const mid = (list.length - 1) / 2;
        const offsetX = idx === mid ? 0 : idx < mid ? -slideDist : slideDist;
        gsap.fromTo(
          card,
          { x: offsetX, y: idx === mid ? 45 : 22, scale: 0.9, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.lang-grid', start: 'top 94%', end: 'top 52%', scrub: 0.8 }
          }
        );
      });

      document.querySelectorAll('.tools-grid .tool-card').forEach((card, idx) => {
        const fromX = isMobile ? (idx % 2 === 0 ? -slideDist : slideDist) : idx % 4 < 2 ? -slideDist : slideDist;
        gsap.fromTo(
          card,
          { x: fromX, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.tools-grid', start: 'top 94%', end: 'top 52%', scrub: 0.8 }
          }
        );
      });

      document.querySelectorAll('.libs-grid .tool-card').forEach((card, idx, list) => {
        const mid = (list.length - 1) / 2;
        const fromX = isMobile ? (idx % 2 === 0 ? -slideDist : slideDist) : idx === mid ? 0 : idx < mid ? -slideDist : slideDist;
        gsap.fromTo(
          card,
          { x: fromX, y: fromX === 0 ? 40 : 0, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.libs-grid', start: 'top 94%', end: 'top 52%', scrub: 0.8 }
          }
        );
      });

      // 4C. Projects & Certificates: Converge Outside -> Inward on Scroll
      animateOutsideInGrid('.project-card:not(.is-hidden-extra)', '.projects-grid');
      animateOutsideInGrid('.cert-card', '.certs-grid');

      // 4D. Contact: Info Cards from Left Outside, Form from Right Outside -> Inward
      gsap.fromTo(
        '.contact-info-col',
        { x: -slideDist, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.contact-grid', start: 'top 94%', end: 'top 48%', scrub: 0.85 }
        }
      );

      gsap.fromTo(
        '.contact-form',
        { x: slideDist, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.contact-grid', start: 'top 94%', end: 'top 48%', scrub: 0.85 }
        }
      );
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
          const dist = window.innerWidth < 768 ? 48 : 95;
          cards.forEach((card, i) => {
            const col = i % 3;
            const fromX = col === 0 ? -dist : col === 2 ? dist : 0;
            gsap.fromTo(
              card,
              { x: fromX, y: fromX === 0 ? 34 : 0, scale: 0.92, opacity: 0 },
              { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.65, delay: i * 0.06, ease: 'power3.out', clearProps: 'transform,opacity' }
            );
          });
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
