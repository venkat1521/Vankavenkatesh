/* =============================================================
   VENKATESH VANKA PORTFOLIO — SCRIPT.JS
   Typing animation | Particles | Scroll effects | Hamburger
   Loading screen | Cursor glow | Back-to-top | Contact form
   ============================================================= */

'use strict';

/* ============================================================
   1. LOADING SCREEN
   ============================================================ */
window.addEventListener('load', () => {
  setTimeout(() => {
    const screen = document.getElementById('loading-screen');
    if (screen) screen.classList.add('hidden');
  }, 1900);
});

/* ============================================================
   2. CUSTOM CURSOR GLOW
   ============================================================ */
const cursorGlow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', (e) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});

// Enlarge cursor on interactive elements
document.querySelectorAll('a, button, input, textarea, [class*="card"], [class*="btn"]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (cursorGlow) { cursorGlow.style.width = '48px'; cursorGlow.style.height = '48px'; }
  });
  el.addEventListener('mouseleave', () => {
    if (cursorGlow) { cursorGlow.style.width = '28px'; cursorGlow.style.height = '28px'; }
  });
});

/* ============================================================
   3. SCROLL PROGRESS BAR
   ============================================================ */
const scrollBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  if (!scrollBar) return;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const pct = (window.scrollY / total) * 100;
  scrollBar.style.width = pct + '%';
}, { passive: true });

/* ============================================================
   4. NAVBAR — sticky + active link highlight
   ============================================================ */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled class
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }

  // Active section highlight
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}, { passive: true });

/* ============================================================
   5. HAMBURGER MENU
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-links');

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu?.classList.toggle('open');
});

// Close menu on link click
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    navMenu?.classList.remove('open');
  });
});

/* ============================================================
   6. SCROLL-REVEAL ANIMATIONS (IntersectionObserver)
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children slightly
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-animate]').forEach(el => revealObserver.observe(el));

/* ============================================================
   7. TYPING ANIMATION
   ============================================================ */
const typingEl = document.getElementById('typing-text');
const words = ['Web Developer', 'Frontend Developer', 'MCA Graduate', 'Creative Learner'];
let wordIdx = 0;
let charIdx = 0;
let isDeleting = false;

function type() {
  if (!typingEl) return;
  const word = words[wordIdx];
  const display = isDeleting ? word.substring(0, charIdx - 1) : word.substring(0, charIdx + 1);
  typingEl.textContent = display;
  isDeleting ? charIdx-- : charIdx++;

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIdx === word.length) {
    delay = 1600;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    wordIdx = (wordIdx + 1) % words.length;
    delay = 400;
  }
  setTimeout(type, delay);
}
// Start typing after loading screen hides
setTimeout(type, 2100);

/* ============================================================
   8. PARTICLE CANVAS ANIMATION
   ============================================================ */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r = Math.random() * 2 + 0.5;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? '59,130,246' : '6,182,212';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
      ctx.fill();
    }
  }

  const COUNT = 70;
  for (let i = 0; i < COUNT; i++) particles.push(new Particle());

  // Draw lines between nearby particles
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(59,130,246,${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ============================================================
   9. BACK TO TOP BUTTON
   ============================================================ */
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  backToTop?.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   10. CONTACT FORM SUBMISSION
   ============================================================ */
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const sendBtn = document.getElementById('send-btn');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) return;

  // Simulate sending
  sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  sendBtn.disabled = true;

  setTimeout(() => {
    sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    sendBtn.disabled = false;
    formSuccess?.classList.add('show');
    contactForm.reset();
    setTimeout(() => formSuccess?.classList.remove('show'), 5000);
  }, 1600);
});

/* ============================================================
   11. SMOOTH SCROLL for buttons/links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ============================================================
   12. CARD STAGGER ANIMATIONS (stat-cards, skill-cards, project-cards)
   ============================================================ */
(function staggerCards() {
  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const children = entry.target.querySelectorAll(
          '.stat-card, .skill-card, .project-card, .timeline-item'
        );
        children.forEach((child, i) => {
          child.style.transitionDelay = (i * 0.1) + 's';
          child.style.opacity = '0';
          child.style.transform = 'translateY(30px)';
          setTimeout(() => {
            child.style.opacity = '';
            child.style.transform = '';
            child.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
          }, 100 + i * 100);
        });
        staggerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.stats-grid, .skills-grid, .projects-grid, .timeline').forEach(grid => {
    staggerObserver.observe(grid);
  });
})();

/* ============================================================
   14. SKILLS TAB FILTER
   ============================================================ */
(function initSkillsFilter() {
  const tabs = document.querySelectorAll('.skills-tab');
  const cards = document.querySelectorAll('.sk-card');
  const grid = document.querySelector('.skills-cards');

  if (!tabs.length || !grid) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        if (match) {
          card.classList.remove('hidden');
          // Re-enable in DOM flow
          card.style.position = '';
          card.style.visibility = '';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();

(function heroGradient() {
  const hero = document.querySelector('.hero-section');
  if (!hero) return;
  let angle = 135;
  function animate() {
    angle = (angle + 0.15) % 360;
    hero.style.background = `
      linear-gradient(${angle}deg,
        #0F172A 0%,
        #0d1f3c 30%,
        #0a1628 60%,
        #0F172A 100%)
    `;
    requestAnimationFrame(animate);
  }
  animate();
})();
