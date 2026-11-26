const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
menuToggle.addEventListener('click', () => {
  mobileMenu.showModal();
  menuToggle.setAttribute('aria-expanded', 'true');
});
mobileMenu.addEventListener('close', () => menuToggle.setAttribute('aria-expanded', 'false'));
matchMedia(isEnglish ? '(max-width: 960px)' : '(max-width: 820px)').addEventListener('change', event => {
  if (!event.matches && mobileMenu.open) mobileMenu.close();
});

const mapPreview = document.querySelector('.map-preview');
if (mapPreview) {
  const dialog = document.querySelector('.market-map dialog');
  const mapImage = dialog.querySelector('img');
  let zoom = 1;
  mapPreview.addEventListener('click', () => dialog.showModal());
  dialog.querySelectorAll('[data-zoom]').forEach(button => {
    button.addEventListener('click', () => {
      zoom = Math.max(1, Math.min(3, zoom + Number(button.dataset.zoom)));
      mapImage.style.width = `${zoom * 100}%`;
    });
  });
}


const backTop = document.querySelector('.back-top');
let previousY = Math.max(0, window.scrollY);
let hideBackTop;
window.addEventListener('scroll', () => {
  const currentY = Math.max(0, window.scrollY);
  clearTimeout(hideBackTop);
  backTop.hidden = currentY <= 220 || currentY <= previousY;
  if (!backTop.hidden) {
    hideBackTop = setTimeout(() => {
      if (document.activeElement !== backTop) backTop.hidden = true;
    }, 2200);
  }
  previousY = currentY;
}, { passive: true });
backTop.addEventListener('blur', () => { backTop.hidden = true; });
backTop.addEventListener('click', () => {
  document.querySelector('#header .logo').focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
});
