// FridayCheck verdicts — one honest signal per deal, computed from the
// numbers, never written by hand per deal. A deal earns its verdict from
// its discount, its dollar saving and the evidence behind it.

export function discountPct(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export function saving(deal) {
  return Math.round((deal.was - deal.sale) * 100) / 100;
}

// Verdict levels, best first. "low" means a tracker or source calls the
// price a lowest-ever; "anchor: inflated" means the list price looks raised
// to flatter the discount, and we say so instead of praising it.
export function verdict(deal) {
  if (deal.anchor === 'inflated') {
    return { level: 'anchor', label: 'Check the anchor', tone: 'bad',
      why: 'The list price looks raised, so the headline discount overstates the saving.' };
  }
  if (deal.low) {
    return { level: 'newlow', label: 'New low', tone: 'best',
      why: 'Lowest price reported for this product — a genuine floor, not a routine cut.' };
  }
  const pct = discountPct(deal);
  if (pct >= 50) {
    return { level: 'strong', label: 'Strong deal', tone: 'good',
      why: 'Half off or more against the regular price.' };
  }
  if (pct >= 25) {
    return { level: 'solid', label: 'Solid deal', tone: 'good',
      why: 'A real cut — a quarter or more off the regular price.' };
  }
  if (pct >= 15) {
    return { level: 'fair', label: 'Fair deal', tone: 'ok',
      why: 'A genuine discount, but not a rare one.' };
  }
  return { level: 'routine', label: 'Routine sale', tone: 'ok',
    why: 'A small cut — the same price shows up in ordinary sales.' };
}

// One number that ranks deals for "Best first": discount matters most,
// then dollars saved, then a lowest-ever flag; an inflated anchor is a
// penalty, not a prize.
export function dealScore(deal) {
  let score = discountPct(deal) * 2 + Math.min(saving(deal), 500) / 10;
  if (deal.low) score += 15;
  if (deal.anchor === 'inflated') score -= 25;
  return Math.round(score * 10) / 10;
}

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
}
