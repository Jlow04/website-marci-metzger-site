document.documentElement.classList.add('js');
const header = document.querySelector('[data-header]');
const progress = document.querySelector('[data-scroll-progress]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-menu]');

const closeMenu = () => {
  menu.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
};

menuToggle.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('[data-menu] a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('click', (event) => {
  if (menu.classList.contains('is-open') && !menu.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const sectionLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const sections = sectionLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
let scrollFrame = null;
const updateScrollUI = () => {
  header.classList.toggle('is-scrolled', window.scrollY > 30);
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  progress.style.setProperty('--scroll-progress', ratio);
  const current = sections.reduce((active, section) => window.scrollY + 140 >= section.offsetTop ? section : active, sections[0]);
  sectionLinks.forEach((link) => {
    const isActive = current && link.getAttribute('href') === `#${current.id}`;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scrollFrame = null;
};
const requestScrollUI = () => { if (scrollFrame === null) scrollFrame = window.requestAnimationFrame(updateScrollUI); };
updateScrollUI();
window.addEventListener('scroll', requestScrollUI, { passive: true });
window.addEventListener('resize', requestScrollUI);

const heroImages = [...document.querySelectorAll('[data-hero-image]')];
const heroCopies = [...document.querySelectorAll('[data-hero-copy]')];
const heroDots = [...document.querySelectorAll('[data-hero-dot]')];
let heroIndex = 0;
let heroTimer;
let heroPaused = false;
let dotClickInProgress = false;

const showHeroSlide = (index) => {
  heroIndex = (index + heroImages.length) % heroImages.length;
  heroImages.forEach((image, itemIndex) => image.classList.toggle('is-active', itemIndex === heroIndex));
  heroCopies.forEach((copy, itemIndex) => copy.classList.toggle('is-active', itemIndex === heroIndex));
  heroDots.forEach((dot, itemIndex) => {
    dot.classList.toggle('is-active', itemIndex === heroIndex);
    dot.setAttribute('aria-pressed', String(itemIndex === heroIndex));
  });
};

const restartHero = () => {
  window.clearInterval(heroTimer);
  if (!heroPaused && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) heroTimer = window.setInterval(() => showHeroSlide(heroIndex + 1), 6500);
};

heroDots.forEach((dot, index) => dot.addEventListener('click', () => {
  dotClickInProgress = true;
  showHeroSlide(index);
  restartHero();
}));

document.querySelector('.hero-dots').addEventListener('focusin', () => {
  if (dotClickInProgress) {
    // this focus was caused by the mouse click above, not real keyboard navigation
    dotClickInProgress = false;
    return;
  }
  heroPaused = true;
  restartHero();
});

document.querySelector('.hero-dots').addEventListener('focusout', (event) => {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    heroPaused = false;
    restartHero();
  }
});

showHeroSlide(0);
restartHero();

const revealTargets = document.querySelectorAll('.trust-strip-inner, .section-heading, .intro-grid > div, .stat-row > div, .about-highlights, .sold-story, .service-card, .listing-search, .listing-band, .gallery-item, .proceeds-grid > *, .contact-grid > *, .map-panel, .trust-row, .footer-top, .footer-bottom');
revealTargets.forEach((element, index) => {
  element.classList.add('reveal');
  if (element.querySelector('img')) element.classList.add('reveal-image');
  if (element.matches('.service-card, .gallery-item, .stat-row > div')) element.style.setProperty('--stagger', index % 4);
});
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px' });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else revealTargets.forEach((element) => element.classList.add('is-visible'));

const modal = document.querySelector('[data-lightbox-modal]');
const modalImage = document.querySelector('[data-lightbox-image]');
const galleryItems = [...document.querySelectorAll('[data-lightbox]')];
let activeGalleryIndex = 0;
let lastGalleryTrigger = null;
const showGalleryImage = (index) => {
  activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[activeGalleryIndex];
  modalImage.src = item.dataset.lightbox;
  modalImage.alt = item.querySelector('img').alt;
};
const closeLightbox = () => {
  modal.hidden = true;
  modalImage.src = '';
  document.body.style.overflow = '';
  lastGalleryTrigger?.focus();
};

galleryItems.forEach((item, index) => item.addEventListener('click', () => {
  lastGalleryTrigger = item;
  showGalleryImage(index);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}));
document.querySelector('[data-lightbox-close]').addEventListener('click', closeLightbox);
document.querySelector('[data-lightbox-prev]').addEventListener('click', () => showGalleryImage(activeGalleryIndex - 1));
document.querySelector('[data-lightbox-next]').addEventListener('click', () => showGalleryImage(activeGalleryIndex + 1));
modal.addEventListener('click', (event) => { if (event.target === modal) closeLightbox(); });
document.addEventListener('keydown', (event) => {
  if (modal.hidden) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showGalleryImage(activeGalleryIndex - 1);
  if (event.key === 'ArrowRight') showGalleryImage(activeGalleryIndex + 1);
});

const form = document.querySelector('[data-contact-form]');
const formStatus = document.querySelector('[data-form-status]');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    formStatus.textContent = 'Please complete the highlighted fields.';
    form.reportValidity();
    return;
  }
  formStatus.textContent = 'Thanks. Your message is ready for the team to receive.';
  form.reset();
});

const listingForm = document.querySelector('[data-listing-form]');
const listingStatus = document.querySelector('[data-listing-status]');
listingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  listingStatus.textContent = 'Opening the current listings page with your preferences ready to refine.';
  window.setTimeout(() => window.open('https://marcimetzger.com/listings', '_blank', 'noopener'), 250);
});

const proceedsForm = document.querySelector('[data-proceeds-form]');
const proceedsOutput = document.querySelector('[data-proceeds-output]');
const proceedsCurrency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const updateProceeds = () => {
  const salePrice = Number(proceedsForm.elements['sale-price'].value) || 0;
  const mortgagePayoff = Number(proceedsForm.elements['mortgage-payoff'].value) || 0;
  const sellingCosts = Number(proceedsForm.elements['selling-costs'].value) || 0;
  const repairs = Number(proceedsForm.elements.repairs.value) || 0;
  const proceeds = salePrice - mortgagePayoff - (salePrice * sellingCosts / 100) - repairs;
  proceedsOutput.textContent = proceedsCurrency.format(proceeds);
};
proceedsForm.addEventListener('input', updateProceeds);
updateProceeds();

const cookieNotice = document.querySelector('[data-cookie]');
if (localStorage.getItem('marci-cookie-accepted') === 'true') cookieNotice.hidden = true;
document.querySelector('[data-cookie-accept]').addEventListener('click', () => {
  localStorage.setItem('marci-cookie-accepted', 'true');
  cookieNotice.hidden = true;
});