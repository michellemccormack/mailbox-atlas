/* Virtual Mailbox Picker (Mailbox Atlas). Plain JS, no backend. It ranks which provider pages to read from your answers,
   using only facts already on this site's pages (see src/data/picker.js). */
(function (root) {
  'use strict';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(v) { return '$' + (Math.round(v * 100) / 100).toFixed(2).replace(/\.00$/, ''); }
  var CHECK_W = { free: 3, low: 2, mid: 1, high: 0.5, location: 0.5, unlisted: -1 };

  // q: { use:'personal'|'business', street:bool, ra:bool, phone:bool, checks:'none'|'few'|'many', intl:'none'|'abroad'|'forward'|'both', pieces:number, budget:number|null }
  function evaluate(P, q) {
    var pro = [], con = [], score = 0, over = false, price = null, plan = null;
    var biz = q.use === 'business';
    // plan that covers the mail volume
    var tiers = (biz && P.bizTiers) ? P.bizTiers : P.tiers;
    if (tiers) {
      var t = null;
      for (var i = 0; i < tiers.length; i++) { if (tiers[i][0] >= q.pieces) { t = tiers[i]; break; } }
      if (t) { price = t[1]; plan = t[2] + ' ' + money(t[1]) + '/mo' + (P.from ? ' or more' : '') + (t[0] >= 1e9 ? '' : ', ' + t[0] + ' ' + (P.unit || 'items a month')); score += 1; pro.push('A published plan covers about ' + q.pieces + ' pieces a month: ' + plan + '.'); if (P.tierNote) pro.push(P.tierNote); }
      else { var top = tiers[tiers.length - 1]; price = top[1]; plan = null; score -= 2; con.push('Its published plans top out at ' + top[0] + ' ' + (P.unit || 'items a month') + ', below your ' + q.pieces + '.'); }
    } else if (P.entry) { price = P.entry[0]; plan = P.entry[1]; pro.push(P.entry[1] + '.'); if (P.id === 'anytimemailbox') con.push('Allowances are set by each location, so we can\'t say whether one covers your mail volume.'); else con.push('Priced as a virtual office or business address, not by mail volume.'); }
    if (P.from && price !== null) { /* price shown as "from" */ }
    if (q.budget !== null && price !== null && price > q.budget) { over = true; con.push('Starts at ' + money(price) + ' a month, over your ' + money(q.budget) + ' budget.'); }
    else if (q.budget !== null && price !== null) { score += 0.5; }
    if (price !== null) score -= price / 200;

    if (q.street) {
      if (P.address) pro.push('Street address: ' + P.address); else pro.push('Street address at a commercial mail receiving agency, not a PO Box.');
      if (P.id === 'virtualpostmail') { score -= 1; }
      score += 0.5;
    }
    if (biz) {
      if (P.biz.name === true) { score += 1; pro.push('Business use: ' + P.biz.text); }
      else if (P.biz.name === null) { con.push('Business use: ' + P.biz.text); }
      if (P.id === 'anytimemailbox') score -= 0.5;
    }
    if (q.ra) {
      if (P.ra.level === 'free') { score += 3; pro.push('Registered agent: ' + P.ra.text); }
      else if (P.ra.level === 'paid') { score += 2; pro.push('Registered agent: ' + P.ra.text); }
      else { score -= 1; con.push('Registered agent: ' + P.ra.text); }
    }
    if (q.phone) {
      if (P.phone) { score += (P.id === 'opus' ? 3 : 2); pro.push('Phone: ' + P.phoneText); }
      else { score -= 3; con.push('No phone or virtual-office plan on our pages.'); }
    }
    if (q.checks !== 'none') {
      var f = q.checks === 'many' ? 1.5 : 1, w = CHECK_W[P.checks.level];
      score += w * f;
      (w > 0 ? pro : con).push('Checks: ' + P.checks.text);
    }
    if (q.intl === 'abroad' || q.intl === 'both') {
      if (P.abroad.ok === true) { score += P.abroad.free ? 2 : 1.5; pro.push('Signing up from abroad: ' + P.abroad.text); }
      else { score -= 1; con.push('Signing up from abroad: ' + P.abroad.text); }
    }
    if (q.intl === 'forward' || q.intl === 'both') {
      var lv = P.ship.level;
      if (lv === 'cheap') { score += 1.5; pro.push('Forwarding abroad: ' + P.ship.text); }
      else if (lv === 'documented') { score += 1; pro.push('Forwarding abroad: ' + P.ship.text); }
      else if (lv === 'generic') { score += 0.3; con.push('Forwarding: ' + P.ship.text); }
      else { score -= 0.5; con.push('Forwarding: ' + P.ship.text); }
    }
    if (q.use === 'personal' && P.officeOnly) { score -= 1; con.push('A virtual-office product, priced for business use.'); }
    if (P.id === 'virtualpostmail' && q.street) con.push('It says its address "is not a physical address."');
    return { id: P.id, over: over, score: score, price: price, pro: pro, con: con };
  }

  function rank(D, q) {
    var list = D.PROVIDERS.map(function (P) { var r = evaluate(P, q); r.P = P; return r; });
    list.sort(function (a, b) { if (a.over !== b.over) return a.over ? 1 : -1; return b.score - a.score; });
    return list;
  }

  function build(el, D, mode) {
    var h = '<form class="mp" onsubmit="return false">' +
      '<fieldset><legend>1. What is the mailbox for?</legend><label class="mp-chk"><input type="radio" name="mp-use" value="personal" checked> Personal mail (travel, RV, living abroad, privacy)</label><label class="mp-chk"><input type="radio" name="mp-use" value="business"> A business or LLC</label></fieldset>' +
      '<fieldset><legend>2. Must-haves</legend><label class="mp-chk"><input type="checkbox" id="mp-street"> A real street address, not a PO Box</label><label class="mp-chk"><input type="checkbox" id="mp-ra"> A registered agent (for an LLC)</label><label class="mp-chk"><input type="checkbox" id="mp-phone"> Phone answering or a virtual office</label></fieldset>' +
      '<label>3. Paper checks you want deposited<select id="mp-checks"><option value="none">None</option><option value="few">A few a month</option><option value="many">Many, so the handling fee matters</option></select></label>' +
      '<label>4. International needs<select id="mp-intl"><option value="none">None, all in the U.S.</option><option value="abroad">I live abroad and need to sign up from there</option><option value="forward">I need mail forwarded outside the U.S.</option><option value="both">Both</option></select></label>' +
      '<label>5. Mail pieces a month<select id="mp-pieces"><option value="10">About 10</option><option value="30" selected>About 30</option><option value="60">About 60</option><option value="120">About 120</option><option value="250">More than 120</option></select></label>' +
      '<label>6. Budget: most you would pay a month ($, blank for no limit)<input id="mp-budget" type="number" min="0" step="1" inputmode="numeric" placeholder="e.g. 25"></label>' +
      '</form><div id="mp-out" class="mp-out" aria-live="polite"></div>';
    el.innerHTML = h;
    var $ = function (i) { return el.querySelector('#' + i); };
    function read() { var b = parseFloat($('mp-budget').value); return { use: el.querySelector('input[name=mp-use]:checked').value, street: $('mp-street').checked, ra: $('mp-ra').checked, phone: $('mp-phone').checked, checks: $('mp-checks').value, intl: $('mp-intl').value, pieces: parseInt($('mp-pieces').value, 10), budget: isNaN(b) || b < 0 ? null : b }; }
    var cards = {}; Array.prototype.forEach.call(document.querySelectorAll('#mp-cards .mp-card'), function (c) { cards[c.getAttribute('data-id')] = c; });
    function cardHtml(r, n) {
      var c = cards[r.id], extra = c ? c.querySelector('.mp-links').innerHTML : '';
      return '<div class="mp-result"><h3>' + (n ? n + '. ' : '') + esc(r.P.name) + (r.price !== null ? ' <span class="mp-price">' + (r.P.from ? 'from ' : '') + money(r.price) + '/mo</span>' : '') + '</h3>' +
        (r.pro.length ? '<ul class="mp-pro">' + r.pro.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
        (r.con.length ? '<ul class="mp-con">' + r.con.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
        '<p class="mp-links">' + extra + '</p></div>';
    }
    function render() {
      var q = read(), list = rank(D, q), good = list.filter(function (r) { return !r.over && r.score > 0; }), weak = list.filter(function (r) { return !r.over && r.score <= 0; }), over = list.filter(function (r) { return r.over; });
      var o = '';
      if (!good.length) o += '<div class="mp-warn">No service on our pages clearly fits all of your answers' + (over.length && !weak.length ? ' within your budget' : '') + '. The closest are listed below with what is missing.</div>';
      else {
        o += '<h2>Read these pages first</h2>' + good.slice(0, 3).map(function (r, i) { return cardHtml(r, i + 1); }).join('');
        if (good.length > 3) o += '<h2>Also worth a look</h2>' + good.slice(3, 6).map(function (r) { return cardHtml(r, 0); }).join('');
      }
      if (weak.length) o += '<h2>Probably not a fit</h2>' + weak.slice(0, 3).map(function (r) { return cardHtml(r, 0); }).join('');
      if (over.length) o += '<h2>Over your budget</h2>' + over.slice(0, 4).map(function (r) { return cardHtml(r, 0); }).join('');
      o += '<p class="mp-foot">Ranked only by your answers and the facts on our provider pages, checked between November 20 and December 9, 2026. "From" prices are the lowest the provider advertises, and the address you pick can cost more. This is a reading list, not a verdict: open the pages before you buy.' + (mode === 'embed' ? '' : ' Some provider links are affiliate links and are marked. See our <a href="/affiliate-disclosure/">affiliate disclosure</a>.') + '</p>';
      $('mp-out').innerHTML = o;
    }
    el.addEventListener('input', render); el.addEventListener('change', render);
    render();
  }

  var api = { evaluate: evaluate, rank: rank, build: build };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MP = api;
  if (typeof document !== 'undefined') { var go = function () { var el = document.getElementById('mp-root'), d = document.getElementById('mp-data'); if (el && d) build(el, JSON.parse(d.textContent), el.getAttribute('data-mode') || 'page'); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); }
})(typeof window !== 'undefined' ? window : this);
