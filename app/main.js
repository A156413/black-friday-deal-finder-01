// FridayCheck wiring — search, filters, sorting and the result count.
// State lives in the URL hash so a filtered view is a link you can share
// (and so a screenshot can show a filter actually working).

import { CATEGORIES, CHECKED_NOTE, DEALS, STORES } from './data.js';
import { dealCard, compareTable } from './render.js';
import { dealScore, discountPct, money, saving } from './verdict.js';

const grid = document.getElementById('grid');
const countEl = document.getElementById('count');
const searchEl = document.getElementById('search');
const catEl = document.getElementById('cats');
const storeEl = document.getElementById('store');
const minEl = document.getElementById('mindisc');
const sortEl = document.getElementById('sort');
const emptyEl = document.getElementById('empty');
const statsEl = document.getElementById('stats');

const SORTS = {
  best: { label: 'Best first', fn: (a, b) => dealScore(b) - dealScore(a) },
  discount: { label: 'Biggest % off', fn: (a, b) => discountPct(b) - discountPct(a) },
  saving: { label: 'Biggest $ saving', fn: (a, b) => saving(b) - saving(a) },
  price: { label: 'Lowest price', fn: (a, b) => a.sale - b.sale },
};

function readState() {
  const raw = location.hash.replace(/^#\/?/, '');
  const p = new URLSearchParams(raw);
  return {
    q: p.get('q') || '',
    cat: p.get('cat') || 'All',
    store: p.get('store') || 'All',
    min: Number(p.get('min') || 0),
    sort: SORTS[p.get('sort')] ? p.get('sort') : 'best',
  };
}

function writeState(s) {
  const p = new URLSearchParams();
  if (s.q) p.set('q', s.q);
  if (s.cat !== 'All') p.set('cat', s.cat);
  if (s.store !== 'All') p.set('store', s.store);
  if (s.min) p.set('min', String(s.min));
  if (s.sort !== 'best') p.set('sort', s.sort);
  const next = '#' + p.toString();
  if (location.hash !== next) history.replaceState(null, '', next || '#');
}

function applyFilters(list, s) {
  const q = s.q.trim().toLowerCase();
  return list.filter(function (d) {
    if (s.cat !== 'All' && d.category !== s.cat) return false;
    if (s.store !== 'All' && d.store !== s.store) return false;
    if (discountPct(d) < s.min) return false;
    if (q && (d.name + ' ' + d.store + ' ' + d.category).toLowerCase().indexOf(q) === -1) return false;
    return true;
  }).sort(SORTS[s.sort].fn);
}

function render() {
  const s = readState();
  searchEl.value = s.q;
  storeEl.value = s.store;
  minEl.value = String(s.min);
  sortEl.value = s.sort;
  catEl.querySelectorAll('button').forEach(function (b) {
    b.classList.toggle('on', b.dataset.cat === s.cat);
    b.setAttribute('aria-pressed', b.dataset.cat === s.cat ? 'true' : 'false');
  });
  const list = applyFilters(DEALS, s);
  grid.innerHTML = list.map(dealCard).join('');
  emptyEl.hidden = list.length !== 0;
  countEl.textContent = list.length === DEALS.length
    ? DEALS.length + ' deals'
    : list.length + ' of ' + DEALS.length + ' deals';
}

function fillControls() {
  const cats = ['All'].concat(CATEGORIES);
  catEl.innerHTML = cats.map(function (c) {
    return `<button type="button" data-cat="${c}">${c}</button>`;
  }).join('');
  storeEl.innerHTML = ['All'].concat(STORES).map(function (s) {
    return `<option>${s}</option>`;
  }).join('');
  sortEl.innerHTML = Object.keys(SORTS).map(function (k) {
    return `<option value="${k}">${SORTS[k].label}</option>`;
  }).join('');
  const totalSave = DEALS.reduce(function (t, d) { return t + saving(d); }, 0);
  const maxPct = Math.max.apply(null, DEALS.map(discountPct));
  const newLows = DEALS.filter(function (d) { return d.low; }).length;
  statsEl.innerHTML =
    `<span><strong>${DEALS.length}</strong> deals checked</span>` +
    `<span><strong>${STORES.length}</strong> stores</span>` +
    `<span><strong>${money(Math.round(totalSave))}</strong> total savings</span>` +
    `<span><strong>${maxPct}%</strong> biggest cut</span>` +
    `<span><strong>${newLows}</strong> new lows</span>`;
  document.getElementById('compare-body').innerHTML = compareTable();
  document.getElementById('checked-note').textContent = CHECKED_NOTE;
}

catEl.addEventListener('click', function (e) {
  const b = e.target.closest('button[data-cat]');
  if (!b) return;
  const s = readState();
  s.cat = b.dataset.cat;
  writeState(s);
  render();
});

searchEl.addEventListener('input', function () {
  const s = readState();
  s.q = searchEl.value;
  writeState(s);
  render();
});

storeEl.addEventListener('change', function () {
  const s = readState();
  s.store = storeEl.value;
  writeState(s);
  render();
});

minEl.addEventListener('change', function () {
  const s = readState();
  s.min = Number(minEl.value);
  writeState(s);
  render();
});

sortEl.addEventListener('change', function () {
  const s = readState();
  s.sort = sortEl.value;
  writeState(s);
  render();
});

window.addEventListener('hashchange', render);

fillControls();
render();
// An anchor such as #compare lands before the grid is filled, so the page
// sits too high: re-apply the anchor once the content is in place.
if (location.hash === '#compare') {
  document.getElementById('compare').scrollIntoView();
}
