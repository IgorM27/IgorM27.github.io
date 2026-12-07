const menu = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Открыть меню');
  mobileNav.hidden = true;
}
menu.addEventListener('click', () => {
  if (!mobileNav.hidden) return closeMenu();
  menu.setAttribute('aria-expanded', 'true');
  menu.setAttribute('aria-label', 'Закрыть меню');
  mobileNav.hidden = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!mobileNav.hidden && !event.target.closest('.header')) closeMenu();
});
matchMedia('(min-width:681px)').addEventListener('change',closeMenu);

const photos = Array.from(document.querySelectorAll('.hero-photo'));
if (photos.length) {
  let index = 0;
  document.querySelectorAll('[data-slide]').forEach(button => button.addEventListener('click', () => {
    photos[index].classList.remove('active');
    photos[index].setAttribute('aria-hidden','true');
    index = (index + Number(button.dataset.slide) + photos.length) % photos.length;
    photos[index].classList.add('active');
    photos[index].removeAttribute('aria-hidden');
    document.querySelector('[data-slide-index]').textContent = String(index + 1).padStart(2, '0');
    document.querySelector('[data-slide-caption]').textContent = photos[index].dataset.caption;
  }));
}

const search = document.querySelector('.search-box input');
if (search) {
  const buttons = [...document.querySelectorAll('[data-filter]')];
  let group = 'Все услуги';
  const normalize = s => s.toLocaleLowerCase('ru').replaceAll('ё','е').trim();
  function applyFilter() {
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    let matches = 0;
    for (const section of document.querySelectorAll('[data-group]')) {
      let found = 0;
      for (const card of section.querySelectorAll('[data-search]')) {
        const text = normalize(card.dataset.search);
        card.hidden = (group !== 'Все услуги' && group !== section.dataset.group) || !words.every(word => text.includes(word));
        if (!card.hidden) found++;
      }
      section.hidden = !found;
      matches += found;
    }
    document.querySelector('.no-results').hidden = matches > 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    group = button.dataset.filter;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    applyFilter();
  }));
  search.addEventListener('input', applyFilter);
}

