// /?site=noon goes to /noon/. Only names on this page are followed.
const names = [...document.querySelectorAll('.names a')];
const asked = new URLSearchParams(location.search).get('site');
const hit = asked && names.find(a => a.getAttribute('href') === asked.toLowerCase() + '/');
if (hit) location.replace(hit.href);

// Pointing at a name turns the page that site's colour and shows its picture, on the side the name is not.
const root = document.documentElement, body = document.body, peek = document.querySelector('.peek'), picture = peek.firstElementChild;
let on = null;
function pick(a) {
  if (a === on) return;
  on?.classList.remove('on'); on = a;
  body.classList.toggle('pick', !!a);
  if (!a) { root.style.removeProperty('--bg'); root.style.removeProperty('--fg'); return; }
  a.classList.add('on');
  root.style.setProperty('--bg', a.dataset.bg); root.style.setProperty('--fg', a.dataset.fg);
  const box = a.getBoundingClientRect();
  peek.classList.toggle('left', box.left + box.width / 2 > innerWidth / 2);
  peek.classList.toggle('high', box.top + box.height / 2 > innerHeight / 2);
  root.style.setProperty('--top', Math.max(16, list.getBoundingClientRect().top) + 'px');
  picture.src = 'home/shots/' + a.getAttribute('href').slice(0, -1) + '.webp';
}
const list = document.querySelector('.names');
if (matchMedia('(hover:hover)').matches) {
  list.addEventListener('pointerover', e => { const a = e.target.closest('a'); if (a) pick(a); });
  list.addEventListener('pointerleave', () => pick(null));
}
list.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) pick(e.target); });
list.addEventListener('focusout', () => pick(null));
addEventListener('pageshow', () => pick(null));

// The typeface can be drawn wider, so each row of names is widened until it fills the line.
function fill() {
  const items = [...list.children], rows = new Map();
  for (const li of items) li.style.removeProperty('--w');
  list.style.flexWrap = 'wrap';
  for (const li of items) { const y = li.offsetTop; rows.set(y, [...(rows.get(y) || []), li]); }
  const gap = parseFloat(getComputedStyle(list).columnGap), room = list.clientWidth - 1, sizes = [];
  for (const row of rows.values()) {
    let low = 100, high = 125;
    for (let i = 0; i < 7; i++) {
      const mid = (low + high) / 2;
      for (const li of row) li.style.setProperty('--w', mid + '%');
      row.reduce((sum, li) => sum + li.getBoundingClientRect().width, gap * (row.length - 1)) <= room ? low = mid : high = mid;
    }
    for (const li of row) li.style.setProperty('--w', '100%');
    sizes.push([row, low]);
  }
  for (const [row, w] of sizes) for (const li of row) li.style.setProperty('--w', w + '%');
}
document.fonts.load('700 80px Anek').then(() => {
  fill();
  let width = innerWidth, height = innerHeight, timer;
  addEventListener('resize', () => { if (innerWidth === width && Math.abs(innerHeight - height) < 120) return; width = innerWidth; height = innerHeight; clearTimeout(timer); timer = setTimeout(fill, 80); });
});
