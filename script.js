
'use strict';

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ──────────────────────────────────────────────
   1. STICKY HEADER (NO FLICKER FIX)
────────────────────────────────────────────── */
function initStickyHeader() {
  const stickyHeader = $('#stickyHeader');
  const mainNav = $('#mainNav');
  if (!stickyHeader || !mainNav) return;

  let ticking = false;
  let lastScroll = 0;

  function update() {
    const scrollY = window.scrollY;

    
    if (Math.abs(scrollY - lastScroll) < 2) return;
    lastScroll = scrollY;

   
    if (scrollY > 160) {
      stickyHeader.classList.add('visible');
    } else if (scrollY < 100) {
      stickyHeader.classList.remove('visible');
    }

    mainNav.classList.toggle('scrolled', scrollY > 10);
  }

  update();

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  }, { passive: true });
}

/* ──────────────────────────────────────────────
   2. MOBILE NAV
────────────────────────────────────────────── */
function initMobileNav() {
  const hamburger = $('#hamburgerBtn');
  const navMenu = $('#navMenu');
  if (!hamburger || !navMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('nav-open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove('nav-open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ──────────────────────────────────────────────
   3. DROPDOWN
────────────────────────────────────────────── */
function initNavDropdown() {
  const btn = $('#productsBtn');
  const dropdown = $('#productsDropdown');
  if (!btn || !dropdown) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });

  document.addEventListener('click', () => {
    dropdown.classList.remove('open');
  });
}

/* ──────────────────────────────────────────────
   4. CAROUSEL (STABLE)
────────────────────────────────────────────── */
function initCarousel() {
  const track = $('#carouselTrack');
  if (!track) return;

  const slides = $$('.carousel__slide', track);
  let index = 0;

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  $('#prevBtn')?.addEventListener('click', () => goTo(index - 1));
  $('#nextBtn')?.addEventListener('click', () => goTo(index + 1));
}

/* ──────────────────────────────────────────────
   5. FAQ
────────────────────────────────────────────── */
function initFaq() {
  $$('.faq-item').forEach((item) => {
    const btn = $('.faq-item__question', item);
    const ans = $('.faq-item__answer', item);

    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';

      $$('.faq-item__question').forEach(b => b.setAttribute('aria-expanded', 'false'));
      $$('.faq-item__answer').forEach(a => a.hidden = true);

      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        ans.hidden = false;
      }
    });
  });
}

/* ──────────────────────────────────────────────
   6. SMOOTH SCROLL (FIXED — NO JUMP)
────────────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

     
      if (href === '#') {
        e.preventDefault();
        return;
      }

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navH = $('#mainNav')?.offsetHeight || 0;

      window.scrollTo({
        top: target.offsetTop - navH - 10,
        behavior: 'smooth'
      });

     
      $('#navMenu')?.classList.remove('nav-open');
      $('#hamburgerBtn')?.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ──────────────────────────────────────────────
   INIT
────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileNav();
  initNavDropdown();
  initCarousel();
  initFaq();
  initSmoothScroll();
});