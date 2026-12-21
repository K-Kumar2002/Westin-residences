const menuButton = document.querySelector('.menu-toggle');
const menuClose = document.querySelector('.menu-close');
const navigation = document.querySelector('#navigation');
const header = document.querySelector('.header');
const backToTop = document.querySelector('.back-to-top');
const favoritesButton = document.querySelector('.favorites-toggle');

function setMenuOpen(isOpen, restoreFocus = false) {
  navigation.classList.toggle('open', isOpen);
  navigation.setAttribute('aria-hidden', String(!isOpen));
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  document.body.classList.toggle('menu-open', isOpen);
  if (isOpen) menuClose.focus();
  else if (restoreFocus) menuButton.focus();
}

menuButton.addEventListener('click', () => setMenuOpen(!navigation.classList.contains('open')));
menuClose.addEventListener('click', () => setMenuOpen(false, true));

navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', event => {
  if (!navigation.classList.contains('open')) return;
  if (event.key === 'Escape') {
    setMenuOpen(false, true);
    return;
  }
  if (event.key === 'Tab') {
    const focusable = [...navigation.querySelectorAll('a[href], button:not([disabled])')];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !navigation.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !navigation.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }
});

if (favoritesButton) {
  favoritesButton.addEventListener('click', () => {
    const isSaved = favoritesButton.getAttribute('aria-pressed') !== 'true';
    favoritesButton.setAttribute('aria-pressed', String(isSaved));
    favoritesButton.setAttribute('aria-label', isSaved ? 'Remove from favorites' : 'Add to favorites');
  });
}

const heroSection = document.querySelector('.hero');
const chipsRow = document.querySelector('.pd-chips-row');
const chipBar = document.querySelector('.pd-chips');
const chipLinks = [...document.querySelectorAll('.pd-chips a[href^="#"]')];
const chipTargets = chipLinks
  .map(link => ({ link, section: document.querySelector(link.getAttribute('href')) }))
  .filter(item => item.section);
let lastActiveChip = null;

function scrollActiveChipIntoView(active) {
  if (!active || !chipsRow || chipsRow.scrollWidth <= chipsRow.clientWidth) return;
  const targetLeft = active.offsetLeft - (chipsRow.clientWidth - active.offsetWidth) / 2;
  const maxScroll = chipsRow.scrollWidth - chipsRow.clientWidth;
  const clampedLeft = Math.max(0, Math.min(targetLeft, maxScroll));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  chipsRow.scrollTo({ left: clampedLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
}

function updateHeader() {
  document.documentElement.style.setProperty('--nav-offset', `${header.offsetHeight}px`);
  header.classList.toggle('is-scrolled', window.scrollY > 24);
  backToTop.classList.toggle('is-visible', window.scrollY > 420);

  const compact = isCompactNav();
  const chipsStuck = compact && heroSection ? heroSection.getBoundingClientRect().bottom <= 0 : false;
  document.body.classList.toggle('chips-stuck', chipsStuck);

  if (chipTargets.length) {
    const chipHeight = chipBar ? chipBar.offsetHeight : 48;
    const offset = (chipsStuck ? 0 : header.offsetHeight) + chipHeight + 32;
    let active = null;
    for (const item of chipTargets) {
      if (item.section.getBoundingClientRect().top <= offset) active = item.link;
    }
    chipLinks.forEach(link => link.classList.toggle('is-active', link === active));
    if (active !== lastActiveChip) {
      lastActiveChip = active;
      scrollActiveChipIntoView(active);
    }
  }
}

const isCompactNav = () => window.matchMedia('(max-width: 1040px)').matches;

function syncNavAria() {
  if (!isCompactNav()) {
    navigation.setAttribute('aria-hidden', 'false');
    if (navigation.classList.contains('open')) setMenuOpen(false);
  } else {
    navigation.setAttribute('aria-hidden', String(!navigation.classList.contains('open')));
  }
}

updateHeader();
syncNavAria();
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(updateHeader);
}
window.addEventListener('load', updateHeader, { passive: true });
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', () => {
  updateHeader();
  syncNavAria();
}, { passive: true });
