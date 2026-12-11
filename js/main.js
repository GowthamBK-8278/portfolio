import { createIcons, icons } from 'https://esm.sh/lucide@0.460.0';
import { initHeroNeuralSphere, initNetworkVisualization } from './three-scene.js';
import { initSmoothScroll } from './smooth-scroll.js';
import { initAnimations } from './animations.js';

const PROJECTS_CATALOG = [
  {
    num: '01',
    title: 'Crop Recognition System',
    image: 'assets/images/project-01-crop.jpg',
    shortDesc: 'AI/ML-based crop identification project designed to recognize crops and suggest suitable care treatments.',
    fullDesc:
      'An agriculture-focused computer vision and machine learning concept built to classify crop leaf patterns, identify plant health issues early, and surface recommended crop treatments and care actions.',
    tags: ['Python', 'Machine Learning', 'Computer Vision', 'NumPy'],
    highlights: [
      'Image preprocessing and feature extraction workflow in Python',
      'Model classification pipeline for crop species and condition detection',
      'Treatment and crop-care recommendation mapping'
    ],
    github: 'https://github.com/GowthamBK-8278'
  },
  {
    num: '02',
    title: 'Health Report Management Application',
    image: 'assets/images/project-02-health.jpg',
    shortDesc: 'Application concept for maintaining, structuring, and organizing personal health reports and medical records.',
    fullDesc:
      'A healthcare-focused web application concept designed to help patients and caregivers organize lab reports, track diagnostic history cleanly, and surface structured medical summaries.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'SQL'],
    highlights: [
      'Structured medical report categorization and searchable history',
      'Clean responsive interface designed for quick diagnostic review',
      'Client-side validation and modular data organization'
    ],
    github: 'https://github.com/GowthamBK-8278'
  },
  {
    num: '03',
    title: 'Social Media Comment Analysis & Automation',
    image: 'assets/images/project-03-social.jpg',
    shortDesc: 'Web scraping and data analytics project collecting Instagram and Facebook comments with automated messaging logic.',
    fullDesc:
      'A Python data science training project focused on extracting public comment threads from Instagram and Facebook, structuring engagement datasets with Pandas, and pairing intent filtering with an automated response workflow.',
    tags: ['Python', 'Pandas', 'Web Scraping', 'Automation'],
    highlights: [
      'Automated comment collection and dataset normalization with Pandas',
      'Keyword and intent categorization across engagement threads',
      'Rule-based automated direct-message response workflow'
    ],
    github: 'https://github.com/GowthamBK-8278'
  },
  {
    num: '04',
    title: 'Automated Certificate Verification & Generator',
    image: 'assets/images/project-04-cert.jpg',
    shortDesc: 'Checks participant names against a participant database for errors and generates certificates using a predefined template.',
    fullDesc:
      'An automation utility built to eliminate manual certificate typos by cross-checking participant names against a master database, flagging mismatches, and batch-generating ready-to-issue certificates.',
    tags: ['Python', 'Data Validation', 'Automation', 'SQL'],
    highlights: [
      'Automated cross-verification against participant records',
      'Detects spelling discrepancies before batch issuance',
      'Template-driven certificate generation from verified rows'
    ],
    github: 'https://github.com/GowthamBK-8278'
  },
  {
    num: '05',
    title: 'AI & Machine Learning Experiments',
    image: 'assets/images/project-05-ml.jpg',
    shortDesc: 'Python-based machine learning experiments focused on data exploration, model evaluation, and real-world problem solving.',
    fullDesc:
      'A curated collection of Jupyter Notebook experiments exploring data cleaning, feature engineering, classification, and regression models using NumPy, Pandas, and Scikit-learn.',
    tags: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'],
    highlights: [
      'Exploratory data analysis and preprocessing pipelines in Jupyter Notebook',
      'Comparative baseline model training and accuracy evaluation',
      'Clean reproducible Python notebooks for practical datasets'
    ],
    github: 'https://github.com/GowthamBK-8278'
  }
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}

function getAdminOverrides() {
  try {
    const raw = localStorage.getItem('portfolio_admin_data_v1');
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return window.PORTFOLIO_CONFIG || null;
}

function applySafeAdminTextOverrides(cfg) {
  if (!cfg) return;
  if (cfg.hero) {
    if (cfg.hero.resumePath) {
      const rBtn = document.getElementById('resumeNavBtn');
      if (rBtn) rBtn.setAttribute('href', cfg.hero.resumePath);
    }
    if (cfg.hero.profileImage) {
      const portrait = document.querySelector('.about-portrait');
      if (portrait) portrait.src = cfg.hero.profileImage;
    }
  }
  if (cfg.contact) {
    if (cfg.contact.email) {
      const emailHref = document.getElementById('contactEmailHref');
      const emailText = document.getElementById('contactEmailText');
      if (emailHref) emailHref.href = `mailto:${cfg.contact.email}`;
      if (emailText) emailText.textContent = cfg.contact.email;
    }
    if (cfg.contact.githubUrl) {
      document.querySelectorAll('[data-social="github"]').forEach((el) => {
        el.href = cfg.contact.githubUrl;
      });
    }
    if (cfg.contact.linkedinUrl) {
      document.querySelectorAll('[data-social="linkedin"]').forEach((el) => {
        el.href = cfg.contact.linkedinUrl;
      });
    }
  }
}

function renderProjects(projects) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = projects
    .map(
      (p, idx) => `
      <article class="project-card" data-project-index="${idx}">
        <div class="project-media">
          <img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.title)} preview" loading="lazy" />
          <span class="project-number">${escapeHtml(p.num)}</span>
        </div>
        <div class="project-content">
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.shortDesc)}</p>
          <div class="project-tags">
            ${p.tags.map((tag) => `<span class="project-tag">${escapeHtml(tag)}</span>`).join('')}
          </div>
          <div class="project-actions">
            <button type="button" class="btn btn-primary btn-sm view-project-btn" data-index="${idx}">
              <i data-lucide="arrow-up-right"></i> View Project
            </button>
            <a href="${escapeAttr(p.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
              <i data-lucide="github"></i> GitHub
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function setupProjectModal(projects) {
  const overlay = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const modalImg = document.getElementById('modalImg');
  const modalNum = document.getElementById('modalNum');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalGithub = document.getElementById('modalGithub');

  if (!overlay) return () => {};

  function openModal(idx) {
    const proj = projects[idx];
    if (!proj) return;
    modalImg.src = proj.image;
    modalImg.alt = `${proj.title} preview`;
    modalNum.textContent = `Project ${proj.num}`;
    modalTitle.textContent = proj.title;
    modalDesc.textContent = proj.fullDesc;
    modalTags.innerHTML = proj.tags.map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join('');
    modalHighlights.innerHTML = proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');
    modalGithub.href = proj.github;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  const onGridClick = (e) => {
    const btn = e.target.closest('.view-project-btn');
    if (!btn) return;
    openModal(Number(btn.dataset.index));
  };
  const onOverlayClick = (e) => {
    if (e.target === overlay) closeModal();
  };
  const onKeyDown = (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
  };

  document.getElementById('projectsGrid')?.addEventListener('click', onGridClick);
  closeBtn?.addEventListener('click', closeModal);
  overlay.addEventListener('click', onOverlayClick);
  window.addEventListener('keydown', onKeyDown);

  return () => {
    document.getElementById('projectsGrid')?.removeEventListener('click', onGridClick);
    closeBtn?.removeEventListener('click', closeModal);
    overlay.removeEventListener('click', onOverlayClick);
    window.removeEventListener('keydown', onKeyDown);
  };
}

function setupNavigation(scrollCtrl) {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function onScroll() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 36);
    const pos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) link.classList.toggle('active', pos >= top && pos < top + height);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeMobileMenu() {
    navMenu?.classList.remove('open');
    navToggle?.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  }

  function onToggleClick() {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  }

  navToggle?.addEventListener('click', onToggleClick);
  navLinks.forEach((l) => l.addEventListener('click', closeMobileMenu));

  const backToTop = document.getElementById('backToTopBtn');
  const onBackTop = () => scrollCtrl.scrollToTarget('#home');
  backToTop?.addEventListener('click', onBackTop);

  return () => {
    window.removeEventListener('scroll', onScroll);
    navToggle?.removeEventListener('click', onToggleClick);
    navLinks.forEach((l) => l.removeEventListener('click', closeMobileMenu));
    backToTop?.removeEventListener('click', onBackTop);
  };
}

function setupContactForm(contactEmail) {
  const form = document.getElementById('contactForm');
  if (!form) return () => {};

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const subjectInput = document.getElementById('contactSubject');
  const msgInput = document.getElementById('contactMessage');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('contactSubmitBtn');

  function setError(input, msg) {
    const errEl = input.parentElement.querySelector('.field-error');
    input.classList.toggle('is-invalid', Boolean(msg));
    if (errEl) errEl.textContent = msg || '';
    return !msg;
  }

  function validateForm() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const v1 = setError(nameInput, nameInput.value.trim().length >= 2 ? '' : 'Please enter your name (min 2 characters).');
    const v2 = setError(emailInput, emailPattern.test(emailInput.value.trim()) ? '' : 'Please enter a valid email address.');
    const v3 = setError(subjectInput, subjectInput.value.trim().length >= 3 ? '' : 'Please enter a short subject.');
    const v4 = setError(msgInput, msgInput.value.trim().length >= 8 ? '' : 'Please write a message (min 8 characters).');
    return v1 && v2 && v3 && v4;
  }

  const onInput = (e) => {
    if (e.target.matches('input, textarea') && e.target.classList.contains('is-invalid')) {
      validateForm();
    }
  };

  async function onSubmit(e) {
    e.preventDefault();
    feedback.className = 'form-feedback';
    feedback.textContent = '';

    if (!validateForm()) return;

    const payload = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      subject: subjectInput.value.trim(),
      message: msgInput.value.trim()
    };

    // Save locally to Admin Enquiries Inbox
    try {
      const existing = JSON.parse(localStorage.getItem('portfolio_enquiries_v1') || '[]');
      existing.unshift({
        id: Date.now(),
        name: payload.name,
        email: payload.email,
        phone: '',
        enquiryType: payload.subject,
        message: payload.message,
        createdAt: new Date().toISOString(),
        status: 'new'
      });
      localStorage.setItem('portfolio_enquiries_v1', JSON.stringify(existing));
    } catch (_) {}

    const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`
    )}`;

    const isLocal =
      window.location.protocol === 'file:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    if (isLocal) {
      feedback.className = 'form-feedback is-notice show';
      feedback.innerHTML = `Validated and saved locally to your Admin Inbox. No live email server runs on localhost — <a href="${escapeAttr(
        mailtoHref
      )}">open your email client to send directly</a>.`;
      form.reset();
      return;
    }

    // Live hosting: attempt configured FormSubmit.co delivery honestly
    submitBtn.disabled = true;
    const originalText = submitBtn.innerHTML;
    submitBtn.textContent = 'Sending...';

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          _subject: payload.subject,
          message: payload.message,
          _captcha: 'false'
        })
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && (json.success === 'true' || json.success === true)) {
        feedback.className = 'form-feedback is-success show';
        feedback.textContent = 'Your message has been delivered via FormSubmit. Thank you for reaching out!';
        form.reset();
      } else {
        throw new Error(json.message || 'FormSubmit requires activation');
      }
    } catch (err) {
      feedback.className = 'form-feedback is-notice show';
      feedback.innerHTML = `Message validated, but automatic email delivery is unavailable (${escapeHtml(
        err.message
      )}). <a href="${escapeAttr(mailtoHref)}">Send via your email app instead</a>.`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  }

  form.addEventListener('input', onInput);
  form.addEventListener('submit', onSubmit);

  return () => {
    form.removeEventListener('input', onInput);
    form.removeEventListener('submit', onSubmit);
  };
}

function setupCustomCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (!dot || !ring || prefersReduced || !finePointer) return () => {};

  document.body.classList.add('has-custom-cursor');
  let mx = -100;
  let my = -100;
  let rx = -100;
  let ry = -100;
  let visible = false;
  let rafId = 0;

  const hoverTarget = 'a, button, .project-card, .skill-category-card, .viz-card';

  function onMove(e) {
    mx = e.clientX;
    my = e.clientY;
    if (!visible) {
      rx = mx;
      ry = my;
      visible = true;
      dot.classList.add('is-visible');
      ring.classList.add('is-visible');
    }
    const isInput = e.target?.matches?.('input, textarea');
    dot.classList.toggle('is-hidden', Boolean(isInput));
    ring.classList.toggle('is-hidden', Boolean(isInput));
    const isHover = Boolean(e.target?.closest?.(hoverTarget));
    ring.classList.toggle('is-hover', isHover);
  }

  function onLeave() {
    visible = false;
    dot.classList.remove('is-visible');
    ring.classList.remove('is-visible');
  }

  window.addEventListener('mousemove', onMove, { passive: true });
  document.addEventListener('mouseleave', onLeave);

  function loop() {
    rafId = requestAnimationFrame(loop);
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
  }
  loop();

  return () => {
    cancelAnimationFrame(rafId);
    document.body.classList.remove('has-custom-cursor');
    window.removeEventListener('mousemove', onMove);
    document.removeEventListener('mouseleave', onLeave);
  };
}

// ==========================================================================
// BOOTSTRAP APPLICATION
// ==========================================================================
function bootstrap() {
  const adminCfg = getAdminOverrides();
  applySafeAdminTextOverrides(adminCfg);
  renderProjects(PROJECTS_CATALOG);
  createIcons({ icons });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const scrollCtrl = initSmoothScroll();
  const disposeHero = initHeroNeuralSphere(document.getElementById('heroCanvas'));
  const disposeViz = initNetworkVisualization(document.getElementById('networkCanvas'));
  const cleanupAnim = initAnimations();
  const cleanupModal = setupProjectModal(PROJECTS_CATALOG);
  const cleanupNav = setupNavigation(scrollCtrl);
  const contactEmail = adminCfg?.contact?.email || 'gowthambk2006@gmail.com';
  const cleanupForm = setupContactForm(contactEmail);
  const cleanupCursor = setupCustomCursor();

  const onUnload = () => {
    disposeHero();
    disposeViz();
    cleanupAnim();
    cleanupModal();
    cleanupNav();
    cleanupForm();
    cleanupCursor();
    scrollCtrl.destroy();
  };
  window.addEventListener('pagehide', onUnload, { once: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
