const STORAGE_KEY = 'portfolio_admin_data_v1';
const PASS_KEY = 'portfolio_admin_pass_v1';
const SESSION_KEY = 'portfolio_admin_unlocked_v1';
const ENQUIRIES_KEY = 'portfolio_enquiries_v1';

const DEFAULT_DATA = {
  hero: {
    name: 'Gowtham.B',
    badgePrefix: 'Welcome to my Portfolio',
    desc: 'B.Tech AI & Data Science • 3rd Year • Passionate about turning data into insights',
    roles: ['Data Analyst', 'Data Scientist', 'AI Enthusiast', 'Problem Solver'],
    defaultTheme: 'random',
    resumePath: 'assets/Gowtham_B_Resume.pdf'
  },
  about: {
    education: 'B.Tech in Artificial Intelligence & Data Science – 3rd Year',
    goal: 'Become a professional Data Analyst & Data Scientist',
    interests: 'Data Analytics, Machine Learning, AI-powered solutions',
    p1: "Hello, I'm Gowtham, a third-year B.Tech student specializing in Artificial Intelligence and Data Science. I am passionate about leveraging data and technology to solve real-world problems, with a strong interest in the fields of Data Analytics and Data Science.",
    p2: "I have a solid foundation in programming and web technologies, with proficiency in Python, SQL, HTML, CSS, and JavaScript. My technical expertise extends to data analysis and visualization, where I utilize tools such as Jupyter Notebook, Anaconda Navigator, Microsoft Excel, ChatGPT, Claude, Gemini, and other AI-powered technologies.",
    p3: "I am experienced with Python libraries such as NumPy, Pandas, and other data science frameworks for data manipulation, analysis, and machine learning. My goal is to build a successful career as a Data Analyst or Data Scientist, contributing to impactful projects and helping organizations make informed decisions through data."
  },
  skills: {
    languages: [
      { name: 'Python', percent: 90, level: 'Expert', color: '#FF0080' },
      { name: 'SQL', percent: 78, level: 'Advanced', color: '#00D4FF' },
      { name: 'HTML', percent: 85, level: 'Expert', color: '#FF6B00' },
      { name: 'CSS', percent: 80, level: 'Advanced', color: '#00E676' },
      { name: 'JavaScript', percent: 75, level: 'Proficient', color: '#F7DF1E' }
    ],
    tools: [
      { name: 'Jupyter', desc: 'Data Exploration', icon: 'fas fa-book', color: '#FFA726' },
      { name: 'Anaconda', desc: 'Environments', icon: 'fas fa-code-branch', color: '#66BB6A' },
      { name: 'MS Excel', desc: 'Spreadsheet Analysis', icon: 'fas fa-file-excel', color: '#42A5F5' },
      { name: 'ChatGPT', desc: 'AI Productivity', icon: 'fas fa-robot', color: '#EF5350' },
      { name: 'Claude AI', desc: 'Problem Solving', icon: 'fas fa-microchip', color: '#AB47BC' },
      { name: 'Gemini', desc: 'Insight Generation', icon: 'fas fa-gem', color: '#26A69A' },
      { name: 'GitHub', desc: 'Collaboration', icon: 'fab fa-github', color: '#8D6E63' },
      { name: 'Visuals', desc: 'Data Presentation', icon: 'fas fa-chart-pie', color: '#EC407A' }
    ],
    libraries: [
      { name: 'NumPy', desc: 'Scientific Computing', icon: 'fas fa-superscript', color: '#7E57C2' },
      { name: 'Pandas', desc: 'Data Wrangling', icon: 'fas fa-table', color: '#26C6DA' },
      { name: 'Matplotlib', desc: 'Data Visualization', icon: 'fas fa-chart-line', color: '#D4E157' },
      { name: 'Scikit-learn', desc: 'Machine Learning', icon: 'fas fa-brain', color: '#FF7043' },
      { name: 'Seaborn', desc: 'Statistical Plots', icon: 'fas fa-fire', color: '#9CCC65' }
    ]
  },
  projects: [
    {
      title: 'E-mart 🛒',
      subtitle: 'E-commerce Billing App',
      image: 'assets/emart.png',
      tags: ['HTML', 'CSS', 'JavaScript'],
      desc: 'A fully functional e-commerce / superstore billing web application featuring product management, customer records, cart system, invoice generation, and a clean responsive UI.',
      url: 'https://github.com/GowthamBK-8278',
      icon: 'fas fa-store',
      c1: '#F59E0B',
      c2: '#D97706',
      featured: true
    },
    {
      title: 'HealthGuard AI+ 🏥',
      subtitle: 'AI-Powered Health Platform',
      image: 'assets/healthguard.png',
      tags: ['HTML', 'CSS', 'JavaScript', 'AI'],
      desc: 'An AI-powered clinical health assistant platform featuring symptom analysis, emergency SOS with geolocation, photo diagnostics, and professional-grade medical guidance using AI APIs.',
      url: 'https://github.com/GowthamBK-8278',
      icon: 'fas fa-heartbeat',
      c1: '#10B981',
      c2: '#065F46',
      featured: true
    },
    {
      title: 'Health Predictor 🔬',
      subtitle: 'ML Health Risk Predictor',
      image: 'assets/healthpredictor.png',
      tags: ['Python', 'ML', 'Pandas', 'Scikit-learn'],
      desc: 'A machine learning-based health prediction system that analyzes patient data to predict health risks and conditions using classification algorithms, data preprocessing, and model evaluation.',
      url: 'https://github.com/GowthamBK-8278',
      icon: 'fas fa-stethoscope',
      c1: '#6C63FF',
      c2: '#4F46E5',
      featured: true
    },
    {
      title: 'Web Scraping 🕸️',
      subtitle: 'Automated Data Extraction',
      image: 'assets/web_scraping.png',
      tags: ['Python', 'BeautifulSoup', 'Requests', 'Pandas'],
      desc: 'An automated web scraping pipeline that extracts structured datasets from dynamic websites, cleans raw HTML content, and exports analytics-ready CSV and Excel reports.',
      url: 'https://github.com/GowthamBK-8278',
      icon: 'fas fa-database',
      c1: '#0EA5E9',
      c2: '#1D4ED8',
      featured: false
    },
    {
      title: 'Blood Test Analyzer 🩸',
      subtitle: 'Clinical Lab Report Insights',
      image: 'assets/blood_test_analyzer.png',
      tags: ['Python', 'Pandas', 'Data Analysis', 'Healthcare'],
      desc: 'A diagnostic analysis tool that evaluates complete blood count (CBC) and metabolic biomarkers against clinical reference ranges to flag abnormalities and generate clear health summaries.',
      url: 'https://github.com/GowthamBK-8278',
      icon: 'fas fa-tint',
      c1: '#EF4444',
      c2: '#991B1B',
      featured: false
    },
    {
      title: 'Hackathon Website 🚀',
      subtitle: 'Event & Registration Portal',
      image: 'assets/hackathon_website.png',
      tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
      desc: 'A modern, high-energy hackathon landing and registration platform featuring event schedules, problem tracks, countdown timers, FAQ accordions, and responsive team sign-up flows.',
      url: 'https://github.com/GowthamBK-8278',
      icon: 'fas fa-rocket',
      c1: '#8B5CF6',
      c2: '#EC4899',
      featured: false
    },
    {
      title: 'Placement Management 💼',
      subtitle: 'Campus Recruitment System',
      image: 'assets/placement_management.png',
      tags: ['HTML', 'CSS', 'JavaScript', 'SQL'],
      desc: 'A centralized campus placement portal for managing student profiles, eligibility filtering, company drives, interview schedules, and placement analytics dashboards.',
      url: 'https://github.com/GowthamBK-8278',
      icon: 'fas fa-user-tie',
      c1: '#14B8A6',
      c2: '#0F766E',
      featured: false
    },
    {
      title: 'Personal Portfolio ✨',
      subtitle: 'Interactive 3D Web Showcase',
      image: 'assets/personal_portfolio.png',
      tags: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
      desc: 'An interactive 3D developer portfolio powered by Three.js featuring randomized generative geometries, dynamic theme switching, circular skill gauges, and a certificate lightbox.',
      url: 'https://github.com/GowthamBK-8278',
      icon: 'fas fa-wand-magic-sparkles',
      c1: '#3B82F6',
      c2: '#6366F1',
      featured: false
    },
    {
      title: 'Urban Health Care Dengue Prediction 🦟',
      subtitle: 'Epidemic Risk Forecasting',
      image: 'assets/dengue_prediction.png',
      tags: ['Python', 'Scikit-learn', 'Pandas', 'ML'],
      desc: 'A predictive analytics and machine learning model that forecasts urban dengue outbreaks using climate, rainfall, humidity, and historical public health data to aid early intervention.',
      url: 'https://github.com/GowthamBK-8278',
      icon: 'fas fa-shield-virus',
      c1: '#F97316',
      c2: '#DC2626',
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
  contact: {
    email: 'gowthambk2006@gmail.com',
    githubUrl: 'https://github.com/GowthamBK-8278',
    linkedinUrl: 'https://www.linkedin.com/in/b-gowtham-76a63a379/'
  }
};

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();
    const parsed = JSON.parse(raw);
    return {
      ...cloneDefaults(),
      ...parsed,
      hero: { ...DEFAULT_DATA.hero, ...(parsed.hero || {}) },
      about: { ...DEFAULT_DATA.about, ...(parsed.about || {}) },
      skills: { ...DEFAULT_DATA.skills, ...(parsed.skills || {}) },
      contact: { ...DEFAULT_DATA.contact, ...(parsed.contact || {}) }
    };
  } catch (err) {
    return cloneDefaults();
  }
}

let state = loadState();

function persistState(msg = 'Changes saved & synced to portfolio!') {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateStats();
  showToast(msg);
}

function showToast(text) {
  const toast = document.getElementById('toastMsg');
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ===== AUTH LOCK =====
const loginOverlay = document.getElementById('loginOverlay');
const adminShell = document.getElementById('adminShell');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');

function getPasscode() {
  return localStorage.getItem(PASS_KEY) || 'admin123';
}

function unlockAdmin() {
  sessionStorage.setItem(SESSION_KEY, '1');
  loginOverlay.classList.add('hidden');
  adminShell.classList.remove('hidden');
  renderAll();
}

if (sessionStorage.getItem(SESSION_KEY) === '1') {
  unlockAdmin();
}

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('adminPasscode').value;
  if (input === getPasscode()) {
    loginError.classList.remove('show');
    unlockAdmin();
  } else {
    loginError.classList.add('show');
  }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  sessionStorage.removeItem(SESSION_KEY);
  adminShell.classList.add('hidden');
  loginOverlay.classList.remove('hidden');
  document.getElementById('adminPasscode').value = '';
});

// ===== NAVIGATION TABS =====
const sidebar = document.getElementById('sidebar');
const tabTitles = {
  overview: 'Overview',
  hero: 'Hero & 3D Theme',
  about: 'About Me',
  skills: 'Skills & Tools',
  projects: 'Projects Manager',
  certificates: 'Certificates Manager',
  enquiries: 'Enquiries Inbox',
  contact: 'Contact & Settings'
};

function switchTab(tabId) {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === `tab-${tabId}`);
  });
  document.getElementById('pageHeading').textContent = tabTitles[tabId] || 'Admin';
  sidebar.classList.remove('open');
}

document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});
document.querySelectorAll('[data-jump]').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.jump));
});
document.getElementById('openSidebarBtn').addEventListener('click', () => sidebar.classList.add('open'));
document.getElementById('closeSidebarBtn').addEventListener('click', () => sidebar.classList.remove('open'));

// ===== RENDER FUNCTIONS =====
function updateStats() {
  document.getElementById('statProjects').textContent = state.projects.length;
  document.getElementById('statFeatured').textContent = state.projects.filter(p => p.featured).length;
  document.getElementById('statCerts').textContent = state.certificates.length;
  const totalSkills = state.skills.languages.length + state.skills.tools.length + state.skills.libraries.length;
  document.getElementById('statSkills').textContent = totalSkills;
}

function populateForms() {
  document.getElementById('heroName').value = state.hero.name;
  document.getElementById('heroBadgePrefix').value = state.hero.badgePrefix;
  document.getElementById('heroDesc').value = state.hero.desc;
  document.getElementById('heroRoles').value = state.hero.roles.join(', ');
  document.getElementById('defaultTheme').value = state.hero.defaultTheme || 'random';
  document.getElementById('resumePath').value = state.hero.resumePath;

  document.getElementById('aboutEdu').value = state.about.education;
  document.getElementById('aboutGoal').value = state.about.goal;
  document.getElementById('aboutInterests').value = state.about.interests;
  document.getElementById('aboutP1').value = state.about.p1;
  document.getElementById('aboutP2').value = state.about.p2;
  document.getElementById('aboutP3').value = state.about.p3;

  document.getElementById('contactEmail').value = state.contact.email;
  document.getElementById('githubUrl').value = state.contact.githubUrl;
  document.getElementById('linkedinUrl').value = state.contact.linkedinUrl;
}

function collectFormValues() {
  state.hero.name = document.getElementById('heroName').value.trim() || 'Gowtham.B';
  state.hero.badgePrefix = document.getElementById('heroBadgePrefix').value.trim() || 'Welcome to my Portfolio';
  state.hero.desc = document.getElementById('heroDesc').value.trim();
  state.hero.roles = document.getElementById('heroRoles').value.split(',').map(s => s.trim()).filter(Boolean);
  if (state.hero.roles.length === 0) state.hero.roles = ['Data Analyst'];
  state.hero.defaultTheme = document.getElementById('defaultTheme').value;
  state.hero.resumePath = document.getElementById('resumePath').value.trim() || 'assets/Gowtham_B_Resume.pdf';

  state.about.education = document.getElementById('aboutEdu').value.trim();
  state.about.goal = document.getElementById('aboutGoal').value.trim();
  state.about.interests = document.getElementById('aboutInterests').value.trim();
  state.about.p1 = document.getElementById('aboutP1').value.trim();
  state.about.p2 = document.getElementById('aboutP2').value.trim();
  state.about.p3 = document.getElementById('aboutP3').value.trim();

  state.contact.email = document.getElementById('contactEmail').value.trim();
  state.contact.githubUrl = document.getElementById('githubUrl').value.trim();
  state.contact.linkedinUrl = document.getElementById('linkedinUrl').value.trim();
}

function renderSkillsLists() {
  const langWrap = document.getElementById('languagesList');
  langWrap.innerHTML = state.skills.languages.map((item, i) => `
    <div class="item-row-card">
      <div class="item-row-meta">
        <strong><span class="color-swatch" style="background:${item.color}"></span>${escapeHtml(item.name)}</strong>
        <span>${item.percent}% • ${escapeHtml(item.level)}</span>
      </div>
      <div class="item-actions">
        <button class="icon-btn" onclick="openLangModal(${i})" title="Edit"><i class="fas fa-pen"></i></button>
        <button class="icon-btn" onclick="deleteSkill('languages', ${i})" title="Delete"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('');

  const toolsWrap = document.getElementById('toolsList');
  toolsWrap.innerHTML = state.skills.tools.map((item, i) => `
    <div class="item-row-card">
      <div class="item-row-meta">
        <strong><span class="color-swatch" style="background:${item.color}"></span>${escapeHtml(item.name)}</strong>
        <span>${escapeHtml(item.desc)}</span>
      </div>
      <div class="item-actions">
        <button class="icon-btn" onclick="openToolModal('tools', ${i})" title="Edit"><i class="fas fa-pen"></i></button>
        <button class="icon-btn" onclick="deleteSkill('tools', ${i})" title="Delete"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('');

  const libsWrap = document.getElementById('libsList');
  libsWrap.innerHTML = state.skills.libraries.map((item, i) => `
    <div class="item-row-card">
      <div class="item-row-meta">
        <strong><span class="color-swatch" style="background:${item.color}"></span>${escapeHtml(item.name)}</strong>
        <span>${escapeHtml(item.desc)}</span>
      </div>
      <div class="item-actions">
        <button class="icon-btn" onclick="openToolModal('libraries', ${i})" title="Edit"><i class="fas fa-pen"></i></button>
        <button class="icon-btn" onclick="deleteSkill('libraries', ${i})" title="Delete"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('');
}

function renderProjects() {
  const wrap = document.getElementById('projectsList');
  wrap.innerHTML = state.projects.map((proj, i) => `
    <div class="mgr-card">
      ${proj.image ? `<img src="${escapeAttr(proj.image)}" alt="${escapeAttr(proj.title)}" class="mgr-thumb" />` : `<div class="mgr-thumb" style="background:linear-gradient(135deg, ${proj.c1}, ${proj.c2});display:grid;place-items:center;font-size:2rem;"><i class="${escapeAttr(proj.icon)}"></i></div>`}
      <div class="mgr-body">
        <div class="mgr-top">
          <h4>${escapeHtml(proj.title)}</h4>
          <span class="pill ${proj.featured ? 'pill-main' : 'pill-extra'}">${proj.featured ? 'Main Featured' : 'Other'}</span>
        </div>
        <p>${escapeHtml(proj.desc)}</p>
        <div class="mgr-foot">
          <button type="button" class="btn btn-sm btn-outline" onclick="toggleFeatured(${i})">
            <i class="fas fa-star"></i> ${proj.featured ? 'Unfeature' : 'Make Main'}
          </button>
          <div class="item-actions">
            <button type="button" class="icon-btn" onclick="openProjectModal(${i})" title="Edit"><i class="fas fa-pen"></i></button>
            <button type="button" class="icon-btn" onclick="deleteProject(${i})" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderCertificates() {
  const wrap = document.getElementById('certsList');
  wrap.innerHTML = state.certificates.map((cert, i) => `
    <div class="mgr-card">
      <img src="${escapeAttr(cert.image)}" alt="${escapeAttr(cert.title)}" class="mgr-thumb" />
      <div class="mgr-body">
        <div class="mgr-top">
          <h4>${escapeHtml(cert.title)}</h4>
        </div>
        <p>${escapeHtml(cert.issuer)} • <strong>${escapeHtml(cert.date)}</strong></p>
        <div class="mgr-foot">
          <span class="pill pill-extra">${escapeHtml(cert.image)}</span>
          <div class="item-actions">
            <button type="button" class="icon-btn" onclick="openCertModal(${i})" title="Edit"><i class="fas fa-pen"></i></button>
            <button type="button" class="icon-btn" onclick="deleteCert(${i})" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderEnquiries() {
  const wrap = document.getElementById('enquiriesList');
  const badge = document.getElementById('unreadEnquiryBadge');
  let enquiries = [];
  try {
    enquiries = JSON.parse(localStorage.getItem(ENQUIRIES_KEY) || '[]');
  } catch (e) {}

  const unreadCount = enquiries.filter(e => e.status === 'new').length;
  if (badge) {
    badge.textContent = unreadCount;
    badge.classList.toggle('hidden', unreadCount === 0);
  }
  if (!wrap) return;

  if (enquiries.length === 0) {
    wrap.innerHTML = '<div class="empty-state"><i class="fas fa-inbox" style="font-size:2rem;margin-bottom:10px;display:block;opacity:0.5;"></i>No visitor enquiries recorded in this browser yet.</div>';
    return;
  }

  wrap.innerHTML = enquiries.map((item, i) => {
    const when = item.createdAt ? new Date(item.createdAt).toLocaleString() : 'Just now';
    const mailSubj = encodeURIComponent(`Re: ${item.enquiryType || 'Portfolio Enquiry'}`);
    return `
      <div class="enquiry-card ${item.status === 'new' ? 'is-new' : ''}">
        <div class="enquiry-head">
          <div>
            <h4>${escapeHtml(item.name)} <span class="pill ${item.status === 'new' ? 'pill-main' : 'pill-extra'}">${item.status === 'new' ? 'New' : 'Read'}</span></h4>
            <div class="enquiry-meta">
              <span><i class="fas fa-envelope"></i> ${escapeHtml(item.email)}</span>
              ${item.phone ? `<span><i class="fas fa-phone"></i> ${escapeHtml(item.phone)}</span>` : ''}
              <span><i class="fas fa-tag"></i> ${escapeHtml(item.enquiryType || 'General')}</span>
              <span><i class="far fa-clock"></i> ${escapeHtml(when)}</span>
            </div>
          </div>
        </div>
        <div class="enquiry-msg">${escapeHtml(item.message)}</div>
        <div class="enquiry-actions">
          <a href="mailto:${escapeAttr(item.email)}?subject=${mailSubj}" class="btn btn-sm btn-primary"><i class="fas fa-reply"></i> Reply by Email</a>
          ${item.status === 'new' ? `<button type="button" class="btn btn-sm btn-outline" onclick="markEnquiryRead(${i})"><i class="fas fa-check"></i> Mark Read</button>` : ''}
          <button type="button" class="btn btn-sm btn-danger-ghost" onclick="deleteEnquiry(${i})"><i class="fas fa-trash"></i> Delete</button>
        </div>
      </div>
    `;
  }).join('');
}

window.markEnquiryRead = (index) => {
  try {
    const list = JSON.parse(localStorage.getItem(ENQUIRIES_KEY) || '[]');
    if (list[index]) list[index].status = 'read';
    localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(list));
    renderEnquiries();
  } catch (e) {}
};

window.deleteEnquiry = (index) => {
  try {
    const list = JSON.parse(localStorage.getItem(ENQUIRIES_KEY) || '[]');
    list.splice(index, 1);
    localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(list));
    renderEnquiries();
    showToast('Enquiry deleted.');
  } catch (e) {}
};

const clearEnquiriesBtn = document.getElementById('clearEnquiriesBtn');
if (clearEnquiriesBtn) {
  clearEnquiriesBtn.addEventListener('click', () => {
    if (!confirm('Clear all saved visitor enquiries?')) return;
    localStorage.removeItem(ENQUIRIES_KEY);
    renderEnquiries();
    showToast('All enquiries cleared.');
  });
}

function renderAll() {
  updateStats();
  populateForms();
  renderSkillsLists();
  renderProjects();
  renderCertificates();
  renderEnquiries();
}

// ===== MODAL HELPERS =====
const modal = document.getElementById('itemModal');
const modalTitle = document.getElementById('modalTitle');
const modalForm = document.getElementById('modalForm');

function openModal(title, html, onSubmit) {
  modalTitle.textContent = title;
  modalForm.innerHTML = html;
  modal.classList.remove('hidden');
  modalForm.onsubmit = (e) => {
    e.preventDefault();
    onSubmit();
    closeModal();
  };
}

function closeModal() {
  modal.classList.add('hidden');
}

document.getElementById('closeModalBtn').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// ===== CRUD ACTIONS =====
window.deleteSkill = (group, index) => {
  state.skills[group].splice(index, 1);
  renderSkillsLists();
  persistState('Skill removed!');
};

window.openLangModal = (index = null) => {
  const item = index !== null ? state.skills.languages[index] : { name: '', percent: 80, level: 'Proficient', color: '#38BDF8' };
  openModal(index !== null ? 'Edit Language' : 'Add Language', `
    <div class="field-group"><label>Language Name</label><input id="mName" value="${escapeAttr(item.name)}" required /></div>
    <div class="field-group"><label>Proficiency (%)</label><input id="mPercent" type="number" min="1" max="100" value="${item.percent}" required /></div>
    <div class="field-group"><label>Level Badge</label><input id="mLevel" value="${escapeAttr(item.level)}" required /></div>
    <div class="field-group"><label>Gauge Color</label><input id="mColor" type="color" value="${escapeAttr(item.color)}" /></div>
    <div class="modal-foot">
      <button type="button" class="btn btn-outline" onclick="document.getElementById('closeModalBtn').click()">Cancel</button>
      <button type="submit" class="btn btn-primary">Save</button>
    </div>
  `, () => {
    const updated = {
      name: document.getElementById('mName').value.trim(),
      percent: Math.min(100, Math.max(1, Number(document.getElementById('mPercent').value) || 75)),
      level: document.getElementById('mLevel').value.trim(),
      color: document.getElementById('mColor').value
    };
    if (index !== null) state.skills.languages[index] = updated;
    else state.skills.languages.push(updated);
    renderSkillsLists();
    persistState('Programming language updated!');
  });
};

window.openToolModal = (group, index = null) => {
  const item = index !== null ? state.skills[group][index] : { name: '', desc: '', icon: 'fas fa-cube', color: '#38BDF8' };
  openModal(index !== null ? 'Edit Item' : 'Add Item', `
    <div class="field-group"><label>Name</label><input id="mTName" value="${escapeAttr(item.name)}" required /></div>
    <div class="field-group"><label>Short Description</label><input id="mTDesc" value="${escapeAttr(item.desc)}" required /></div>
    <div class="field-group"><label>FontAwesome Icon Class</label><input id="mTIcon" value="${escapeAttr(item.icon)}" required /></div>
    <div class="field-group"><label>Accent Color</label><input id="mTColor" type="color" value="${escapeAttr(item.color)}" /></div>
    <div class="modal-foot">
      <button type="button" class="btn btn-outline" onclick="document.getElementById('closeModalBtn').click()">Cancel</button>
      <button type="submit" class="btn btn-primary">Save</button>
    </div>
  `, () => {
    const updated = {
      name: document.getElementById('mTName').value.trim(),
      desc: document.getElementById('mTDesc').value.trim(),
      icon: document.getElementById('mTIcon').value.trim() || 'fas fa-cube',
      color: document.getElementById('mTColor').value
    };
    if (index !== null) state.skills[group][index] = updated;
    else state.skills[group].push(updated);
    renderSkillsLists();
    persistState('Skills updated!');
  });
};

window.toggleFeatured = (index) => {
  state.projects[index].featured = !state.projects[index].featured;
  renderProjects();
  persistState('Project featured status updated!');
};

window.deleteProject = (index) => {
  if (!confirm(`Delete "${state.projects[index].title}"?`)) return;
  state.projects.splice(index, 1);
  renderProjects();
  persistState('Project deleted!');
};

window.openProjectModal = (index = null) => {
  const item = index !== null ? state.projects[index] : {
    title: '', subtitle: '', image: '', tags: ['Python'], desc: '',
    url: state.contact.githubUrl, icon: 'fas fa-code', c1: '#8B5CF6', c2: '#38BDF8', featured: false
  };
  openModal(index !== null ? 'Edit Project' : 'Add Project', `
    <div class="field-group"><label>Project Title</label><input id="mPTitle" value="${escapeAttr(item.title)}" required /></div>
    <div class="field-group"><label>Overlay Subtitle</label><input id="mPSub" value="${escapeAttr(item.subtitle)}" required /></div>
    <div class="field-group"><label>Tags (comma-separated)</label><input id="mPTags" value="${escapeAttr(item.tags.join(', '))}" required /></div>
    <div class="field-group"><label>Description</label><textarea id="mPDesc" rows="3" required>${escapeHtml(item.desc)}</textarea></div>
    <div class="field-group"><label>Image Path or Data URL</label><input id="mPImg" value="${escapeAttr(item.image)}" placeholder="assets/my_project.png" /></div>
    <div class="field-group"><label>Or Upload Image Preview</label><input id="mPImgFile" type="file" accept="image/*" /></div>
    <div class="field-group"><label>GitHub / Project URL</label><input id="mPUrl" value="${escapeAttr(item.url)}" required /></div>
    <label class="checkbox-row"><input id="mPFeat" type="checkbox" ${item.featured ? 'checked' : ''} /> Show in Main Featured Projects (Top 3)</label>
    <div class="modal-foot">
      <button type="button" class="btn btn-outline" onclick="document.getElementById('closeModalBtn').click()">Cancel</button>
      <button type="submit" class="btn btn-primary">Save Project</button>
    </div>
  `, () => {
    const updated = {
      ...item,
      title: document.getElementById('mPTitle').value.trim(),
      subtitle: document.getElementById('mPSub').value.trim(),
      tags: document.getElementById('mPTags').value.split(',').map(t => t.trim()).filter(Boolean),
      desc: document.getElementById('mPDesc').value.trim(),
      image: document.getElementById('mPImg').value.trim(),
      url: document.getElementById('mPUrl').value.trim(),
      featured: document.getElementById('mPFeat').checked
    };
    if (index !== null) state.projects[index] = updated;
    else state.projects.unshift(updated);
    renderProjects();
    persistState('Project saved!');
  });

  document.getElementById('mPImgFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { document.getElementById('mPImg').value = reader.result; };
    reader.readAsDataURL(file);
  });
};

window.deleteCert = (index) => {
  if (!confirm(`Delete "${state.certificates[index].title}"?`)) return;
  state.certificates.splice(index, 1);
  renderCertificates();
  persistState('Certificate deleted!');
};

window.openCertModal = (index = null) => {
  const item = index !== null ? state.certificates[index] : {
    title: '', issuer: '', date: '', image: '', icon: 'fas fa-award', color: '#8B5CF6'
  };
  openModal(index !== null ? 'Edit Certificate' : 'Add Certificate', `
    <div class="field-group"><label>Certificate Title</label><input id="mCTitle" value="${escapeAttr(item.title)}" required /></div>
    <div class="field-group"><label>Issuer / Organization</label><input id="mCIssuer" value="${escapeAttr(item.issuer)}" required /></div>
    <div class="field-group"><label>Date</label><input id="mCDate" value="${escapeAttr(item.date)}" required /></div>
    <div class="field-group"><label>Certificate Image Path or Data URL</label><input id="mCImg" value="${escapeAttr(item.image)}" placeholder="certs/my_cert.png" required /></div>
    <div class="field-group"><label>Or Upload Certificate Image</label><input id="mCImgFile" type="file" accept="image/*" /></div>
    <div class="field-group"><label>Badge Color</label><input id="mCColor" type="color" value="${escapeAttr(item.color)}" /></div>
    <div class="modal-foot">
      <button type="button" class="btn btn-outline" onclick="document.getElementById('closeModalBtn').click()">Cancel</button>
      <button type="submit" class="btn btn-primary">Save Certificate</button>
    </div>
  `, () => {
    const updated = {
      ...item,
      title: document.getElementById('mCTitle').value.trim(),
      issuer: document.getElementById('mCIssuer').value.trim(),
      date: document.getElementById('mCDate').value.trim(),
      image: document.getElementById('mCImg').value.trim(),
      color: document.getElementById('mCColor').value
    };
    if (index !== null) state.certificates[index] = updated;
    else state.certificates.unshift(updated);
    renderCertificates();
    persistState('Certificate saved!');
  });

  document.getElementById('mCImgFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { document.getElementById('mCImg').value = reader.result; };
    reader.readAsDataURL(file);
  });
};

// ===== BUTTON HOOKS =====
document.getElementById('addLangBtn').addEventListener('click', () => openLangModal(null));
document.getElementById('addToolBtn').addEventListener('click', () => openToolModal('tools', null));
document.getElementById('addLibBtn').addEventListener('click', () => openToolModal('libraries', null));
document.getElementById('addProjectBtn').addEventListener('click', () => openProjectModal(null));
document.getElementById('addCertBtn').addEventListener('click', () => openCertModal(null));

document.getElementById('saveAllBtn').addEventListener('click', () => {
  collectFormValues();
  persistState('All changes saved & synced to live portfolio!');
});

// Export config.js for static deployment
function downloadFile(filename, content, type = 'text/plain') {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

document.getElementById('exportConfigJsBtn').addEventListener('click', () => {
  collectFormValues();
  persistState('Exported config.js for deployment!');
  const content = `// Generated by Portfolio Admin\nwindow.PORTFOLIO_CONFIG = ${JSON.stringify(state, null, 2)};\n`;
  downloadFile('config.js', content, 'application/javascript');
});

function exportJsonBackup() {
  collectFormValues();
  downloadFile('portfolio-backup.json', JSON.stringify(state, null, 2), 'application/json');
  showToast('JSON backup downloaded!');
}

document.getElementById('exportJsonBtn').addEventListener('click', exportJsonBackup);
document.getElementById('quickExportJsonBtn').addEventListener('click', exportJsonBackup);

document.getElementById('importJsonInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      state = { ...cloneDefaults(), ...imported };
      renderAll();
      persistState('Imported portfolio backup!');
    } catch (err) {
      alert('Invalid JSON backup file.');
    }
  };
  reader.readAsText(file);
});

document.getElementById('updatePassBtn').addEventListener('click', () => {
  const nextPass = document.getElementById('newPasscode').value.trim();
  if (nextPass.length < 4) {
    alert('Passcode must be at least 4 characters.');
    return;
  }
  localStorage.setItem(PASS_KEY, nextPass);
  document.getElementById('newPasscode').value = '';
  showToast('Admin passcode updated!');
});

document.getElementById('resetDefaultsBtn').addEventListener('click', () => {
  if (!confirm('Reset all portfolio customizations back to original defaults?')) return;
  localStorage.removeItem(STORAGE_KEY);
  state = cloneDefaults();
  renderAll();
  showToast('Reset to default portfolio content.');
});

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}
