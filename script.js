// ─── Progress Bar ────────────────────────────────────────────
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrolled / maxScroll * 100) + '%';
});

// ─── Navbar Scroll ───────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ─── Hamburger ───────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ─── Particles ───────────────────────────────────────────────
const particleContainer = document.getElementById('particles');
function createParticle() {
  const p = document.createElement('div');
  p.className = 'particle';
  const x = Math.random() * 100;
  const y = Math.random() * 100;
  const duration = 4 + Math.random() * 6;
  const delay = Math.random() * 4;
  const tx = (Math.random() - 0.5) * 300 + 'px';
  const ty = -(Math.random() * 400 + 100) + 'px';
  p.style.cssText = `left:${x}%;top:${y}%;animation-duration:${duration}s;animation-delay:${delay}s;--tx:${tx};--ty:${ty};`;
  if (Math.random() > 0.6) {
    p.style.background = Math.random() > 0.5 ? '#a855f7' : '#ec4899';
  }
  particleContainer.appendChild(p);
  setTimeout(() => p.remove(), (duration + delay) * 1000);
}
setInterval(createParticle, 400);
for (let i = 0; i < 10; i++) createParticle();

// ─── Reveal on Scroll ────────────────────────────────────────
const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));

// ─── Certificate Carousel ────────────────────────────────────
const slides = document.getElementById('certSlides');
const dots = document.querySelectorAll('.cert-dot');
let current = 0;
const total = 4;

function goTo(idx) {
  current = (idx + total) % total;
  slides.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
}
document.getElementById('cert-prev').addEventListener('click', () => goTo(current - 1));
document.getElementById('cert-next').addEventListener('click', () => goTo(current + 1));
dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

// Auto-advance
setInterval(() => goTo(current + 1), 5000);

// Touch swipe
let touchStartX = 0;
slides.addEventListener('touchstart', e => touchStartX = e.touches[0].clientX);
slides.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) goTo(current + (dx > 0 ? -1 : 1));
});

// ─── Project Filter ──────────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.style.display = show ? '' : 'none';
      if (show) {
        card.style.opacity = '0'; card.style.transform = 'scale(0.9)';
        requestAnimationFrame(() => {
          card.style.transition = 'opacity .4s ease, transform .4s ease';
          card.style.opacity = '1'; card.style.transform = 'scale(1)';
        });
      }
    });
  });
});

// ─── Contact Form ────────────────────────────────────────────
const form = document.getElementById('contactForm');
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toast-msg');

function showToast(msg, icon = '✅') {
  toast.querySelector('.toast-icon').textContent = icon;
  toastMsg.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email || !message) {
    showToast('Please fill all required fields.', '⚠️');
    return;
  }
  // Simulate sending
  const btn = document.getElementById('send-msg-btn');
  btn.textContent = 'Sending...';
  btn.style.opacity = '.7';
  setTimeout(() => {
    btn.innerHTML = `Send Message <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>`;
    btn.style.opacity = '1';
    form.reset();
    showToast('Message sent successfully! 🚀');
  }, 1500);
});

// ─── Typing Animation ────────────────────────────────────────
const roles = ['Full-Stack Developer', 'React Developer', 'Node.js Developer', 'Web Developer'];
let roleIdx = 0, charIdx = 0, deleting = false;
const roleEl = document.querySelector('.hero-role');

function typeRole() {
  const current = roles[roleIdx];
  if (!deleting) {
    roleEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeRole, 2200);
      return;
    }
  } else {
    roleEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 60 : 90);
}
setTimeout(typeRole, 1500);
