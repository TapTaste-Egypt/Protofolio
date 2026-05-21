/* ============================================
   TAP TASTE PORTFOLIO — SCRIPT
   ============================================ */

// CUSTOM CURSOR
const cur = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top = my + 'px';
});

(function animRing() {
  rx += (mx - rx) * 0.11;
  ry += (my - ry) * 0.11;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, .lp-card, .project, .sg-item, .svc').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('expand'));
  el.addEventListener('mouseleave', () => ring.classList.remove('expand'));
});

// NAV SCROLL
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('stuck', window.scrollY > 50);
}, { passive: true });

// HAMBURGER
const burger = document.getElementById('burger');
const mobMenu = document.getElementById('mobMenu');
let open = false;
burger.addEventListener('click', () => {
  open = !open;
  mobMenu.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  const s = burger.querySelectorAll('span');
  if (open) {
    s[0].style.transform = 'rotate(45deg) translate(4.5px, 4.5px)';
    s[1].style.opacity = '0';
    s[2].style.transform = 'rotate(-45deg) translate(4.5px, -4.5px)';
  } else {
    s[0].style.transform = s[1].style.transform = s[2].style.transform = '';
    s[1].style.opacity = '';
  }
});
mobMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  open = false; mobMenu.classList.remove('open');
  document.body.style.overflow = '';
  burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}));

// INTERSECTION OBSERVER — REVEAL
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); ro.unobserve(e.target); } });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

// TRIGGER HERO REVEALS IMMEDIATELY
document.querySelectorAll('.hero .reveal').forEach(el => {
  setTimeout(() => el.classList.add('vis'), 120);
});

// PROGRESS BAR
const fillEl = document.querySelector('.ip-fill');
const ipSec = document.querySelector('.inprogress-section');
if (fillEl && ipSec) {
  const barObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        fillEl.style.width = fillEl.dataset.width + '%';
        barObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  barObs.observe(ipSec);
}

// SMOOTH SCROLLING
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }
  });
});

// PARALLAX GRID
window.addEventListener('scroll', () => {
  const grid = document.querySelector('.hero-bg-grid');
  if (grid) grid.style.transform = `translateY(${window.scrollY * 0.25}px)`;
}, { passive: true });
