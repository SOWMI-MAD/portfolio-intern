/**
 * app.js — Main Application Logic
 * 
 * Handles:
 * - Theme toggle (dark/light) with localStorage persistence
 * - Mobile navigation toggle
 * - Smooth scrolling
 * - Scroll-triggered reveal animations
 * - Dynamic rendering of all sections from data.js
 * - Fetching projects from backend API (with static fallback)
 */

// ──────── Configuration ────────
// Replace with your Vercel backend URL after deployment
const BACKEND_URL = 'https://your-backend.vercel.app/api';

// ──────── Theme Toggle ────────
function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  // Check saved preference or system preference
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');

  document.documentElement.setAttribute('data-theme', theme);
  updateThemeIcon(theme);

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  });
}

function updateThemeIcon(theme) {
  const toggle = document.getElementById('theme-toggle');
  toggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  toggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
}

// ──────── Mobile Navigation ────────
function initMobileNav() {
  const burger = document.getElementById('nav-burger');
  const links = document.getElementById('nav-links');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    links.classList.toggle('open');
  });

  // Close menu when a link is clicked
  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      links.classList.remove('open');
    });
  });
}

// ──────── Scroll Reveal Animation ────────
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ──────── Render Sections from PORTFOLIO Data ────────

/** Render the Hero section */
function renderHero() {
  const container = document.getElementById('hero-content');
  if (!container) return;

  container.innerHTML = `
    <p class="hero-greeting">${PORTFOLIO.greeting}</p>
    <h1 class="hero-name">${PORTFOLIO.firstName} <span class="highlight">Sivakumar</span></h1>
    <p class="hero-tagline">${PORTFOLIO.tagline}</p>
    <div class="hero-buttons">
      ${PORTFOLIO.heroButtons.map(btn =>
        `<a href="${btn.href}" class="btn ${btn.style}" ${btn.id ? `id="${btn.id}"` : ''}>${btn.text}</a>`
      ).join('')}
    </div>
  `;
}

/** Render the About section */
function renderAbout() {
  const textEl = document.getElementById('about-text');
  const statsEl = document.getElementById('about-stats');
  if (!textEl || !statsEl) return;

  textEl.innerHTML = PORTFOLIO.about.paragraphs
    .map(p => `<p>${p}</p>`).join('');

  statsEl.innerHTML = PORTFOLIO.about.stats
    .map(s => `
      <div class="stat-card">
        <div class="stat-number">${s.number}</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join('');
}

/** Render the Skills section */
function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  grid.innerHTML = PORTFOLIO.skills.map(cat => `
    <div class="skill-category reveal">
      <div class="skill-category-title">${cat.icon} ${cat.category}</div>
      <div class="skill-tags">
        ${cat.items.map(item => `<span class="skill-tag">${item}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

/** Render the Projects section */
function renderProjects(projects) {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  if (!projects || projects.length === 0) {
    grid.innerHTML = '<p style="text-align:center;color:var(--text-muted);">No projects yet.</p>';
    return;
  }

  grid.innerHTML = projects.map(proj => `
    <div class="project-card reveal">
      <div class="project-card-header">
        <span class="icon">📂</span>
        <div class="project-card-links">
          ${proj.link && proj.link !== '#' ? `<a href="${proj.link}" target="_blank" rel="noopener" aria-label="View project">🔗</a>` : ''}
        </div>
      </div>
      <div class="project-card-body">
        <h3>${proj.title}</h3>
        <p>${proj.description}</p>
        ${proj.highlights ? `
          <ul class="project-highlights">
            ${proj.highlights.map(h => `<li>${h}</li>`).join('')}
          </ul>
        ` : ''}
        <div class="project-tech">
          ${(proj.tech_stack || '').split(',').map(t => `<span>${t.trim()}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');

  // Re-observe new elements for scroll reveal
  initScrollReveal();
}

/** Render the Experience section */
function renderExperience() {
  const timeline = document.getElementById('experience-timeline');
  if (!timeline) return;

  timeline.innerHTML = PORTFOLIO.experience.map(exp => `
    <div class="timeline-item reveal">
      <div class="timeline-item-header">
        <div>
          <h3>${exp.role}</h3>
          <span class="company">${exp.company}</span>
        </div>
        <span class="date">${exp.date}</span>
      </div>
      <p>${exp.description}</p>
    </div>
  `).join('');
}

/** Render the Certifications section */
function renderCertifications() {
  const grid = document.getElementById('certs-grid');
  if (!grid) return;

  grid.innerHTML = PORTFOLIO.certifications.map(cert => `
    <div class="cert-card reveal">
      <div class="cert-icon">${cert.icon}</div>
      <div class="cert-info">
        <h3>${cert.title}</h3>
        <div class="cert-issuer">${cert.issuer}</div>
        <div class="cert-date">${cert.date}</div>
      </div>
    </div>
  `).join('');
}

/** Render the Achievements section */
function renderAchievements() {
  const grid = document.getElementById('achievements-grid');
  if (!grid) return;

  grid.innerHTML = PORTFOLIO.achievements.map(ach => `
    <div class="cert-card reveal">
      <div class="cert-icon">${ach.icon}</div>
      <div class="cert-info">
        <h3>${ach.title}</h3>
        <div class="cert-issuer">${ach.description}</div>
      </div>
    </div>
  `).join('');
}

// ──────── Fetch Projects from Backend ────────
/**
 * Tries to load projects from the backend API.
 * Falls back to static data from data.js if the API is unreachable.
 */
async function loadProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  // Show loading state
  grid.innerHTML = `
    <div style="grid-column:1/-1;text-align:center;padding:2rem;">
      <div class="spinner"></div>
      <p style="margin-top:1rem;color:var(--text-muted);">Loading projects...</p>
    </div>
  `;

  try {
    const res = await fetch(`${BACKEND_URL}/projects`);
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    // Use API data if available, otherwise fall back to static
    const projects = data.length > 0 ? data : PORTFOLIO.projects;
    renderProjects(projects);
  } catch (err) {
    // Fallback to static data — portfolio works even without backend
    console.info('Backend unavailable, using static project data.');
    renderProjects(PORTFOLIO.projects);
  }
}

// ──────── Initialize Everything ────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();

  // Render all static sections
  renderHero();
  renderAbout();
  renderSkills();
  renderExperience();
  renderCertifications();
  renderAchievements();

  // Load projects (async — tries API first, then static fallback)
  loadProjects();

  // Initialize scroll reveal after a small delay to let DOM settle
  requestAnimationFrame(() => initScrollReveal());
});
