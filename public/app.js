const one = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);

const toggle = one('.toggle');
const menu = one('#menu');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

function checkoutUrl(link) {
  try {
    const url = new URL(link);
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
  } catch {
    return null;
  }
}

const checkout = checkoutUrl(window.linkNaffy);
if (checkout) {
  all('.buy').forEach(link => {
    link.href = checkout;
    link.removeAttribute('aria-disabled');
    link.removeAttribute('role');
  });
}

const viewer = one('#viewer');
const sheet = one('.sheet');
const image = one('.sheet img');
const pages = [...all('[data-page]')];
const [previous, next, zoom] = all('.tools button');
let index = 0;
function magnify(enabled) {
  sheet.classList.toggle('zoom', enabled);
  zoom.setAttribute('aria-pressed', String(enabled));
  zoom.setAttribute('aria-label', enabled ? 'Pomniejsz' : 'Powiększ');
  sheet.scrollTo(0, 0);
}
function showPage(n) {
  index = (n + pages.length) % pages.length;
  const page = pages[index];
  const preview = page.querySelector('img');
  image.src = preview.src;
  image.alt = preview.alt;
  one('.tools span').textContent = 'Strona ' + page.dataset.page + ' z 31';
  magnify(false);
}
pages.forEach((button, n) => button.addEventListener('click', () => {
  showPage(n);
  viewer.showModal();
}));
previous.onclick = () => showPage(index - 1);
next.onclick = () => showPage(index + 1);
zoom.onclick = image.onclick = () => magnify(!sheet.classList.contains('zoom'));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') previous.click();
  if (event.key === 'ArrowRight') next.click();
});
all('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    }
  });
  all('article, .samples button, .split > div:not(.bill,.book)').forEach(element => observer.observe(element));
}
