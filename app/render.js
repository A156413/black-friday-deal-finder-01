// FridayCheck rendering — turns DEALS into cards and the COMPARE table
// into markup. No network, no templates from elsewhere: plain strings.

import { CHECKED_ON, COMPARE } from './data.js';
import { discountPct, money, saving, verdict } from './verdict.js';

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

export function dealCard(deal) {
  const v = verdict(deal);
  const pct = discountPct(deal);
  return `<article class="card tone-${v.tone}" data-id="${esc(deal.id)}">
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="cat">${esc(deal.category)}</span>
      <span class="verdict v-${v.level}" title="${esc(v.why)}">${esc(v.label)}</span>
    </div>
    <h3>${esc(deal.name)}</h3>
    <p class="blurb">${esc(deal.blurb)}</p>
    <div class="prices">
      <span class="sale">${money(deal.sale)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">-${pct}%</span>
    </div>
    <p class="save">You save ${money(saving(deal))}</p>
    <p class="why">${esc(v.why)}</p>
    <div class="card-foot">
      <a class="cta" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} &#8599;</a>
      <span class="checked">Checked ${esc(CHECKED_ON)} &middot; ${esc(deal.source)}</span>
    </div>
  </article>`;
}

export function compareTable() {
  return COMPARE.map(function (row) {
    const best = Math.min.apply(null, row.prices.map(function (p) { return p.sale; }));
    const cells = row.prices.map(function (p) {
      const win = p.sale === best ? ' class="best"' : '';
      return `<td${win}>${esc(p.store)}<strong>${money(p.sale)}</strong><span>${esc(p.source)}</span></td>`;
    }).join('');
    return `<section class="compare-row">
      <h3>${esc(row.product)}</h3>
      <table><tbody><tr>${cells}</tr></tbody></table>
      <p class="compare-note">${esc(row.note)}</p>
    </section>`;
  }).join('');
}
