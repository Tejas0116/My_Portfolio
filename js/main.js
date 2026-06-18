/* =============================================
   main.js — Tejas Kesarkar Portfolio
   ============================================= */

// ─── CURSOR GLOW ───────────────────────────────
const glow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});


// ─── ACTIVE NAV ON SCROLL ──────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.45 });

sections.forEach(s => navObserver.observe(s));


// ─── SCROLL REVEAL ─────────────────────────────
const revealEls = document.querySelectorAll(
  '.skill-category, .project-card, .stat-card, .timeline-card, .contact-item, .about-card, .about-stat'
);

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 70);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));


// ─── HAMBURGER MENU ────────────────────────────
const hamburger = document.getElementById('hamburger');
const navMenu   = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Close menu on link click
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('active');
  });
});


// ─── DARK / LIGHT THEME TOGGLE ─────────────────
const themeBtn = document.getElementById('themeToggle');
let isDark = localStorage.getItem('theme') !== 'light';

const darkVars = {
  '--bg-primary':    '#020817',
  '--bg-secondary':  '#0a1628',
  '--bg-card':       '#0d1f3c',
  '--text-primary':  '#f0f6ff',
  '--text-secondary':'#94a3b8',
  '--text-muted':    '#64748b',
};

const lightVars = {
  '--bg-primary':    '#f0f4ff',
  '--bg-secondary':  '#e6eaf5',
  '--bg-card':       '#d8e2f8',
  '--text-primary':  '#0d1830',
  '--text-secondary':'#374160',
  '--text-muted':    '#6b7399',
};

function applyTheme(dark) {
  themeBtn.textContent = dark ? '🌙' : '☀️';
  const vars = dark ? darkVars : lightVars;
  Object.entries(vars).forEach(([k, v]) => {
    document.documentElement.style.setProperty(k, v);
  });
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

// Apply initial theme
applyTheme(isDark);

themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  applyTheme(isDark);
});


// ─── TYPING ANIMATION ──────────────────────────
const roles   = ['Java Full Stack Developer', 'Spring Boot Engineer', 'MCA Student', 'Web App Builder'];
const heroTag = document.getElementById('heroTag');
const iconSVG = heroTag.querySelector('svg').outerHTML;

let roleIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    heroTag.innerHTML = iconSVG + ' ' + current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
  } else {
    charIndex--;
    heroTag.innerHTML = iconSVG + ' ' + current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, deleting ? 45 : 80);
}

setTimeout(typeEffect, 1200);


// ─── SMOOTH SCROLL FOR ANCHOR LINKS ───────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ─── CONTACT FORM SUBMIT (demo) ────────────────
const sendBtn = document.querySelector('.contact-form .btn-primary');
if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) { valid = false; input.style.borderColor = '#ef4444'; }
      else input.style.borderColor = '';
    });

    if (valid) {
      sendBtn.textContent = '✅ Message Sent!';
      sendBtn.style.background = '#16a34a';
      setTimeout(() => {
        sendBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message`;
        sendBtn.style.background = '';
        inputs.forEach(i => i.value = '');
      }, 3000);
    }
  });
}
