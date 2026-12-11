import gsap from 'https://esm.sh/gsap@3.12.5';
import { ScrollTrigger } from 'https://esm.sh/gsap@3.12.5/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes GSAP & ScrollTrigger animations, kinetic typography,
 * and interactive 3D project card tilt.
 */
export function initAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanups = [];

  if (!prefersReduced) {
    // 1. Hero Entrance Stagger
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl.from('.hero-anim', {
      y: 34,
      opacity: 0,
      duration: 0.85,
      stagger: 0.11,
      clearProps: 'transform,opacity'
    });

    // 2. Hero Background Parallax
    gsap.to('.hero-glow-violet', {
      yPercent: 22,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // 3. Section Header Reveals
    document.querySelectorAll('.section-header').forEach((header) => {
      gsap.from(header.children, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: header,
          start: 'top 84%',
          once: true
        }
      });
    });

    // 4. About Split Reveal + Kinetic Words
    gsap.from('.about-copy > *', {
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.about-grid',
        start: 'top 80%',
        once: true
      }
    });

    gsap.from('.kinetic-word', {
      x: 36,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.kinetic-column',
        start: 'top 82%',
        once: true
      }
    });

    // 5. Skills Cards Reveal
    gsap.from('.skill-category-card', {
      y: 32,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.skills-grid',
        start: 'top 82%',
        once: true
      }
    });

    // 6. Project Cards Reveal
    gsap.from('.project-card', {
      y: 38,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.projects-grid',
        start: 'top 82%',
        once: true
      }
    });

    // 7. AI Visualization Blocks Reveal
    gsap.from('.viz-card', {
      y: 26,
      opacity: 0,
      duration: 0.65,
      stagger: 0.1,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.viz-cards',
        start: 'top 84%',
        once: true
      }
    });

    // 8. Education Timeline Reveal
    gsap.from('.timeline-item', {
      x: -28,
      opacity: 0,
      duration: 0.75,
      stagger: 0.16,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 82%',
        once: true
      }
    });

    // 9. Contact Reveal
    gsap.from('.contact-grid > *', {
      y: 30,
      opacity: 0,
      duration: 0.75,
      stagger: 0.15,
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.contact-grid',
        start: 'top 84%',
        once: true
      }
    });
  }

  // Kinetic Typography Active Word Cycle
  const kineticWords = document.querySelectorAll('.kinetic-word');
  if (kineticWords.length && !prefersReduced) {
    let activeIdx = 0;
    const intervalId = setInterval(() => {
      kineticWords.forEach((w, idx) => w.classList.toggle('is-active', idx === activeIdx));
      activeIdx = (activeIdx + 1) % kineticWords.length;
    }, 1800);
    cleanups.push(() => clearInterval(intervalId));
  }

  // Interactive 3D Tilt on Project Cards (fine pointer only)
  if (!prefersReduced && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.project-card').forEach((card) => {
      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -9;
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
        card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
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

  return function cleanupAnimations() {
    cleanups.forEach((fn) => fn());
    ScrollTrigger.getAll().forEach((st) => st.kill());
  };
}
