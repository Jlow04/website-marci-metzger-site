const header = document.querySelector('[data-header]');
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

const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 30);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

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

const cookieNotice = document.querySelector('[data-cookie]');
if (localStorage.getItem('marci-cookie-accepted') === 'true') cookieNotice.hidden = true;
document.querySelector('[data-cookie-accept]').addEventListener('click', () => {
  localStorage.setItem('marci-cookie-accepted', 'true');
  cookieNotice.hidden = true;
});
