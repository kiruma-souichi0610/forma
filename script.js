const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const mobile = window.matchMedia('(max-width: 800px)');

function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

function syncMenu() {
  const focused = document.activeElement;
  toggleMenu(false);
  // Keep the tab order aligned with the visible header at each breakpoint.
  if (mobile.matches) {
    menu.after(nav);
    if (nav.contains(focused)) menu.focus();
  } else {
    document.querySelector('.brand').after(nav);
    if (focused === menu) nav.querySelector('a').focus();
    else if (nav.contains(focused)) focused.focus();
  }
}

syncMenu();
mobile.addEventListener('change', syncMenu);

document.addEventListener('click', event => {
  toggleMenu(menu.contains(event.target) && !nav.classList.contains('open'));
});

document.addEventListener('focusin', event => {
  if (nav.classList.contains('open') && event.target !== menu && !nav.contains(event.target)) {
    toggleMenu(false);
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const slides = document.querySelectorAll('.slides img');
const counter = document.querySelector('.counter');
const statusText = document.querySelector('.slide-status');
const [previous, next] = document.querySelectorAll('.controls button');
let current = 0;

function showSlide(step) {
  current = (current + step + slides.length) % slides.length;
  slides.forEach((slide, index) => {
    slide.classList.toggle('active', index === current);
    slide.setAttribute('aria-hidden', String(index !== current));
  });
  counter.querySelector('b').textContent = String(current + 1).padStart(2, '0');
  statusText.textContent = `Слайд ${current + 1} из ${slides.length}`;
  counter.style.setProperty('--progress', (current + 1) / slides.length * 100 + '%');
}

previous.addEventListener('click', () => showSlide(-1));
next.addEventListener('click', () => showSlide(1));
showSlide(0);
