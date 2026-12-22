document.documentElement.classList.remove('no-js');

// Personal details come from my-details.js. The HTML keeps a copy as a fallback.
const my = window.MY_DETAILS;
if (my) {
  const all = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
  const make = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
  all('[data-my]', el => { if (my[el.dataset.my]) el.textContent = my[el.dataset.my]; });
  all('[data-my-link]', el => {
    const key = el.dataset.myLink;
    if (my[key]) el.href = key === 'email' ? `mailto:${my.email}?subject=Portfolio%20enquiry` : my[key];
  });
  all('[data-my-url]', el => { if (my[el.dataset.myUrl]) el.textContent = my[el.dataset.myUrl].replace(/^https?:\/\/(www\.)?/, ''); });
  if (my.skills) all('[data-my-skills]', el => el.replaceChildren(...Object.entries(my.skills).map(([area, list]) => {
    const row = document.createElement('div');
    row.append(make('dt', area), make('dd', list));
    return row;
  })));
  all('[data-my-list]', el => {
    const items = my[el.dataset.myList] || [];
    el.hidden = !items.length;
    el.querySelector('ul').replaceChildren(...items.map(x => {
      const li = document.createElement('li');
      li.append(make('h3', x.title), make('p', [x.place, x.dates].filter(Boolean).join(', ')));
      if (Array.isArray(x.details)) {
        const points = make('ul', '');
        points.className = 'points';
        points.append(...x.details.map(t => make('li', t)));
        li.append(points);
      } else if (x.details) li.append(make('p', x.details));
      return li;
    }));
  });
  all('[data-my-pdf]', el => { el.hidden = !my.cvPdf; if (my.cvPdf) el.href = my.cvPdf; });
  if (my.name) document.title = document.title.replace('Israel Obiomah', my.name);
}
document.querySelectorAll('[data-print]').forEach(b => { b.hidden = false; b.addEventListener('click', () => window.print()); });

// Mobile navigation
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const setMenu = open => {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
};
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
});

document.getElementById('year').textContent = new Date().getFullYear();

// Screenshot viewer. Without JavaScript, each link simply opens the image.
const shots = [...document.querySelectorAll('a.zoom')];
if (shots.length && window.HTMLDialogElement) {
  const box = document.createElement('dialog');
  box.setAttribute('aria-label', 'Screenshot viewer');
  box.innerHTML = '<div class="bar"><button type="button" data-step="-1">Previous</button><button type="button" data-step="1">Next</button><button type="button" data-close>Close</button></div><div class="view"><img alt=""></div><p aria-live="polite"></p>';
  document.body.append(box);
  const img = box.querySelector('img'), text = box.querySelector('p');
  let i = 0;
  const show = n => {
    i = (n + shots.length) % shots.length;
    img.src = shots[i].href;
    img.alt = shots[i].querySelector('img').alt;
    text.textContent = `${shots[i].dataset.caption} (${i + 1} of ${shots.length})`;
  };
  shots.forEach((a, n) => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); show(n); box.showModal();
  }));
  box.addEventListener('click', e => {
    if (e.target.dataset.step) show(i + Number(e.target.dataset.step));
    else if ('close' in e.target.dataset || e.target.classList.contains('view')) box.close();
  });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(i + 1);
    if (e.key === 'ArrowLeft') show(i - 1);
  });
  box.addEventListener('close', () => shots[i].focus());
}
