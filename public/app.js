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

const config = window.oferta;
function secure(link) {
  try {
    const url = new URL(link);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
}
const priced = Number.isFinite(config.cenaPLN) && config.cenaPLN > 0;
if (priced) {
  one('#price').textContent = config.cenaPLN.toLocaleString('pl-PL', {style:'currency', currency:'PLN'});
}
if (config.dostawa) all('.delivery').forEach(p => p.textContent = config.dostawa);
if (config.sprzedawca) one('#seller').textContent = config.sprzedawca;
if (config.kontakt) one('#contact').textContent = config.kontakt;
const docs = {terms:config.regulamin, privacy:config.prywatnosc, rights:config.prawaKonsumenta};
for (const [id, url] of Object.entries(docs)) {
  if (!secure(url)) continue;
  const link = document.createElement('a');
  link.href = url;
  link.textContent = 'Otwórz dokument';
  one('#' + id).replaceChildren(link);
}
const ready = secure(config.koszyk) && priced && config.dostawa.trim() &&
  config.sprzedawca.trim() && config.kontakt.trim() && Object.values(docs).every(secure);
if (ready) {
  all('.buy').forEach(link => link.href = config.koszyk);
} else {
  const demo = one('#demo');
  one('#oferta .buy').addEventListener('click', event => {
    event.preventDefault();
    demo.showModal();
  });
  one('#demo a').addEventListener('click', () => demo.close());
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
