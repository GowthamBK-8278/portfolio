// ===== ADMIN LIVE SYNC / CONFIG OVERRIDES =====
const ADMIN_CFG = (function readAdminConfig() {
  try {
    const raw = localStorage.getItem('portfolio_admin_data_v1');
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return window.PORTFOLIO_CONFIG || null;
})();

function escHtml(str) {
  return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escAttr(str) {
  return escHtml(str).replace(/"/g, '&quot;');
}

function setSectionHeader(secSelector, tagText, prefixText, accentText) {
  const sec = document.querySelector(secSelector);
  if (!sec) return;
  const tagEl = sec.querySelector('.section-tag');
  const titleEl = sec.querySelector('.section-title');
  if (tagEl && tagText) tagEl.textContent = tagText;
  if (titleEl && (prefixText !== undefined || accentText)) {
    titleEl.innerHTML = `${escHtml(prefixText ?? '')}<span class="gradient-text">${escHtml(accentText || '')}</span>`;
  }
}

(function applyAdminOverrides() {
  if (!ADMIN_CFG) return;
  const { site, hero, about, skills, projects, projectsMeta, certificates, certsMeta, contact } = ADMIN_CFG;

  if (site) {
    if (site.pageTitle) document.title = site.pageTitle;
    if (site.logoText) {
      const navLogo = document.querySelector('.nav-logo');
      const footerLogo = document.querySelector('.footer-logo');
      if (navLogo) navLogo.innerHTML = `${escHtml(site.logoText)}<span class="dot"></span>`;
      if (footerLogo) footerLogo.innerHTML = `${escHtml(site.logoText)}<span class="dot">.</span>`;
      const avInit = document.getElementById('avatarInitial');
      if (avInit) avInit.textContent = site.logoText;
    }
    if (Array.isArray(site.navLabels) && site.navLabels.length === 6) {
      document.querySelectorAll('#navLinks .nav-link').forEach((link, idx) => {
        if (site.navLabels[idx]) link.textContent = site.navLabels[idx];
      });
    }
    if (site.footerText) {
      const fp = document.querySelector('.footer-inner p');
      if (fp) fp.textContent = site.footerText;
    }
  }

  if (hero) {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && (hero.greetingPrefix !== undefined || hero.name)) {
      heroTitle.innerHTML = `${escHtml(hero.greetingPrefix ?? "Hi, I'm ")}<span class="gradient-text">${escHtml(hero.name || 'Gowtham.B')}</span>`;
    }
    const staticText = document.querySelector('.hero-subtitle .static-text');
    if (staticText && hero.typingStatic !== undefined) staticText.textContent = hero.typingStatic;
    const descEl = document.querySelector('.hero-desc');
    if (descEl && hero.desc) descEl.textContent = hero.desc;
    const primaryBtn = document.querySelector('.hero-btns .btn-primary');
    if (primaryBtn && hero.primaryBtnText) primaryBtn.textContent = hero.primaryBtnText;
    const secondaryBtn = document.querySelector('.hero-btns .btn-outline');
    if (secondaryBtn && hero.secondaryBtnText) secondaryBtn.textContent = hero.secondaryBtnText;
    const resumeBtn = document.getElementById('resumeNavBtn');
    if (resumeBtn) {
      if (hero.resumePath) resumeBtn.setAttribute('href', hero.resumePath);
      const rSpan = resumeBtn.querySelector('span');
      if (rSpan && hero.resumeBtnText) rSpan.textContent = hero.resumeBtnText;
    }
    const shuffleSpan = document.querySelector('#shuffleThemeBtn span');
    if (shuffleSpan && hero.shuffleBtnText) shuffleSpan.textContent = hero.shuffleBtnText;
    const profileImg = document.querySelector('.profile-cutout-img');
    if (profileImg && hero.profileImage) profileImg.src = hero.profileImage;
    if (Array.isArray(hero.floatingCards)) {
      const fCards = document.querySelectorAll('.hero-avatar-wrap .floating-card');
      hero.floatingCards.forEach((fc, idx) => {
        if (fCards[idx] && fc) {
          fCards[idx].innerHTML = `<i class="${escAttr(fc.icon || 'fas fa-star')}"></i> ${escHtml(fc.text || '')}`;
        }
      });
    }
  }

  if (about) {
    setSectionHeader('#about', about.sectionTag, about.sectionTitlePrefix, about.sectionTitleAccent);
    const aboutCards = document.querySelectorAll('.about-card');
    const cardCfg = [
      { title: about.eduTitle, icon: about.eduIcon, text: about.education },
      { title: about.goalTitle, icon: about.goalIcon, text: about.goal },
      { title: about.interestsTitle, icon: about.interestsIcon, text: about.interests }
    ];
    cardCfg.forEach((cfg, idx) => {
      const card = aboutCards[idx];
      if (!card) return;
      const iconEl = card.querySelector('.about-icon-wrap i');
      const h3El = card.querySelector('h3');
      const pEl = card.querySelector('p');
      if (iconEl && cfg.icon) iconEl.className = cfg.icon;
      if (h3El && cfg.title) h3El.textContent = cfg.title;
      if (pEl && cfg.text) pEl.textContent = cfg.text;
    });
    const bioPs = document.querySelectorAll('.about-text-box p');
    if (bioPs[0] && about.p1) bioPs[0].textContent = about.p1;
    if (bioPs[1] && about.p2) bioPs[1].textContent = about.p2;
    if (bioPs[2] && about.p3) bioPs[2].textContent = about.p3;
  }

  if (skills) {
    setSectionHeader('#skills', skills.sectionTag, skills.sectionTitlePrefix, skills.sectionTitleAccent);
    const catTitles = document.querySelectorAll('#skills .category-title');
    if (catTitles[0] && skills.langTitle) catTitles[0].innerHTML = `<i class="fas fa-code"></i> ${escHtml(skills.langTitle)}`;
    if (catTitles[1] && skills.toolsTitle) catTitles[1].innerHTML = `<i class="fas fa-tools"></i> ${escHtml(skills.toolsTitle)}`;
    if (catTitles[2] && skills.libsTitle) catTitles[2].innerHTML = `<i class="fas fa-layer-group"></i> ${escHtml(skills.libsTitle)}`;

    const langGrid = document.querySelector('.circular-skills-grid');
    if (langGrid && Array.isArray(skills.languages)) {
      langGrid.innerHTML = skills.languages.map(l => `
        <div class="circular-skill-card" style="--accent-clr:${escAttr(l.color)}; --percent:${Number(l.percent) || 0}">
          <div class="skill-gauge">
            <svg><circle cx="50" cy="50" r="40"></circle><circle cx="50" cy="50" r="40" class="gauge-fill"></circle></svg>
            <div class="gauge-value">${Number(l.percent) || 0}%</div>
          </div>
          <div class="skill-meta"><h4>${escHtml(l.name)}</h4><span class="skill-level">${escHtml(l.level)}</span></div>
        </div>
      `).join('');
    }
    const toolGrids = document.querySelectorAll('.interactive-tools-grid');
    if (toolGrids[0] && Array.isArray(skills.tools)) {
      toolGrids[0].innerHTML = skills.tools.map(t => `
        <div class="interactive-tool-card" style="--border-clr:${escAttr(t.color)}">
          <i class="${escAttr(t.icon)} tool-icon"></i><h4>${escHtml(t.name)}</h4><p>${escHtml(t.desc)}</p>
        </div>
      `).join('');
    }
    if (toolGrids[1] && Array.isArray(skills.libraries)) {
      toolGrids[1].innerHTML = skills.libraries.map(t => `
        <div class="interactive-tool-card lib-card" style="--border-clr:${escAttr(t.color)}">
          <i class="${escAttr(t.icon)} tool-icon"></i><h4>${escHtml(t.name)}</h4><p>${escHtml(t.desc)}</p>
        </div>
      `).join('');
    }
  }

  if (projectsMeta) {
    setSectionHeader('#projects', projectsMeta.sectionTag, projectsMeta.sectionTitlePrefix, projectsMeta.sectionTitleAccent);
  }

  if (Array.isArray(projects)) {
    const projGrid = document.querySelector('.projects-grid');
    const toggleBtn = document.getElementById('toggleProjectsBtn');
    const codeLabel = (projectsMeta && projectsMeta.codeBtnText) ? projectsMeta.codeBtnText : 'View Code';
    const moreLabel = (projectsMeta && projectsMeta.showMoreText) ? projectsMeta.showMoreText : 'View My Other Projects';
    if (projGrid) {
      projGrid.innerHTML = projects.map(p => {
        const extraClass = p.featured ? '' : ' extra-project is-hidden';
        const bannerInner = p.image
          ? `<img src="${escAttr(p.image)}" alt="${escAttr(p.title)}" class="project-banner-photo" />`
          : `<i class="${escAttr(p.icon || 'fas fa-code')} project-icon"></i>`;
        return `
          <div class="project-card${extraClass}">
            <div class="project-banner ${p.image ? 'project-banner-img' : ''}" style="--c1:${escAttr(p.c1 || '#8B5CF6')};--c2:${escAttr(p.c2 || '#38BDF8')}">
              ${bannerInner}
              <div class="project-overlay"><div class="project-overlay-icon"><i class="${escAttr(p.icon || 'fas fa-code')}"></i></div><span>${escHtml(p.subtitle)}</span></div>
            </div>
            <div class="project-body">
              <div class="project-tags">${(p.tags || []).map(tag => `<span class="tag">${escHtml(tag)}</span>`).join('')}</div>
              <h3>${escHtml(p.title)}</h3>
              <p>${escHtml(p.desc)}</p>
              <div class="project-footer"><a href="${escAttr(p.url)}" target="_blank" class="project-link"><i class="fab fa-github"></i> ${escHtml(codeLabel)}</a></div>
            </div>
          </div>
        `;
      }).join('');
      const extraCount = projects.filter(p => !p.featured).length;
      if (toggleBtn) {
        toggleBtn.style.display = extraCount > 0 ? 'inline-flex' : 'none';
        toggleBtn.innerHTML = `<i class="fas fa-layer-group"></i> ${escHtml(moreLabel)} (${extraCount}) <i class="fas fa-chevron-down toggle-arrow"></i>`;
      }
    }
  }

  if (certsMeta) {
    setSectionHeader('#certificates', certsMeta.sectionTag, certsMeta.sectionTitlePrefix, certsMeta.sectionTitleAccent);
  }

  if (Array.isArray(certificates)) {
    const certGrid = document.querySelector('.cert-grid');
    if (certGrid) {
      certGrid.innerHTML = certificates.map(c => `
        <div class="cert-card" onclick="openLightbox('${escAttr(c.image).replace(/'/g, "\\'")}')">
          <div class="cert-badge" style="--cb:${escAttr(c.color || '#8B5CF6')};--ct:#fff"><i class="${escAttr(c.icon || 'fas fa-award')}"></i></div>
          <div class="cert-body">
            <h4>${escHtml(c.title)}</h4>
            <p>${escHtml(c.issuer)}</p>
            <span class="cert-issuer"><i class="far fa-calendar-alt"></i> ${escHtml(c.date)}</span>
          </div>
        </div>
      `).join('');
    }
    const certSub = document.querySelector('#certificates .section-sub');
    if (certSub) {
      const tpl = (certsMeta && certsMeta.subtitleTemplate)
        ? certsMeta.subtitleTemplate
        : '{count} authentic achievements earned through learning, internships & hackathons (Click to view)';
      certSub.textContent = tpl.replace('{count}', String(certificates.length));
    }
  }

  if (contact) {
    setSectionHeader('#contact', contact.sectionTag, contact.sectionTitlePrefix, contact.sectionTitleAccent);
    const contactSubEl = document.querySelector('#contact .section-sub');
    if (contactSubEl && contact.sectionSub) contactSubEl.textContent = contact.sectionSub;
    const contactH3 = document.querySelector('.contact-info h3');
    if (contactH3 && contact.heading) contactH3.textContent = contact.heading;
    const contactP = document.querySelector('.contact-info p');
    if (contactP && contact.intro) contactP.textContent = contact.intro;

    if (contact.email) {
      const emailCard = document.getElementById('contactEmailCard');
      const emailDisp = document.getElementById('contactEmailDisplay');
      if (emailCard) emailCard.href = `mailto:${contact.email}`;
      if (emailDisp) emailDisp.textContent = contact.email;
    }
    if (contact.phone) {
      const phoneCard = document.querySelector('.contact-card.phone');
      const phoneVal = phoneCard && phoneCard.querySelector('.cc-val');
      if (phoneCard) phoneCard.href = `tel:${contact.phone.replace(/[^+\d]/g, '')}`;
      if (phoneVal) phoneVal.textContent = contact.phone;
    }
    if (contact.githubUrl) {
      document.querySelectorAll('a[href*="github.com"]').forEach(a => { a.href = contact.githubUrl; });
    }
    if (contact.githubHandle) {
      const ghVal = document.querySelector('.contact-card.github .cc-val');
      if (ghVal) ghVal.textContent = contact.githubHandle;
    }
    if (contact.linkedinUrl) {
      document.querySelectorAll('a[href*="linkedin.com"]').forEach(a => { a.href = contact.linkedinUrl; });
    }
    if (contact.linkedinName) {
      const liVal = document.querySelector('.contact-card.linkedin .cc-val');
      if (liVal) liVal.textContent = contact.linkedinName;
    }
    const eqSelect = document.getElementById('enquiryType');
    if (eqSelect && Array.isArray(contact.enquiryTypes) && contact.enquiryTypes.length) {
      eqSelect.innerHTML = contact.enquiryTypes.map(t => `<option value="${escAttr(t)}">${escHtml(t)}</option>`).join('');
    }
    const sendBtn = document.getElementById('sendBtn');
    if (sendBtn && contact.submitBtnText) {
      sendBtn.innerHTML = `<i class="fas fa-paper-plane"></i> ${escHtml(contact.submitBtnText)}`;
    }
  }
})();

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  highlightNavLink();
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== ACTIVE NAV LINK =====
function highlightNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    const top = sec.offsetTop, height = sec.offsetHeight, id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + height);
  });
}

// ===== TYPING EFFECT =====
const words = (ADMIN_CFG && ADMIN_CFG.hero && Array.isArray(ADMIN_CFG.hero.roles) && ADMIN_CFG.hero.roles.length)
  ? ADMIN_CFG.hero.roles
  : ['Data Analyst', 'Data Scientist', 'AI Enthusiast', 'Problem Solver'];
let wi = 0, ci = 0, deleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  const word = words[wi];
  typingEl.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
  if (!deleting && ci > word.length) { deleting = true; setTimeout(type, 1500); return; }
  if (deleting && ci < 0) { deleting = false; wi = (wi + 1) % words.length; ci = 0; }
  setTimeout(type, deleting ? 60 : 100);
}
type();

// ===== PERMANENT 3D DESIGN PRESETS =====
const DESIGN_PRESETS = [
  {
    name: 'Velvet Nebula',
    shape: 'dodecahedron',
    primary: '#A855F7',
    primaryLight: '#C084FC',
    accent: '#2DD4BF',
    accent2: '#F43F5E',
    dark: '#090612',
    dark2: '#120C24',
    cardBg: 'rgba(20, 14, 38, 0.72)',
    cardBorder: 'rgba(168, 85, 247, 0.28)',
    glowPrimary: 'rgba(168, 85, 247, 0.36)',
    glowAccent: 'rgba(45, 212, 191, 0.22)'
  },
  {
    name: 'Emerald Lattice',
    shape: 'tesseract',
    primary: '#10B981',
    primaryLight: '#34D399',
    accent: '#22D3EE',
    accent2: '#84CC16',
    dark: '#050D0B',
    dark2: '#091915',
    cardBg: 'rgba(10, 28, 22, 0.72)',
    cardBorder: 'rgba(16, 185, 129, 0.28)',
    glowPrimary: 'rgba(16, 185, 129, 0.36)',
    glowAccent: 'rgba(34, 211, 238, 0.22)'
  },
  {
    name: 'Quantum Ocean',
    shape: 'helix',
    primary: '#06B6D4',
    primaryLight: '#67E8F9',
    accent: '#3B82F6',
    accent2: '#14B8A6',
    dark: '#040C14',
    dark2: '#081726',
    cardBg: 'rgba(10, 26, 44, 0.74)',
    cardBorder: 'rgba(6, 182, 212, 0.28)',
    glowPrimary: 'rgba(6, 182, 212, 0.36)',
    glowAccent: 'rgba(59, 130, 246, 0.22)'
  }
];

function applyCssTheme(preset) {
  const root = document.documentElement.style;
  root.setProperty('--primary', preset.primary);
  root.setProperty('--primary-light', preset.primaryLight);
  root.setProperty('--accent', preset.accent);
  root.setProperty('--accent2', preset.accent2);
  root.setProperty('--dark', preset.dark);
  root.setProperty('--dark2', preset.dark2);
  root.setProperty('--card-bg', preset.cardBg);
  root.setProperty('--card-border', preset.cardBorder);
  root.setProperty('--gradient', `linear-gradient(135deg, ${preset.primary}, ${preset.accent})`);
  root.setProperty('--gradient2', `linear-gradient(135deg, ${preset.accent2}, ${preset.accent})`);
  root.setProperty('--glow-primary', preset.glowPrimary);
  root.setProperty('--glow-accent', preset.glowAccent);

  const prefix = (ADMIN_CFG && ADMIN_CFG.hero && ADMIN_CFG.hero.badgePrefix)
    ? ADMIN_CFG.hero.badgePrefix
    : 'Welcome to my Portfolio';
  const badge = document.getElementById('themeBadge');
  if (badge) {
    badge.innerHTML = `<span class="theme-dot"></span> ${escHtml(prefix)} • ${preset.name}`;
  }
}

// ===== THREE.JS RANDOMIZED GENERATIVE 3D ENGINE =====
(function initGenerativeThreeScene() {
  const canvas = document.getElementById('threeCanvas');
  let currentIndex = Math.floor(Math.random() * DESIGN_PRESETS.length);
  if (ADMIN_CFG && ADMIN_CFG.hero && ADMIN_CFG.hero.defaultTheme && ADMIN_CFG.hero.defaultTheme !== 'random') {
    const foundIdx = DESIGN_PRESETS.findIndex(p => p.name === ADMIN_CFG.hero.defaultTheme);
    if (foundIdx !== -1) currentIndex = foundIdx;
  }
  let activePreset = DESIGN_PRESETS[currentIndex];
  applyCssTheme(activePreset);

  if (!canvas) return;

  function initFallback2D() {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let particles = [];
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.6,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        a: Math.random() * 0.5 + 0.15
      });
    }
    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) {
          p.x = Math.random() * canvas.width;
          p.y = Math.random() * canvas.height;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = idx % 2 === 0 ? activePreset.primary : activePreset.accent;
        ctx.globalAlpha = p.a;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(loop);
    }
    loop();
  }

  if (typeof THREE === 'undefined') {
    initFallback2D();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    initFallback2D();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 12);

  // Dynamic Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
  scene.add(ambientLight);

  const lightPrimary = new THREE.PointLight(activePreset.primary, 2.8, 30);
  lightPrimary.position.set(4, 4, 6);
  scene.add(lightPrimary);

  const lightAccent = new THREE.PointLight(activePreset.accent, 2.6, 30);
  lightAccent.position.set(-5, -3, 5);
  scene.add(lightAccent);

  const lightSecondary = new THREE.PointLight(activePreset.accent2, 2.0, 26);
  lightSecondary.position.set(0, 5, -4);
  scene.add(lightSecondary);

  // Centerpiece Sculpture Group
  const sculptureGroup = new THREE.Group();
  scene.add(sculptureGroup);

  let dynamicParts = [];

  function disposeGroup(group) {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (Array.isArray(child.material)) child.material.forEach(m => m.dispose());
        else child.material.dispose();
      }
      if (child.children && child.children.length > 0) disposeGroup(child);
    }
  }

  function buildSculpture(preset) {
    disposeGroup(sculptureGroup);
    dynamicParts = [];

    const cPrimary = new THREE.Color(preset.primary);
    const cAccent = new THREE.Color(preset.accent);
    const cAccent2 = new THREE.Color(preset.accent2);

    const glassMat = new THREE.MeshStandardMaterial({
      color: cPrimary,
      emissive: cPrimary,
      emissiveIntensity: 0.35,
      metalness: 0.65,
      roughness: 0.2,
      transparent: true,
      opacity: 0.82
    });
    const wireAccentMat = new THREE.MeshBasicMaterial({
      color: cAccent,
      wireframe: true,
      transparent: true,
      opacity: 0.55
    });
    const wireAltMat = new THREE.MeshBasicMaterial({
      color: cAccent2,
      wireframe: true,
      transparent: true,
      opacity: 0.42
    });

    if (preset.shape === 'helix') {
      const helixGroup = new THREE.Group();
      const sphereGeo = new THREE.SphereGeometry(0.16, 12, 12);
      const barMat = new THREE.LineBasicMaterial({ color: cAccent2, transparent: true, opacity: 0.45 });
      for (let i = 0; i < 24; i++) {
        const t = (i / 24) * Math.PI * 4;
        const y = (i - 12) * 0.24;
        const r = 1.65;
        const p1 = new THREE.Vector3(Math.cos(t) * r, y, Math.sin(t) * r);
        const p2 = new THREE.Vector3(Math.cos(t + Math.PI) * r, y, Math.sin(t + Math.PI) * r);

        const s1 = new THREE.Mesh(sphereGeo, glassMat);
        s1.position.copy(p1);
        const s2 = new THREE.Mesh(sphereGeo, wireAccentMat);
        s2.position.copy(p2);
        const lineGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
        const line = new THREE.Line(lineGeo, barMat);
        helixGroup.add(s1, s2, line);
      }
      const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.035, 12, 72), wireAccentMat);
      orbitRing.rotation.x = Math.PI * 0.38;
      sculptureGroup.add(helixGroup, orbitRing);
      dynamicParts.push(
        { mesh: helixGroup, rx: 0.002, ry: 0.012, rz: 0.003 },
        { mesh: orbitRing, rx: 0.004, ry: -0.005, rz: 0.007 }
      );
    } else if (preset.shape === 'tesseract') {
      const c1 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), glassMat);
      const c2 = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.5, 2.5), wireAccentMat);
      const c3 = new THREE.Mesh(new THREE.BoxGeometry(3.6, 3.6, 3.6), wireAltMat);
      sculptureGroup.add(c1, c2, c3);
      dynamicParts.push(
        { mesh: c1, rx: 0.009, ry: 0.011, rz: 0.005 },
        { mesh: c2, rx: -0.006, ry: 0.008, rz: -0.004 },
        { mesh: c3, rx: 0.004, ry: -0.005, rz: 0.003 }
      );
    } else {
      const d1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.55, 0), glassMat);
      const d2 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.55, 1), wireAccentMat);
      const d3 = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.045, 12, 72), wireAltMat);
      d3.rotation.x = Math.PI * 0.28;
      sculptureGroup.add(d1, d2, d3);
      dynamicParts.push(
        { mesh: d1, rx: 0.007, ry: 0.009, rz: 0.003 },
        { mesh: d2, rx: -0.004, ry: -0.006, rz: 0.005 },
        { mesh: d3, rx: 0.006, ry: 0.004, rz: -0.007 }
      );
    }
  }

  // ===== 3D PARTICLE CLOUD & FLOATING CRYSTALS =====
  const particleCount = 1000;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const particleSeeds = [];

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    const radius = 3.0 + Math.random() * 14;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
    positions[i3 + 2] = radius * Math.cos(phi) - 2;

    particleSeeds.push(Math.random());
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.075,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const particleCloud = new THREE.Points(particleGeo, particleMat);
  scene.add(particleCloud);

  // Floating 3D Geometric Crystals
  const crystals = [];
  const crystalGeo = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.28, 0));
  for (let i = 0; i < 16; i++) {
    const cMat = new THREE.LineBasicMaterial({
      color: i % 2 === 0 ? activePreset.primary : activePreset.accent,
      transparent: true,
      opacity: 0.45
    });
    const crystal = new THREE.LineSegments(crystalGeo, cMat);
    const angle = Math.random() * Math.PI * 2;
    const dist = 4.8 + Math.random() * 6.5;
    crystal.position.set(
      Math.cos(angle) * dist,
      (Math.random() - 0.5) * 7.5,
      (Math.random() - 0.5) * 5.0 - 1.5
    );
    scene.add(crystal);
    crystals.push({
      mesh: crystal,
      mat: cMat,
      baseY: crystal.position.y,
      rx: (Math.random() - 0.5) * 0.02,
      ry: (Math.random() - 0.5) * 0.02,
      phase: Math.random() * Math.PI * 2,
      speed: 0.7 + Math.random() * 0.9
    });
  }

  function updateParticleAndCrystalColors(preset) {
    const c1 = new THREE.Color(preset.primary);
    const c2 = new THREE.Color(preset.accent);
    const c3 = new THREE.Color(preset.accent2);

    const colAttr = particleGeo.getAttribute('color');
    for (let i = 0; i < particleCount; i++) {
      const s = particleSeeds[i];
      const chosen = s < 0.45 ? c1 : (s < 0.8 ? c2 : c3);
      colAttr.setXYZ(i, chosen.r, chosen.g, chosen.b);
    }
    colAttr.needsUpdate = true;

    crystals.forEach((cr, idx) => {
      cr.mat.color.set(idx % 3 === 0 ? preset.primary : (idx % 3 === 1 ? preset.accent : preset.accent2));
    });

    lightPrimary.color.set(preset.primary);
    lightAccent.color.set(preset.accent);
    lightSecondary.color.set(preset.accent2);
  }

  // Expanding Pulse Ring on Click / Theme Shuffle
  const pulseRings = [];
  function spawnPulseRing(colorHex) {
    const geo = new THREE.TorusGeometry(1.1, 0.045, 12, 64);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex),
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(sculptureGroup.position);
    mesh.rotation.copy(sculptureGroup.rotation);
    scene.add(mesh);
    pulseRings.push({ mesh, geo, mat, scale: 1 });
  }

  // Build initial random design
  buildSculpture(activePreset);
  updateParticleAndCrystalColors(activePreset);

  // ===== INTERACTION STATE =====
  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let burstEnergy = 0;
  let hoverEnergy = 0;

  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  window.addEventListener('click', (e) => {
    if (e.target && e.target.closest && e.target.closest('#shuffleThemeBtn')) return;
    burstEnergy = 0.9;
    spawnPulseRing(activePreset.accent);
  });

  const shuffleBtn = document.getElementById('shuffleThemeBtn');
  if (shuffleBtn) {
    shuffleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      shuffleBtn.classList.remove('spinning');
      void shuffleBtn.offsetWidth;
      shuffleBtn.classList.add('spinning');

      currentIndex = (currentIndex + 1) % DESIGN_PRESETS.length;
      activePreset = DESIGN_PRESETS[currentIndex];
      applyCssTheme(activePreset);
      buildSculpture(activePreset);
      updateParticleAndCrystalColors(activePreset);

      burstEnergy = 1.35;
      spawnPulseRing(activePreset.primary);
      setTimeout(() => spawnPulseRing(activePreset.accent), 110);
    });
  }

  document.querySelectorAll('.btn, .project-card, .cert-card, .circular-skill-card, .about-card').forEach(el => {
    el.addEventListener('mouseenter', () => { hoverEnergy = 0.4; });
  });

  function updateLayoutTarget() {
    return window.innerWidth > 900 ? 2.65 : 0;
  }
  let baseOffsetX = updateLayoutTarget();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    baseOffsetX = updateLayoutTarget();
  });

  // ===== ANIMATION LOOP =====
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();
    burstEnergy *= 0.94;
    hoverEnergy *= 0.92;
    const totalEnergy = burstEnergy + hoverEnergy;
    const speedBoost = 1 + totalEnergy * 3.0;

    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
    const scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

    const targetX = baseOffsetX * (1 - scrollProgress * 0.85) + mouseX * 0.45;
    const targetY = -mouseY * 0.35 + Math.sin(elapsed * 0.85) * 0.16;
    const targetZ = -scrollProgress * 2.8 + burstEnergy * 0.4;

    sculptureGroup.position.x += (targetX - sculptureGroup.position.x) * 0.06;
    sculptureGroup.position.y += (targetY - sculptureGroup.position.y) * 0.06;
    sculptureGroup.position.z += (targetZ - sculptureGroup.position.z) * 0.06;

    const scalePulse = 1 + Math.sin(elapsed * 2.2) * 0.03 + totalEnergy * 0.12;
    sculptureGroup.scale.setScalar(scalePulse);
    sculptureGroup.rotation.y = mouseX * 0.38 + scrollProgress * 0.75;
    sculptureGroup.rotation.x = mouseY * 0.25;

    dynamicParts.forEach(part => {
      part.mesh.rotation.x += part.rx * speedBoost;
      part.mesh.rotation.y += part.ry * speedBoost;
      part.mesh.rotation.z += part.rz * speedBoost;
    });

    crystals.forEach(cr => {
      cr.mesh.rotation.x += cr.rx * speedBoost;
      cr.mesh.rotation.y += cr.ry * speedBoost;
      cr.mesh.position.y = cr.baseY + Math.sin(elapsed * cr.speed + cr.phase) * 0.35;
    });

    for (let i = pulseRings.length - 1; i >= 0; i--) {
      const pr = pulseRings[i];
      pr.scale += 0.13;
      pr.mesh.scale.setScalar(pr.scale);
      pr.mesh.rotation.z += 0.05;
      pr.mat.opacity -= 0.028;
      if (pr.mat.opacity <= 0.02) {
        scene.remove(pr.mesh);
        pr.geo.dispose();
        pr.mat.dispose();
        pulseRings.splice(i, 1);
      }
    }

    particleCloud.rotation.y = elapsed * 0.045 + mouseX * 0.15;
    particleCloud.rotation.x = mouseY * 0.1 + scrollProgress * 0.35;
    particleMat.size = 0.075 + totalEnergy * 0.04;

    renderer.render(scene, camera);
  }

  animate();
})();

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      setTimeout(() => {
        entry.target.style.transitionDelay = '0s';
      }, 650);
      entry.target.querySelectorAll('.circular-skill-card').forEach(card => {
        const match = card.getAttribute('style').match(/--percent:(\d+)/);
        if (!match) return;
        const percent = match[1];
        const circleFill = card.querySelector('.gauge-fill');
        const offset = 251.2 - (251.2 * percent) / 100;
        circleFill.style.strokeDashoffset = offset;
      });
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.about-card, .project-card, .cert-card, .skills-group, .about-text-box, .contact-wrap').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.35s ease, box-shadow 0.3s ease, border-color 0.3s ease';
  observer.observe(el);
});

// ===== 3D CARD TILT & SPOTLIGHT GLARE =====
document.querySelectorAll('.about-card, .project-card, .cert-card, .circular-skill-card, .interactive-tool-card').forEach(card => {
  const isSkillTile = card.classList.contains('circular-skill-card') || card.classList.contains('interactive-tool-card');
  const tiltPower = isSkillTile ? 14 : 9;
  const liftY = isSkillTile ? -8 : -6;

  card.addEventListener('mouseenter', () => {
    card.style.transitionDelay = '0s';
  });
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -tiltPower;
    const ry = ((x / rect.width) - 0.5) * tiltPower;
    card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(${liftY}px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
  });
});

// Stagger children
document.querySelectorAll('.projects-grid, .cert-grid, .about-grid, .circular-skills-grid, .interactive-tools-grid').forEach(grid => {
  [...grid.children].forEach((child, i) => {
    child.style.transitionDelay = `${i * 0.08}s`;
  });
});

// ===== VIEW OTHER PROJECTS TOGGLE =====
const toggleProjectsBtn = document.getElementById('toggleProjectsBtn');
if (toggleProjectsBtn) {
  let showingAllProjects = false;
  const extraProjects = document.querySelectorAll('.extra-project');

  const moreTxt = (ADMIN_CFG && ADMIN_CFG.projectsMeta && ADMIN_CFG.projectsMeta.showMoreText) ? ADMIN_CFG.projectsMeta.showMoreText : 'View My Other Projects';
  const lessTxt = (ADMIN_CFG && ADMIN_CFG.projectsMeta && ADMIN_CFG.projectsMeta.showLessText) ? ADMIN_CFG.projectsMeta.showLessText : 'Show Fewer Projects';

  toggleProjectsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    showingAllProjects = !showingAllProjects;
    toggleProjectsBtn.setAttribute('aria-expanded', String(showingAllProjects));

    if (showingAllProjects) {
      extraProjects.forEach((card, idx) => {
        card.classList.remove('is-hidden', 'reveal-pop');
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        card.style.transitionDelay = '0s';
        card.style.animationDelay = `${idx * 0.06}s`;
        void card.offsetWidth;
        card.classList.add('reveal-pop');
      });
      toggleProjectsBtn.innerHTML = `<i class="fas fa-chevron-up toggle-arrow"></i> ${escHtml(lessTxt)}`;
    } else {
      extraProjects.forEach((card) => {
        card.classList.remove('reveal-pop');
        card.classList.add('is-hidden');
      });
      toggleProjectsBtn.innerHTML = `<i class="fas fa-layer-group"></i> ${escHtml(moreTxt)} (${extraProjects.length}) <i class="fas fa-chevron-down toggle-arrow"></i>`;
      const projectsSec = document.getElementById('projects');
      if (projectsSec) projectsSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

// ===== CONTACT / ENQUIRY FORM — FormSubmit.co + Admin Inbox =====
const CONTACT_EMAIL = (ADMIN_CFG && ADMIN_CFG.contact && ADMIN_CFG.contact.email) ? ADMIN_CFG.contact.email : 'gowthambk2006@gmail.com';
const ENQUIRIES_STORAGE_KEY = 'portfolio_enquiries_v1';

function saveEnquiryToLocalInbox(data) {
  try {
    const existing = JSON.parse(localStorage.getItem(ENQUIRIES_STORAGE_KEY) || '[]');
    existing.unshift({
      id: Date.now(),
      name: data.name || '',
      email: data.email || '',
      phone: data.phone || '',
      enquiryType: data.enquiry_type || 'General Enquiry',
      message: data.message || '',
      createdAt: new Date().toISOString(),
      status: 'new'
    });
    localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(existing));
  } catch (err) {}
}

document.getElementById('contactForm').addEventListener('submit', async function(e) {
  const formData = new FormData(this);
  const data = Object.fromEntries(formData.entries());
  saveEnquiryToLocalInbox(data);

  if (window.location.protocol === 'file:') {
    this.action = `https://formsubmit.co/${CONTACT_EMAIL}`;
    this.method = 'POST';

    if (!this.querySelector('input[name="_captcha"]')) {
      const captchaInput = document.createElement('input');
      captchaInput.type = 'hidden';
      captchaInput.name = '_captcha';
      captchaInput.value = 'false';
      this.appendChild(captchaInput);
    }
    if (!this.querySelector('input[name="_subject"]')) {
      const subjectInput = document.createElement('input');
      subjectInput.type = 'hidden';
      subjectInput.name = '_subject';
      subjectInput.value = `Portfolio Enquiry: ${data.enquiry_type || 'General'} from ${data.name || 'Visitor'}`;
      this.appendChild(subjectInput);
    }

    return;
  }

  e.preventDefault();
  const btn = document.getElementById('sendBtn');
  const success = document.getElementById('formSuccess');
  const error = document.getElementById('formError');
  const mailtoLink = document.getElementById('mailtoFallbackLink');

  if (mailtoLink) {
    const subject = encodeURIComponent(`[Portfolio Enquiry - ${data.enquiry_type || 'General'}] from ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || 'N/A'}\nEnquiry Type: ${data.enquiry_type || 'General'}\n\nMessage:\n${data.message}`
    );
    mailtoLink.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;
  success.classList.remove('show');
  error && error.classList.remove('show');

  data['_captcha'] = 'false';
  data['_subject'] = `Portfolio Enquiry: ${data.enquiry_type || 'General'} from ${data.name || 'Visitor'}`;

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(data)
    });

    const rawText = await res.text();
    let result = {};
    try { result = JSON.parse(rawText); } catch (_) {}

    if (res.ok && (result.success === 'true' || result.success === true)) {
      const btnTxt = (ADMIN_CFG && ADMIN_CFG.contact && ADMIN_CFG.contact.submitBtnText) ? ADMIN_CFG.contact.submitBtnText : 'Send Enquiry';
      btn.innerHTML = `<i class="fas fa-paper-plane"></i> ${escHtml(btnTxt)}`;
      btn.disabled = false;
      success.classList.add('show');
      this.reset();
      setTimeout(() => success.classList.remove('show'), 5000);
    } else {
      throw new Error(result.message || `FormSubmit returned status ${res.status}`);
    }
  } catch (err) {
    console.error('Enquiry send error:', err);
    const btnTxt = (ADMIN_CFG && ADMIN_CFG.contact && ADMIN_CFG.contact.submitBtnText) ? ADMIN_CFG.contact.submitBtnText : 'Send Enquiry';
    btn.innerHTML = `<i class="fas fa-paper-plane"></i> ${escHtml(btnTxt)}`;
    btn.disabled = false;
    if (error) {
      const reason = (err && err.message) ? err.message : 'Network or FormSubmit error';
      const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
      const note = isLocal
        ? `Saved locally in Admin Inbox. FormSubmit email delivery requires live hosting or activation (${reason}).`
        : `Saved locally in Admin Inbox. Email service notice: ${reason}.`;
      const href = mailtoLink ? mailtoLink.href : `mailto:${CONTACT_EMAIL}`;
      error.innerHTML = `<i class="fas fa-info-circle"></i> <span>${escHtml(note)} <a href="${escAttr(href)}" class="mailto-fallback">Open Email App</a></span>`;
      error.classList.add('show');
    }
  }
});

// ===== CERTIFICATE LIGHTBOX =====
const lightbox = document.getElementById('certLightbox');
const lightboxImg = document.getElementById('lightboxImg');

function openLightbox(imgSrc) {
  lightboxImg.src = imgSrc;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = 'auto';
}

// ===== 3D THEME-MATCHED CUSTOM CURSOR =====
(function initCustomCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring || !window.matchMedia('(pointer: fine)').matches) return;

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;
  let visible = false;

  const hoverSelector = 'a, button, [onclick], .project-card, .cert-card, .circular-skill-card, .interactive-tool-card, .about-card, .social-icon, .lightbox-close';

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!visible) {
      ringX = mouseX;
      ringY = mouseY;
      visible = true;
      dot.classList.add('is-visible');
      ring.classList.add('is-visible');
    }
    const target = e.target;
    const isInput = target && target.matches && target.matches('input, textarea');
    dot.classList.toggle('is-hidden', Boolean(isInput));
    ring.classList.toggle('is-hidden', Boolean(isInput));

    const isHover = target && target.closest && Boolean(target.closest(hoverSelector));
    dot.classList.toggle('is-hovering', isHover);
    ring.classList.toggle('is-hovering', isHover);
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    visible = false;
    dot.classList.remove('is-visible');
    ring.classList.remove('is-visible');
  });

  window.addEventListener('mousedown', () => ring.classList.add('is-clicking'));
  window.addEventListener('mouseup', () => ring.classList.remove('is-clicking'));

  function renderCursor() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(renderCursor);
  }
  renderCursor();
})();
