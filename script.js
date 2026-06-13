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
const words = ['Data Analyst', 'Data Scientist', 'AI Enthusiast', 'Problem Solver'];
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

// ===== PARTICLE CANVAS =====
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.5 ? '255,0,128' : '0,212,255';
  }
  update() {
    this.x += this.speedX; this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
    ctx.fill();
  }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

function connectParticles() {
  for (let a = 0; a < particles.length; a++) {
    for (let b = a + 1; b < particles.length; b++) {
      const dx = particles[a].x - particles[b].x;
      const dy = particles[a].y - particles[b].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.strokeStyle = `rgba(255,0,128,${0.08 * (1 - dist / 100)})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  connectParticles();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate circular skill gauges
      entry.target.querySelectorAll('.circular-skill-card').forEach(card => {
        const percent = card.getAttribute('style').match(/--percent:(\d+)/)[1];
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
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Add visible class styles via JS
const style = document.createElement('style');
style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(style);

// Stagger children
document.querySelectorAll('.projects-grid, .cert-grid, .about-grid, .circular-skills-grid, .interactive-tools-grid').forEach(grid => {
  [...grid.children].forEach((child, i) => {
    child.style.transitionDelay = `${i * 0.08}s`;
  });
});

// ===== CONTACT FORM — Netlify Forms (with FormSubmit.co local fallback) =====
const CONTACT_EMAIL = 'gowthambk2006@gmail.com';

document.getElementById('contactForm').addEventListener('submit', async function(e) {
  // If running via file:// protocol, fallback to standard HTML form submission to FormSubmit.co
  // because Netlify Forms is not active locally.
  if (window.location.protocol === 'file:') {
    this.action = `https://formsubmit.co/${CONTACT_EMAIL}`;
    this.method = 'POST';
    
    // Ensure hidden configuration fields exist for FormSubmit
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
      subjectInput.value = 'New Message from Portfolio Website';
      this.appendChild(subjectInput);
    }
    
    // Allow the form to submit naturally
    return;
  }

  e.preventDefault();
  const btn = document.getElementById('sendBtn');
  const success = document.getElementById('formSuccess');
  const error = document.getElementById('formError');

  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;
  success.classList.remove('show');
  error && error.classList.remove('show');

  const formData = new FormData(this);

  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString()
    });

    if (res.ok) {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      btn.disabled = false;
      success.classList.add('show');
      this.reset();
      setTimeout(() => success.classList.remove('show'), 5000);
    } else {
      throw new Error('Server error');
    }
  } catch (err) {
    console.error(err);
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.disabled = false;
    if (error) error.classList.add('show');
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

