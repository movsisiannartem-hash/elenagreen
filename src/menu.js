const menu = document.querySelector('#mobile-menu');
const toggle = document.querySelector('.menu-toggle');
const closeButton = menu.querySelector('.menu-close');
const desktopNav = document.querySelector('.desktop-nav');
const menuLinks = menu.querySelector('.menu-links');
const compactViewport = matchMedia('(max-width: 767px), (max-width: 900px) and (orientation: portrait)');

if (import.meta.env.DEV) {
  const previewYear = document.createElement('span');
  previewYear.lang = 'en';
  previewYear.textContent = 'Est. 2010';
  document.querySelector('.hero-notes').append(previewYear);
}

menuLinks.replaceChildren(...Array.from(desktopNav.children, (link) => link.cloneNode(true)));

toggle.addEventListener('click', () => {
  menu.showModal();
  toggle.setAttribute('aria-expanded', 'true');
});

closeButton.addEventListener('click', () => menu.close());

menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) menu.close();
});

menu.addEventListener('close', () => {
  toggle.setAttribute('aria-expanded', 'false');
  if (compactViewport.matches) toggle.focus({ preventScroll: true });
});

compactViewport.addEventListener('change', (event) => {
  if (!event.matches && menu.open) {
    menu.close();
    desktopNav.querySelector('a').focus({ preventScroll: true });
  }
});
