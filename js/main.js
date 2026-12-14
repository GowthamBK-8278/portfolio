(function (global) {
  'use strict';

  const STORAGE_KEY = 'portfolio_admin_data_v1';

  const DEFAULT_DATA = {
    site: {
      pageTitle: 'Gowtham.B | Data Analyst & AI/DS Student',
      logoText: 'GB',
      navLabels: ['Home', 'About', 'Skills', 'Projects', 'Certificates', 'Contact'],
      footerText: 'Designed & Built by Gowtham.B © 2026'
    },
    hero: {
      greetingPrefix: "Hi, I'm ",
      name: 'Gowtham.B',
      badgePrefix: 'Welcome to my Portfolio',
      typingStatic: 'Aspiring ',
      desc: 'B.Tech AI & Data Science • 3rd Year • Passionate about turning data into insights',
      roles: ['Data Analyst', 'Data Scientist', 'AI Enthusiast', 'Problem Solver'],
      primaryBtnText: 'View My Work',
      secondaryBtnText: 'Get In Touch',
      resumeBtnText: 'Resume',
      resumePath: 'assets/Gowtham_B_Resume.pdf',
      profileImage: 'assets/images/profile_prism.png',
      floatingCards: [
        { icon: 'fab fa-python', text: 'Python' },
        { icon: 'fas fa-chart-bar', text: 'Data Science' },
        { icon: 'fas fa-brain', text: 'AI & ML' }
      ]
    },
    about: {
      sectionTag: 'Who I Am',
      sectionTitlePrefix: 'About ',
      sectionTitleAccent: 'Me',
      eduTitle: 'Education',
      eduIcon: 'fas fa-user-graduate',
      education: 'B.Tech in Artificial Intelligence & Data Science – 3rd Year',
      goalTitle: 'Goal',
      goalIcon: 'fas fa-bullseye',
      goal: 'Become a professional Data Analyst & Data Scientist',
      interestsTitle: 'Interests',
      interestsIcon: 'fas fa-flask',
      interests: 'Data Analytics, Machine Learning, AI-powered solutions',
      p1: "Hello, I'm Gowtham, a third-year B.Tech student specializing in Artificial Intelligence and Data Science. I am passionate about leveraging data and technology to solve real-world problems, with a strong interest in the fields of Data Analytics and Data Science.",
      p2: 'I have a solid foundation in programming and web technologies, with proficiency in Python, SQL, HTML, CSS, and JavaScript. My technical expertise extends to data analysis and visualization, where I utilize tools such as Jupyter Notebook, Anaconda Navigator, Microsoft Excel, ChatGPT, Claude, Gemini, and other AI-powered technologies.',
      p3: 'I am experienced with Python libraries such as NumPy, Pandas, and other data science frameworks for data manipulation, analysis, and machine learning. My goal is to build a successful career as a Data Analyst or Data Scientist, contributing to impactful projects and helping organizations make informed decisions through data.'
    },
    skills: {
      sectionTag: 'What I Know',
      sectionTitlePrefix: 'My ',
      sectionTitleAccent: 'Skills',
      langTitle: 'Programming Languages',
      toolsTitle: 'Tools & Platforms',
      libsTitle: 'Libraries & Frameworks',
      languages: [
        { name: 'Python', percent: 90, level: 'Expert', color: '#00E5FF' },
        { name: 'SQL', percent: 78, level: 'Advanced', color: '#7C5CFC' },
        { name: 'HTML', percent: 85, level: 'Expert', color: '#38BDF8' },
        { name: 'CSS', percent: 80, level: 'Advanced', color: '#10B981' },
        { name: 'JavaScript', percent: 75, level: 'Proficient', color: '#F59E0B' }
      ],
      tools: [
        { name: 'Jupyter', desc: 'Data Exploration', icon: 'fas fa-book', color: '#F59E0B' },
        { name: 'Anaconda', desc: 'Environments', icon: 'fas fa-code-branch', color: '#10B981' },
        { name: 'MS Excel', desc: 'Spreadsheet Analysis', icon: 'fas fa-file-excel', color: '#38BDF8' },
        { name: 'ChatGPT', desc: 'AI Productivity', icon: 'fas fa-robot', color: '#F472B6' },
        { name: 'Claude AI', desc: 'Problem Solving', icon: 'fas fa-microchip', color: '#A78BFA' },
        { name: 'Gemini', desc: 'Insight Generation', icon: 'fas fa-gem', color: '#2DD4BF' },
        { name: 'GitHub', desc: 'Collaboration', icon: 'fab fa-github', color: '#94A3B8' },
        { name: 'Visuals', desc: 'Data Presentation', icon: 'fas fa-chart-pie', color: '#00E5FF' }
      ],
      libraries: [
        { name: 'NumPy', desc: 'Scientific Computing', icon: 'fas fa-superscript', color: '#818CF8' },
        { name: 'Pandas', desc: 'Data Wrangling', icon: 'fas fa-table', color: '#00E5FF' },
        { name: 'Matplotlib', desc: 'Data Visualization', icon: 'fas fa-chart-line', color: '#34D399' },
        { name: 'Scikit-learn', desc: 'Machine Learning', icon: 'fas fa-brain', color: '#FB923C' },
        { name: 'Seaborn', desc: 'Statistical Plots', icon: 'fas fa-fire', color: '#2DD4BF' }
      ]
    },
    projectsMeta: {
      sectionTag: "What I've Built",
      sectionTitlePrefix: 'My ',
      sectionTitleAccent: 'Projects',
      codeBtnText: 'View Code',
      showMoreText: 'View My Other Projects'
    },
    projects: [
      {
        title: 'E-mart 🛒',
        subtitle: 'E-commerce Billing App',
        image: 'assets/emart.png',
        tags: ['HTML', 'CSS', 'JavaScript'],
        desc: 'A fully functional e-commerce / superstore billing web application featuring product management, customer records, cart system, invoice generation, and a clean responsive UI.',
        url: 'https://github.com/GowthamBK-8278',
        featured: true
      },
      {
        title: 'HealthGuard AI+ 🏥',
        subtitle: 'AI-Powered Health Platform',
        image: 'assets/healthguard.png',
        tags: ['HTML', 'CSS', 'JavaScript', 'AI'],
        desc: 'An AI-powered clinical health assistant platform featuring symptom analysis, emergency SOS with geolocation, photo diagnostics, and professional-grade medical guidance using AI APIs.',
        url: 'https://github.com/GowthamBK-8278',
        featured: true
      },
      {
        title: 'Health Predictor 🔬',
        subtitle: 'ML Health Risk Predictor',
        image: 'assets/healthpredictor.png',
        tags: ['Python', 'ML', 'Pandas', 'Scikit-learn'],
        desc: 'A machine learning-based health prediction system that analyzes patient data to predict health risks and conditions using classification algorithms, data preprocessing, and model evaluation.',
        url: 'https://github.com/GowthamBK-8278',
        featured: true
      },
      {
        title: 'Web Scraping 🕸️',
        subtitle: 'Automated Data Extraction',
        image: 'assets/web_scraping.png',
        tags: ['Python', 'BeautifulSoup', 'Requests', 'Pandas'],
        desc: 'An automated web scraping pipeline that extracts structured datasets from dynamic websites, cleans raw HTML content, and exports analytics-ready CSV and Excel reports.',
        url: 'https://github.com/GowthamBK-8278',
        featured: false
      },
      {
        title: 'Blood Test Analyzer 🩸',
        subtitle: 'Clinical Lab Report Insights',
        image: 'assets/blood_test_analyzer.png',
        tags: ['Python', 'Pandas', 'Data Analysis', 'Healthcare'],
        desc: 'A diagnostic analysis tool that evaluates complete blood count (CBC) and metabolic biomarkers against clinical reference ranges to flag abnormalities and generate clear health summaries.',
        url: 'https://github.com/GowthamBK-8278',
        featured: false
      },
      {
        title: 'Hackathon Website 🚀',
        subtitle: 'Event & Registration Portal',
        image: 'assets/hackathon_website.png',
        tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
        desc: 'A modern, high-energy hackathon landing and registration platform featuring event schedules, problem tracks, countdown timers, FAQ accordions, and responsive team sign-up flows.',
        url: 'https://github.com/GowthamBK-8278',
        featured: false
      },
      {
        title: 'Placement Management 💼',
        subtitle: 'Campus Recruitment System',
        image: 'assets/placement_management.png',
        tags: ['HTML', 'CSS', 'JavaScript', 'SQL'],
        desc: 'A centralized campus placement portal for managing student profiles, eligibility filtering, company drives, interview schedules, and placement analytics dashboards.',
        url: 'https://github.com/GowthamBK-8278',
        featured: false
      },
      {
        title: 'Personal Portfolio ✨',
        subtitle: 'Interactive 3D Web Showcase',
        image: 'assets/personal_portfolio.png',
        tags: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
        desc: 'An interactive 3D developer portfolio powered by Three.js featuring generative geometries, dynamic animations, circular skill gauges, and a certificate lightbox.',
        url: 'https://github.com/GowthamBK-8278',
        featured: false
      },
      {
        title: 'Urban Health Care Dengue Prediction 🦟',
        subtitle: 'Epidemic Risk Forecasting',
        image: 'assets/dengue_prediction.png',
        tags: ['Python', 'Scikit-learn', 'Pandas', 'ML'],
        desc: 'A predictive analytics and machine learning model that forecasts urban dengue outbreaks using climate, rainfall, humidity, and historical public health data to aid early intervention.',
        url: 'https://github.com/GowthamBK-8278',
        featured: false
      }
    ],
    certificates: [
      { title: 'Data Analytics Webinar', issuer: 'Brand Monk Academy • NSDC', date: 'Nov 11, 2026', image: 'certs/brandmonk_data_analytics.jpg', icon: 'fas fa-chart-pie', color: '#EC4899' },
      { title: 'HACKDAY 1.0', issuer: 'DECODEP × GO.HUB × Unstop', date: 'Sep 20, 2026', image: 'certs/hackday_decodep.jpg', icon: 'fas fa-trophy', color: '#F59E0B' },
      { title: 'AWS & DevOps', issuer: 'Mastermind Learning Solution', date: 'May 24, 2026', image: 'certs/aws_devops.png', icon: 'fab fa-aws', color: '#FF9900' },
      { title: 'Smart City Hackathon', issuer: 'AI Autonomous Smart Cities', date: 'March 2026', image: 'certs/smart_city.png', icon: 'fas fa-city', color: '#00D4FF' },
      { title: 'Data Analyst Bootcamp', issuer: 'NoviTech R&D Pvt. Ltd.', date: 'March 21, 2026', image: 'certs/data_analyst_novitech.png', icon: 'fas fa-chart-line', color: '#4CAF50' },
      { title: 'AIVORA - 2K26', issuer: 'PA College of Engineering', date: 'March 12, 2026', image: 'certs/aivora_symposium.png', icon: 'fas fa-graduation-cap', color: '#FF5722' },
      { title: 'SRISHTA - 2026', issuer: 'Sasurie Group Tech Fest', date: 'Feb 26-27, 2026', image: 'certs/srishta_fest.png', icon: 'fas fa-award', color: '#9C27B0' },
      { title: 'DS & ML Webinar', issuer: 'GUVI | HCL Technologies', date: 'Feb 6, 2026', image: 'certs/guvi_hcl_webinar.jpg', icon: 'fas fa-chalkboard-teacher', color: '#2196F3' },
      { title: 'Data Science Internship', issuer: 'Brainery Spot Technology', date: 'Dec 16-30, 2025', image: 'certs/brainery_ds_internship.png', icon: 'fas fa-briefcase', color: '#3F51B5' },
      { title: 'AI Agent Builder', issuer: 'BotCampus AI Workshop', date: 'Nov 15, 2025', image: 'certs/ai_agent_workshop.jpg', icon: 'fas fa-robot', color: '#E91E63' }
    ],
    certsMeta: {
      sectionTag: 'Achievements',
      sectionTitlePrefix: 'My ',
      sectionTitleAccent: 'Certificates',
      subtitleTemplate: '{count} authentic achievements earned through learning, internships & hackathons (Click to view)'
    },
    contact: {
      sectionTag: 'Enquiry & Connect',
      sectionTitlePrefix: 'Get In ',
      sectionTitleAccent: 'Touch',
      sectionSub: 'Have a project, internship opportunity, or analytics idea? Send an enquiry below.',
      heading: "Let's work together!",
      intro: 'Whether you want to collaborate on a Data Science / ML project, discuss an internship or job opportunity, or build a modern web application — send me an enquiry or reach out directly.',
      email: 'gowthambk2006@gmail.com',
      phone: '+91 95140 68278',
      githubHandle: 'GowthamBK-8278',
      githubUrl: 'https://github.com/GowthamBK-8278',
      linkedinName: 'B. Gowtham',
      linkedinUrl: 'https://www.linkedin.com/in/b-gowtham-76a63a379/',
      enquiryTypes: [
        'Project Collaboration',
        'Internship / Job Opportunity',
        'Data Analytics / ML Consulting',
        'Web Development',
        'General Enquiry'
      ],
      submitBtnText: 'Send Enquiry'
    }
  };

  const ICON_MAP = {
    'fa-python': 'code-2',
    'fa-chart-bar': 'bar-chart-3',
    'fa-brain': 'brain-circuit',
    'fa-user-graduate': 'graduation-cap',
    'fa-bullseye': 'target',
    'fa-flask': 'flask-conical',
    'fa-book': 'book-open',
    'fa-code-branch': 'git-branch',
    'fa-file-excel': 'file-spreadsheet',
    'fa-robot': 'bot',
    'fa-microchip': 'cpu',
    'fa-gem': 'sparkles',
    'fa-github': 'github',
    'fa-chart-pie': 'pie-chart',
    'fa-superscript': 'sigma',
    'fa-table': 'table-2',
    'fa-chart-line': 'line-chart',
    'fa-fire': 'flame',
    'fa-trophy': 'trophy',
    'fa-aws': 'cloud',
    'fa-city': 'building-2',
    'fa-award': 'award',
    'fa-chalkboard-teacher': 'presentation',
    'fa-briefcase': 'briefcase'
  };

  function mapIconName(faClass, fallback) {
    const str = String(faClass || '');
    for (const key in ICON_MAP) {
      if (str.includes(key)) return ICON_MAP[key];
    }
    return fallback || 'sparkles';
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, '&quot;');
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined && val !== null) el.textContent = String(val);
  }

  function loadPortfolioData() {
    let parsed = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) parsed = JSON.parse(raw);
    } catch (_) {}
    if (!parsed && global.PORTFOLIO_CONFIG) {
      parsed = global.PORTFOLIO_CONFIG;
    }
    if (!parsed) return JSON.parse(JSON.stringify(DEFAULT_DATA));

    return {
      site: { ...DEFAULT_DATA.site, ...(parsed.site || {}) },
      hero: { ...DEFAULT_DATA.hero, ...(parsed.hero || {}) },
      about: { ...DEFAULT_DATA.about, ...(parsed.about || {}) },
      skills: { ...DEFAULT_DATA.skills, ...(parsed.skills || {}) },
      projectsMeta: { ...DEFAULT_DATA.projectsMeta, ...(parsed.projectsMeta || {}) },
      projects: Array.isArray(parsed.projects) && parsed.projects.length ? parsed.projects : DEFAULT_DATA.projects,
      certificates: Array.isArray(parsed.certificates) && parsed.certificates.length ? parsed.certificates : DEFAULT_DATA.certificates,
      certsMeta: { ...DEFAULT_DATA.certsMeta, ...(parsed.certsMeta || {}) },
      contact: { ...DEFAULT_DATA.contact, ...(parsed.contact || {}) }
    };
  }

  function renderIconsSafe() {
    try {
      if (global.lucide && typeof global.lucide.createIcons === 'function') {
        global.lucide.createIcons({ icons: global.lucide.icons });
      }
    } catch (err) {
      console.warn('Lucide init skipped:', err);
    }
  }

  function applyContent(data) {
    // Document & Navigation
    document.title = data.site.pageTitle;
    setText('navLogoText', data.site.logoText);
    if (Array.isArray(data.site.navLabels)) {
      data.site.navLabels.forEach((label, idx) => {
        const link = document.querySelector(`.nav-link[data-nav-idx="${idx}"]`);
        if (link && label) link.textContent = label;
      });
    }
    setText('footerCopyText', data.site.footerText);

    // Hero
    setText('heroBadgeText', data.hero.badgePrefix);
    setText('heroGreetingPrefix', data.hero.greetingPrefix);
    setText('heroName', data.hero.name);
    setText('heroTypingStatic', data.hero.typingStatic);
    setText('heroDesc', data.hero.desc);
    setText('heroPrimaryBtnText', data.hero.primaryBtnText);
    setText('heroSecondaryBtnText', data.hero.secondaryBtnText);
    setText('resumeNavLabel', data.hero.resumeBtnText);
    const resumeBtn = document.getElementById('resumeNavBtn');
    if (resumeBtn && data.hero.resumePath) resumeBtn.setAttribute('href', data.hero.resumePath);
    const heroPortrait = document.getElementById('heroPortrait');
    const customImg =
      data.hero.profileImage &&
      data.hero.profileImage !== 'assets/images/profile_cutout.png' &&
      data.hero.profileImage !== 'assets/images/profile_cyberpunk.png' &&
      data.hero.profileImage !== 'assets/images/profile_upside_down.png';
    if (heroPortrait) {
      heroPortrait.src = customImg ? data.hero.profileImage : 'assets/images/profile_prism.png';
    }

    const chipsEl = document.getElementById('heroFloatChips');
    if (chipsEl && Array.isArray(data.hero.floatingCards)) {
      chipsEl.innerHTML = data.hero.floatingCards
        .map(
          (chip) => `
        <div class="hero-float-chip">
          <i data-lucide="${escapeAttr(mapIconName(chip.icon, 'sparkles'))}"></i>
          <span>${escapeHtml(chip.text)}</span>
        </div>
      `
        )
        .join('');
    }

    // About
    setText('aboutTag', data.about.sectionTag);
    setText('aboutTitlePrefix', data.about.sectionTitlePrefix);
    setText('aboutTitleAccent', data.about.sectionTitleAccent);
    setText('aboutP1', data.about.p1);
    setText('aboutP2', data.about.p2);
    setText('aboutP3', data.about.p3);

    const pillarsEl = document.getElementById('aboutPillars');
    if (pillarsEl) {
      const pillars = [
        { title: data.about.eduTitle, text: data.about.education, icon: mapIconName(data.about.eduIcon, 'graduation-cap') },
        { title: data.about.goalTitle, text: data.about.goal, icon: mapIconName(data.about.goalIcon, 'target') },
        { title: data.about.interestsTitle, text: data.about.interests, icon: mapIconName(data.about.interestsIcon, 'flask-conical') }
      ];
      pillarsEl.innerHTML = pillars
        .map(
          (item) => `
        <article class="pillar-card glass-card spotlight-card">
          <div class="pillar-icon"><i data-lucide="${escapeAttr(item.icon)}"></i></div>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.text)}</p>
          </div>
        </article>
      `
        )
        .join('');
    }

    // Skills
    setText('skillsTag', data.skills.sectionTag);
    setText('skillsTitlePrefix', data.skills.sectionTitlePrefix);
    setText('skillsTitleAccent', data.skills.sectionTitleAccent);
    setText('skillsLangTitle', data.skills.langTitle);
    setText('skillsToolsTitle', data.skills.toolsTitle);
    setText('skillsLibsTitle', data.skills.libsTitle);

    const langGrid = document.getElementById('langSkillsGrid');
    if (langGrid && Array.isArray(data.skills.languages)) {
      const radius = 34;
      const circ = 2 * Math.PI * radius;
      langGrid.innerHTML = data.skills.languages
        .map((lang) => {
          const pct = Math.max(0, Math.min(100, Number(lang.percent) || 0));
          const targetOffset = (circ * (1 - pct / 100)).toFixed(2);
          return `
          <article class="lang-card glass-card spotlight-card" style="--ring-color: ${escapeAttr(lang.color || '#00E5FF')}">
            <div class="ring-wrap">
              <svg class="ring-svg" viewBox="0 0 84 84">
                <circle class="ring-bg" cx="42" cy="42" r="${radius}"></circle>
                <circle
                  class="ring-fg"
                  cx="42"
                  cy="42"
                  r="${radius}"
                  stroke-dasharray="${circ.toFixed(2)}"
                  stroke-dashoffset="${targetOffset}"
                  data-circumference="${circ.toFixed(2)}"
                  data-target-offset="${targetOffset}"
                ></circle>
              </svg>
              <span class="ring-percent">${pct}%</span>
            </div>
            <h4 class="lang-name">${escapeHtml(lang.name)}</h4>
            <span class="lang-level">${escapeHtml(lang.level)}</span>
          </article>
        `;
        })
        .join('');
    }

    function renderToolCards(elId, list) {
      const el = document.getElementById(elId);
      if (!el || !Array.isArray(list)) return;
      el.innerHTML = list
        .map(
          (item) => `
        <article class="tool-card glass-card spotlight-card" style="--accent-color: ${escapeAttr(item.color || '#00E5FF')}">
          <div class="tool-icon"><i data-lucide="${escapeAttr(mapIconName(item.icon, 'cpu'))}"></i></div>
          <div class="tool-meta">
            <h4>${escapeHtml(item.name)}</h4>
            <p>${escapeHtml(item.desc)}</p>
          </div>
        </article>
      `
        )
        .join('');
    }
    renderToolCards('toolsGrid', data.skills.tools);
    renderToolCards('libsGrid', data.skills.libraries);

    // Projects (3 Featured first, remaining hidden until expanded)
    setText('projectsTag', data.projectsMeta.sectionTag);
    setText('projectsTitlePrefix', data.projectsMeta.sectionTitlePrefix);
    setText('projectsTitleAccent', data.projectsMeta.sectionTitleAccent);

    const projectsGrid = document.getElementById('projectsGrid');
    if (projectsGrid) {
      const hasFeaturedFlag = data.projects.some((p) => p.featured === true);
      projectsGrid.innerHTML = data.projects
        .map((p, idx) => {
          const isFeatured = hasFeaturedFlag ? Boolean(p.featured) : idx < 3;
          return `
          <article class="project-card glass-card spotlight-card ${isFeatured ? '' : 'is-hidden-extra'}" data-project-index="${idx}">
            <div class="project-media">
              <img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.title)} screenshot" loading="lazy" />
              <span class="project-subtitle-badge">${escapeHtml(p.subtitle || 'Project')}</span>
            </div>
            <div class="project-content">
              <h3>${escapeHtml(p.title)}</h3>
              <p>${escapeHtml(p.desc)}</p>
              <div class="project-tags">
                ${(p.tags || []).map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join('')}
              </div>
              <div class="project-actions">
                <button type="button" class="btn btn-primary btn-sm view-project-btn" data-index="${idx}">
                  <i data-lucide="arrow-up-right"></i>
                  <span>View Details</span>
                </button>
                <a href="${escapeAttr(p.url || '#')}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm">
                  <i data-lucide="github"></i>
                  <span>${escapeHtml(data.projectsMeta.codeBtnText || 'View Code')}</span>
                </a>
              </div>
            </div>
          </article>
        `;
        })
        .join('');

      const extraCount = projectsGrid.querySelectorAll('.project-card.is-hidden-extra').length;
      const expandWrap = document.getElementById('projectsExpandWrap');
      const expandLabel = document.getElementById('toggleOtherProjectsLabel');
      if (expandWrap && expandLabel) {
        if (extraCount === 0) {
          expandWrap.classList.add('is-hidden');
        } else {
          expandLabel.textContent = `${data.projectsMeta.showMoreText || 'View My Other Projects'} (${extraCount})`;
        }
      }
    }

    // Certificates
    setText('certsTag', data.certsMeta.sectionTag);
    setText('certsTitlePrefix', data.certsMeta.sectionTitlePrefix);
    setText('certsTitleAccent', data.certsMeta.sectionTitleAccent);
    const tpl = data.certsMeta.subtitleTemplate || '{count} certificates earned (Click to view)';
    setText('certsSubtitle', tpl.replace('{count}', String(data.certificates.length)));

    const certsGrid = document.getElementById('certsGrid');
    if (certsGrid) {
      certsGrid.innerHTML = data.certificates
        .map(
          (c, idx) => `
        <button type="button" class="cert-card glass-card spotlight-card" data-cert-index="${idx}" style="--cert-color: ${escapeAttr(c.color || '#00E5FF')}">
          <div class="cert-card-top">
            <div class="cert-icon-badge">
              <i data-lucide="${escapeAttr(mapIconName(c.icon, 'award'))}"></i>
            </div>
            <span class="cert-date-pill">${escapeHtml(c.date)}</span>
          </div>
          <div class="cert-thumb">
            <img src="${escapeAttr(c.image)}" alt="${escapeAttr(c.title)} certificate" loading="lazy" />
            <span class="cert-verified-pill"><i data-lucide="eye"></i> View Certificate</span>
          </div>
          <div class="cert-body">
            <h3>${escapeHtml(c.title)}</h3>
            <p>${escapeHtml(c.issuer)}</p>
          </div>
        </button>
      `
        )
        .join('');
    }

    // Contact
    setText('contactTag', data.contact.sectionTag);
    setText('contactTitlePrefix', data.contact.sectionTitlePrefix);
    setText('contactTitleAccent', data.contact.sectionTitleAccent);
    setText('contactSectionSub', data.contact.sectionSub);
    setText('contactHeading', data.contact.heading);
    setText('contactIntro', data.contact.intro);
    setText('contactEmailText', data.contact.email);
    setText('contactPhoneText', data.contact.phone);
    setText('contactGithubText', data.contact.githubHandle);
    setText('contactLinkedinText', data.contact.linkedinName);
    setText('contactSubmitLabel', data.contact.submitBtnText || 'Send Enquiry');

    const emailHref = document.getElementById('contactEmailHref');
    if (emailHref && data.contact.email) emailHref.href = `mailto:${data.contact.email}`;
    const phoneHref = document.getElementById('contactPhoneHref');
    if (phoneHref && data.contact.phone) phoneHref.href = `tel:${data.contact.phone.replace(/\s+/g, '')}`;

    ['contactGithubHref', 'footerGithubHref'].forEach((id) => {
      const el = document.getElementById(id);
      if (el && data.contact.githubUrl) el.href = data.contact.githubUrl;
    });
    ['contactLinkedinHref', 'footerLinkedinHref'].forEach((id) => {
      const el = document.getElementById(id);
      if (el && data.contact.linkedinUrl) el.href = data.contact.linkedinUrl;
    });

    const typeSelect = document.getElementById('contactType');
    if (typeSelect && Array.isArray(data.contact.enquiryTypes)) {
      typeSelect.innerHTML = data.contact.enquiryTypes
        .map((opt) => `<option value="${escapeAttr(opt)}">${escapeHtml(opt)}</option>`)
        .join('');
    }
  }

  function setupRoleTyping(roles) {
    const el = document.getElementById('typedRole');
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || !Array.isArray(roles) || !roles.length || prefersReduced) return () => {};

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;
    let timerId = 0;

    function tick() {
      const word = roles[roleIdx];
      if (deleting) {
        charIdx--;
        el.textContent = word.slice(0, Math.max(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          timerId = setTimeout(tick, 320);
        } else {
          timerId = setTimeout(tick, 45);
        }
      } else {
        charIdx++;
        el.textContent = word.slice(0, charIdx);
        if (charIdx >= word.length) {
          deleting = true;
          timerId = setTimeout(tick, 1800);
        } else {
          timerId = setTimeout(tick, 80);
        }
      }
    }
    timerId = setTimeout(tick, 1800);
    return () => clearTimeout(timerId);
  }

  function setupProjectExpand(projects, animCtrl, scrollCtrl) {
    const btn = document.getElementById('toggleOtherProjectsBtn');
    const label = document.getElementById('toggleOtherProjectsLabel');
    const grid = document.getElementById('projectsGrid');
    if (!btn || !grid) return () => {};

    let expanded = false;
    const baseLabel = label ? label.textContent : 'View My Other Projects';

    const onClick = () => {
      expanded = !expanded;
      const extraCards = Array.from(grid.querySelectorAll('.project-card[data-project-index]')).filter((card) => {
        const idx = Number(card.dataset.projectIndex);
        const p = projects[idx];
        const hasFeaturedFlag = projects.some((item) => item.featured === true);
        return hasFeaturedFlag ? !p?.featured : idx >= 3;
      });

      if (expanded) {
        extraCards.forEach((c) => c.classList.remove('is-hidden-extra'));
        if (label) label.textContent = 'Show Fewer Projects';
        animCtrl?.animateExtraProjects?.(extraCards);
      } else {
        extraCards.forEach((c) => c.classList.add('is-hidden-extra'));
        if (label) label.textContent = baseLabel;
        if (global.ScrollTrigger) global.ScrollTrigger.refresh();
      }
      if (scrollCtrl && scrollCtrl.lenis) scrollCtrl.lenis.resize();
    };

    btn.addEventListener('click', onClick);
    return () => btn.removeEventListener('click', onClick);
  }

  function setupModals(data) {
    // Project Details Modal
    const projOverlay = document.getElementById('projectModal');
    const projClose = document.getElementById('modalCloseBtn');
    const modalImg = document.getElementById('modalImg');
    const modalSubtitle = document.getElementById('modalSubtitle');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalTags = document.getElementById('modalTags');
    const modalCodeHref = document.getElementById('modalCodeHref');
    const modalCodeBtnText = document.getElementById('modalCodeBtnText');

    // Certificate Lightbox
    const certOverlay = document.getElementById('certLightbox');
    const certClose = document.getElementById('lightboxCloseBtn');
    const lbImg = document.getElementById('lightboxImg');
    const lbDate = document.getElementById('lightboxDate');
    const lbTitle = document.getElementById('lightboxTitle');
    const lbIssuer = document.getElementById('lightboxIssuer');

    function closeAll() {
      [projOverlay, certOverlay].forEach((ov) => {
        if (!ov) return;
        ov.classList.remove('open');
        ov.setAttribute('aria-hidden', 'true');
      });
      document.body.style.overflow = '';
    }

    const onProjGridClick = (e) => {
      const btn = e.target.closest('.view-project-btn');
      if (!btn || !projOverlay) return;
      const p = data.projects[Number(btn.dataset.index)];
      if (!p) return;
      modalImg.src = p.image;
      modalImg.alt = `${p.title} preview`;
      modalSubtitle.textContent = p.subtitle || 'Project';
      modalTitle.textContent = p.title;
      modalDesc.textContent = p.desc;
      modalTags.innerHTML = (p.tags || []).map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join('');
      modalCodeHref.href = p.url || '#';
      modalCodeBtnText.textContent = data.projectsMeta.codeBtnText || 'View Code';
      projOverlay.classList.add('open');
      projOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const onCertGridClick = (e) => {
      const card = e.target.closest('.cert-card');
      if (!card || !certOverlay) return;
      const c = data.certificates[Number(card.dataset.certIndex)];
      if (!c) return;
      lbImg.src = c.image;
      lbImg.alt = `${c.title} certificate`;
      lbDate.textContent = c.date;
      lbTitle.textContent = c.title;
      lbIssuer.textContent = c.issuer;
      certOverlay.classList.add('open');
      certOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const onOverlayClick = (e) => {
      if (e.target === projOverlay || e.target === certOverlay) closeAll();
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeAll();
    };

    document.getElementById('projectsGrid')?.addEventListener('click', onProjGridClick);
    document.getElementById('certsGrid')?.addEventListener('click', onCertGridClick);
    projClose?.addEventListener('click', closeAll);
    certClose?.addEventListener('click', closeAll);
    projOverlay?.addEventListener('click', onOverlayClick);
    certOverlay?.addEventListener('click', onOverlayClick);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.getElementById('projectsGrid')?.removeEventListener('click', onProjGridClick);
      document.getElementById('certsGrid')?.removeEventListener('click', onCertGridClick);
      projClose?.removeEventListener('click', closeAll);
      certClose?.removeEventListener('click', closeAll);
      projOverlay?.removeEventListener('click', onOverlayClick);
      certOverlay?.removeEventListener('click', onOverlayClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }

  function setupNavigation(scrollCtrl) {
    const navbar = document.getElementById('navbar');
    const progress = document.getElementById('scrollProgress');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');

    function onScroll() {
      const y = window.scrollY;
      if (navbar) navbar.classList.toggle('scrolled', y > 36);
      if (progress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
        progress.style.width = `${pct.toFixed(2)}%`;
      }
      const pos = y + 140;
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
    const phoneInput = document.getElementById('contactPhone');
    const typeSelect = document.getElementById('contactType');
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
      const v3 = setError(msgInput, msgInput.value.trim().length >= 6 ? '' : 'Please enter your message (min 6 characters).');
      return v1 && v2 && v3;
    }

    const onInput = (e) => {
      if (e.target.matches('input, textarea') && e.target.classList.contains('is-invalid')) validateForm();
    };

    async function onSubmit(e) {
      e.preventDefault();
      feedback.className = 'form-feedback';
      feedback.textContent = '';
      if (!validateForm()) return;

      const payload = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput ? phoneInput.value.trim() : '',
        enquiryType: typeSelect ? typeSelect.value : 'General Enquiry',
        message: msgInput.value.trim()
      };

      try {
        const existing = JSON.parse(localStorage.getItem('portfolio_enquiries_v1') || '[]');
        existing.unshift({
          id: Date.now(),
          ...payload,
          createdAt: new Date().toISOString(),
          status: 'new'
        });
        localStorage.setItem('portfolio_enquiries_v1', JSON.stringify(existing));
      } catch (_) {}

      const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
        `[${payload.enquiryType}] from ${payload.name}`
      )}&body=${encodeURIComponent(
        `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone || 'N/A'}\n\n${payload.message}`
      )}`;

      const isLocal =
        window.location.protocol === 'file:' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      if (isLocal) {
        feedback.className = 'form-feedback is-notice show';
        feedback.innerHTML = `Enquiry saved locally to your Admin Inbox! No mail relay runs locally — <a href="${escapeAttr(
          mailtoHref
        )}">open your email app to send directly</a>.`;
        form.reset();
        return;
      }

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
            phone: payload.phone,
            _subject: `${payload.enquiryType} — ${payload.name}`,
            message: payload.message,
            _captcha: 'false'
          })
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok && (json.success === 'true' || json.success === true)) {
          feedback.className = 'form-feedback is-success show';
          feedback.textContent = 'Thank you! Your enquiry has been delivered.';
          form.reset();
        } else {
          throw new Error(json.message || 'FormSubmit requires activation');
        }
      } catch (err) {
        feedback.className = 'form-feedback is-notice show';
        feedback.innerHTML = `Saved locally, automatic mail delivery unavailable (${escapeHtml(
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
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer =
      window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!dot || !ring || prefersReduced || !finePointer) return () => {};

    document.body.classList.add('has-custom-cursor');
    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let visible = false;
    let rafId = 0;

    const hoverTarget = 'a, button, .project-card, .cert-card, .tool-card, .lang-card';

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
      const isInput = e.target?.matches?.('input, select, textarea');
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

  function bootstrap() {
    const data = loadPortfolioData();
    applyContent(data);
    renderIconsSafe();

    const modules = global.PortfolioModules || {};
    let scrollCtrl = { lenis: null, scrollToTarget() {}, destroy() {} };
    try {
      if (modules.smoothScroll) scrollCtrl = modules.smoothScroll.initSmoothScroll();
    } catch (err) {
      console.warn('Smooth scroll skipped:', err);
    }

    let disposeScene = () => {};
    try {
      if (modules.threeScene) {
        disposeScene = modules.threeScene.initMorphing3DUniverse(
          document.getElementById('bgCanvas'),
          () => scrollCtrl.getVelocity()
        );
      }
    } catch (err) {
      console.warn('Three.js initialization skipped:', err);
    }

    let animCtrl = { animateExtraProjects() {}, cleanup() {} };
    try {
      if (modules.animations) animCtrl = modules.animations.initAnimations();
    } catch (err) {
      console.warn('Animations skipped:', err);
    }

    const cleanupTyping = setupRoleTyping(data.hero.roles);
    const cleanupExpand = setupProjectExpand(data.projects, animCtrl, scrollCtrl);
    const cleanupModals = setupModals(data);
    const cleanupNav = setupNavigation(scrollCtrl);
    const cleanupForm = setupContactForm(data.contact.email || 'gowthambk2006@gmail.com');
    const cleanupCursor = setupCustomCursor();

    const onUnload = () => {
      disposeScene();
      animCtrl.cleanup();
      cleanupTyping();
      cleanupExpand();
      cleanupModals();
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
})(window);
