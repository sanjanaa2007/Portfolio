// ── Bubble Cursor ──────────────────────────────────────────────
const canvas = document.getElementById('bubbleCanvas');
const ctx = canvas.getContext('2d');
let bubbles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

document.addEventListener('mousemove', (e) => {
  for (let i = 0; i < 2; i++) {
    bubbles.push({
      x: e.clientX,
      y: e.clientY,
      r: Math.random() * 14 + 4,
      alpha: 0.55,
      vx: (Math.random() - 0.5) * 1.2,
      vy: (Math.random() - 0.8) * 1.5,
      color: `hsl(${100 + Math.random() * 60}, 55%, ${60 + Math.random() * 20}%)`
    });
  }
});

function animateBubbles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  bubbles = bubbles.filter(b => b.alpha > 0.02);
  bubbles.forEach(b => {
    b.x += b.vx;
    b.y += b.vy;
    b.alpha -= 0.012;
    b.r *= 0.99;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.strokeStyle = b.color.replace('hsl', 'hsla').replace(')', `, ${b.alpha})`);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = b.color.replace('hsl', 'hsla').replace(')', `, ${b.alpha * 0.18})`);
    ctx.fill();
  });
  requestAnimationFrame(animateBubbles);
}
animateBubbles();

// ── Sticky Nav ─────────────────────────────────────────────────
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveLink();
});

// ── Mobile Menu ────────────────────────────────────────────────
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  burger.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('active');
  });
});

// ── Active nav link on scroll ───────────────────────────────────
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const h = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + h);
  });
}

// ── Scroll Reveal ──────────────────────────────────────────────
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.12 });
reveals.forEach(el => revealObserver.observe(el));

// ── Skill bar animation ─────────────────────────────────────────
const bars = document.querySelectorAll('.skill-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = e.target.getAttribute('data-w');
      e.target.style.width = target;
    }
  });
}, { threshold: 0.3 });
bars.forEach(b => barObserver.observe(b));

// ── Typed tagline ───────────────────────────────────────────────
const taglineEl = document.getElementById('tagline');
const text = '"exploring knowledge, building my future"';
let idx = 0;
function typeIt() {
  if (idx <= text.length) {
    taglineEl.textContent = text.slice(0, idx);
    idx++;
    setTimeout(typeIt, 45);
  }
}
setTimeout(typeIt, 800);

// ── Contact form ────────────────────────────────────────────────
const form = document.getElementById('contactForm');
const toast = document.getElementById('toast');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.querySelector('#cName').value.trim();
  const email = form.querySelector('#cEmail').value.trim();
  const msg = form.querySelector('#cMsg').value.trim();
  if (!name || !email || !msg) return;
  toast.textContent = `Thank you, ${name}! Your message has been received. 🌿`;
  toast.classList.add('show');
  form.reset();
  setTimeout(() => toast.classList.remove('show'), 4000);
});

// ── Year ────────────────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();
