/* ================================================
   HOUSE OF NIHIRA — script.js
   ================================================ */

/* ══════════════════════════════════════
   1. LOADING SCREEN
══════════════════════════════════════ */
(function () {
  const loader = document.getElementById('loader');
  const pct    = document.getElementById('loaderPct');
  let p = 0;

  const iv = setInterval(() => {
    p += Math.random() * 18;
    if (p >= 100) {
      p = 100;
      clearInterval(iv);
      setTimeout(() => {
        loader.classList.add('hidden');
        initPage();
      }, 400);
    }
    pct.textContent = Math.floor(p) + '%';
  }, 120);
})();

/* Pause hero animation until loader finishes */
document.getElementById('heroContent').style.animationPlayState = 'paused';

function initPage() {
  document.getElementById('heroContent').style.animationPlayState = 'running';
  observeReveal();
  startCountdown();
}

/* ══════════════════════════════════════
   2. CUSTOM CURSOR
══════════════════════════════════════ */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  ring.style.left   = e.clientX + 'px';
  ring.style.top    = e.clientY + 'px';
});

/* Expand ring on interactive elements */
document.querySelectorAll('a, button, input').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width  = '55px';
    ring.style.height = '55px';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width  = '36px';
    ring.style.height = '36px';
  });
});

/* ══════════════════════════════════════
   3. FLOATING GOLD PARTICLES
══════════════════════════════════════ */
const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');
let W, H, particles = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor() { this.reset(); }

  reset() {
    this.x           = Math.random() * W;
    this.y           = Math.random() * H;
    this.size        = Math.random() * 1.5 + .3;
    this.speedY      = -(Math.random() * .4 + .1);
    this.speedX      = (Math.random() - .5) * .2;
    this.opacity     = Math.random() * .6 + .1;
    this.twinkle     = Math.random() * Math.PI * 2;
    this.twinkleSpeed = Math.random() * .03 + .01;
    this.gold        = Math.random() > .3;
  }

  update() {
    this.x       += this.speedX;
    this.y       += this.speedY;
    this.twinkle += this.twinkleSpeed;
    if (this.y < -5) { this.reset(); this.y = H + 5; }
  }

  draw() {
    const op = this.opacity * (.6 + .4 * Math.sin(this.twinkle));
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.gold
      ? `rgba(160,110,5,${op})`
      : `rgba(184,134,11,${op})`;
    ctx.fill();

    /* Cross sparkle on larger particles */
    if (this.size > 1.2) {
      ctx.strokeStyle = `rgba(150,100,5,${op * .6})`;
      ctx.lineWidth   = .5;
      ctx.beginPath();
      ctx.moveTo(this.x - this.size * 2, this.y);
      ctx.lineTo(this.x + this.size * 2, this.y);
      ctx.moveTo(this.x, this.y - this.size * 2);
      ctx.lineTo(this.x, this.y + this.size * 2);
      ctx.stroke();
    }
  }
}

/* Initialise 110 particles */
for (let i = 0; i < 110; i++) particles.push(new Particle());

function animParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animParticles);
}
animParticles();

/* ══════════════════════════════════════
   4. DIAMOND SPARKLE ON CLICK
══════════════════════════════════════ */
document.addEventListener('click', (e) => {
  for (let i = 0; i < 7; i++) createSparkle(e.clientX, e.clientY);
});

function createSparkle(x, y) {
  const s     = document.createElement('div');
  s.className = 'sparkle';

  const size  = Math.random() * 12 + 6;
  const angle = Math.random() * 360;
  const dist  = Math.random() * 40 + 10;
  const dur   = (Math.random() * .6 + .5) + 's';

  s.style.cssText = `
    left: ${x + Math.cos(angle * Math.PI / 180) * dist}px;
    top:  ${y + Math.sin(angle * Math.PI / 180) * dist}px;
    width: ${size}px;
    height: ${size}px;
    --dur: ${dur};
  `;

  s.innerHTML = `
    <svg viewBox="0 0 20 20" width="${size}" height="${size}" style="opacity:.9">
      <polygon points="10,1 19,8 10,19 1,8" fill="none" stroke="#E8C96D" stroke-width="1.2"/>
      <line x1="10" y1="1"  x2="10" y2="19" stroke="#E8C96D" stroke-width=".6" opacity=".5"/>
      <line x1="1"  y1="8"  x2="19" y2="8"  stroke="#E8C96D" stroke-width=".6" opacity=".5"/>
    </svg>`;

  document.body.appendChild(s);
  setTimeout(() => s.remove(), 900);
}

/* ══════════════════════════════════════
   5. NAVBAR — SCROLL BEHAVIOUR
══════════════════════════════════════ */
window.addEventListener('scroll', () => {
  document.getElementById('navbar')
    .classList.toggle('scrolled', window.scrollY > 60);
});

/* ══════════════════════════════════════
   6. COUNTDOWN TIMER
══════════════════════════════════════ */
function startCountdown() {
  /* Set your launch date here — currently 47 days from today */
  const target = new Date();
  target.setDate(target.getDate() + 47);
  target.setHours(0, 0, 0, 0);

  function tick() {
    const diff = target - Date.now();

    if (diff <= 0) {
      document.getElementById('countdown').innerHTML =
        '<span style="color:var(--gold);font-family:Cormorant Garamond,serif;font-size:1.5rem;font-style:italic">We are live!</span>';
      return;
    }

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    document.getElementById('cd-days').textContent  = String(d).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(h).padStart(2, '0');
    document.getElementById('cd-mins').textContent  = String(m).padStart(2, '0');
    document.getElementById('cd-secs').textContent  = String(s).padStart(2, '0');
  }

  tick();
  setInterval(tick, 1000);
}

/* ══════════════════════════════════════
   7. SCROLL REVEAL (Intersection Observer)
══════════════════════════════════════ */
function observeReveal() {
  const els = document.querySelectorAll('.reveal');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 150);
      }
    });
  }, { threshold: .1 });

  els.forEach(el => obs.observe(el));

  /* Trigger immediately for elements already in view */
  setTimeout(() => {
    els.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) el.classList.add('visible');
    });
  }, 100);
}

/* ══════════════════════════════════════
   8. EMAIL NOTIFY BUTTON
══════════════════════════════════════ */
function handleNotify() {
  const input = document.getElementById('emailInput');
  const msg   = document.getElementById('successMsg');
  const email = input.value.trim();

  /* Validate email */
  if (!email || !email.includes('@')) {
    input.style.borderBottom = '1px solid rgba(255,80,80,.5)';
    input.focus();
    return;
  }

  input.style.borderBottom = '';
  msg.classList.add('show');
  input.value = '';

  /* Burst sparkles from the Notify Me button */
  const btn = document.querySelector('.btn-notify');
  const r   = btn.getBoundingClientRect();
  for (let i = 0; i < 12; i++) {
    createSparkle(r.left + r.width / 2, r.top + r.height / 2);
  }

  /* Auto-hide success message after 5 seconds */
  setTimeout(() => msg.classList.remove('show'), 5000);
}

/* Allow pressing Enter inside the email input */
document.getElementById('emailInput')
  .addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleNotify();
  });