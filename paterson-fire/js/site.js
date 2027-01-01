/* Design 2, "Bay Doors". Renders the whole site from data/site.js, then wires up the interactions.
   Nothing here is department-specific: edit the data file, not this one.

   The site is a firehouse you walk into. The first screen is the front of the building, and each
   bay door is a part of the site: point at a door and it rolls up to show what is inside, click and
   you go in. Each bay is its own short page, so there is no long scroll. `front` in the data file
   names the doors; which sections sit in which bay is decided in render() below. */
(function () {
  'use strict';
  var A = window.FireArt, RAW = window.SITE, esc = A.esc, I = A.icon;
  var app = document.getElementById('app');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = { rig: 0, station: 0, ad: 0, adPaused: reduced, first: true, coat: '', amount: null, still: false, zoom: false, bay: 'home', up: -1, hinted: reduced };
  var S, FX = window.FireFX, P = window.FirePlus;
  try { state.still = window.localStorage.getItem('fx-still') === '1'; } catch (e) { /* storage can be blocked: start with motion on */ }

  /* ---------- motion: the doors, the glint on the reflective stripe, the Santa map ---------- */
  function motionOn() { return RAW.motion !== false; }
  function sparks() { return ''; }      /* this design has no ember layer */
  function stillButton(cls) {
    return '<button class="' + cls + '" type="button" data-still aria-pressed="' + state.still + '">' + I(state.still ? 'play' : 'pause') + '<span>' + (state.still ? 'Play motion' : 'Pause motion') + '</span></button>';
  }
  function setStill(v) {
    state.still = !!v;
    document.documentElement.classList.toggle('is-still', state.still);
    var hero = app.querySelector('.hero'); if (hero) hero.classList.toggle('is-still', state.still);
    app.querySelectorAll('[data-still]').forEach(function (b) {
      b.setAttribute('aria-pressed', state.still);
      b.innerHTML = I(state.still ? 'play' : 'pause') + '<span>' + (state.still ? 'Play motion' : 'Pause motion') + '</span>';
    });
    if (FX) FX.pause(state.still);
    try { window.localStorage.setItem('fx-still', state.still ? '1' : '0'); } catch (e) { /* not saved; the button still works for this visit */ }
  }

  /* ---------- data: fill {tokens}, derive names ---------- */
  function resolve(raw) {
    var tok = { town: raw.town, station: raw.station };
    tok.company = raw.companyTemplate.replace('{town}', raw.town);
    tok.short = raw.shortTemplate.replace('{town}', raw.town);
    function walk(v) {
      if (typeof v === 'string') return v.replace(/\{(town|company|short|station)\}/g, function (m, k) { return tok[k]; });
      if (Array.isArray(v)) return v.map(walk);
      if (v && typeof v === 'object') { var o = {}; Object.keys(v).forEach(function (k) { o[k] = walk(v[k]); }); return o; }
      return v;
    }
    var s = walk(raw);
    s.company = tok.company; s.short = tok.short;
    s.mapStreets = s.contact.mapStreets;
    return s;
  }
  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16), r = Math.round((n >> 16) * f), g = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  /* The company's own patch when the data file names one, the drawn emblem otherwise. */
  function emblem() { return S.emblemImage ? '<img class="art art-emblem" src="' + esc(S.emblemImage) + '" alt="">' : A.emblem(S); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function topicLink(label, topic, cls) { return '<a class="' + (cls || 'link') + '" href="#contact" data-topic="' + esc(topic) + '">' + esc(label) + '</a>'; }

  /* Social links with generic icons (people for Facebook, a camera for Instagram), not the brands'
     own logos: swap in the official icons if the department wants them. A social entry shows here
     when it has an `icon`. */
  var SOCIAL_IC = {
    facebook: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.6 14.2c2.3.1 4 1.6 4.6 4.3"/></svg>',
    instagram: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5h3.2l1.7-2.6h7.2l1.7 2.6h3.2v10.6H3.5z"/><circle cx="12" cy="13.6" r="3.4"/></svg>'
  };
  function socialLinks() {
    return ((S.contact && S.contact.social) || []).filter(function (s) { return s.icon; }).map(function (s) {
      return '<a class="soc" href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.label) + '">' + (SOCIAL_IC[s.icon] || '') + '<span>' + esc(s.label) + '</span></a>';
    }).join('');
  }

  /* ---------- sections ---------- */
  /* The header button and the third button of the phone bar: Donate unless the data says otherwise. */
  function cta() { return S.headerCta || { label: 'Donate', href: '#support' }; }
  function org() { return S.orgWord || 'company'; }
  function header() {
    var hasJoin = S.front.doors.some(function (d) { return d.bay === 'join'; });
    var nav = S.front.doors.filter(function (d) { return d.bay !== 'give'; }).map(function (d) { return [d.label, d.href, d.bay]; }).concat(hasJoin ? [] : [['Join', '#join', 'join']], [['Contact', '#contact', '']]);
    var rest = RAW.companyTemplate.replace('{town}', '').replace(/\s+/g, ' ').trim();
    return (S.sampleBanner ? '<div class="sample-bar"><div class="wrap"><span>' + esc(S.sampleBanner) + '</span>' + (S.otherDesign ? '<a class="tour-go" href="' + esc(S.otherDesign.href) + '">' + esc(S.otherDesign.label) + '</a>' : '') + (S.concept ? '' : P.tourButton(S)) + '</div></div>' : '') +
      '<div class="strip"><div class="wrap"><strong><i aria-hidden="true"></i>Emergency? Call 911.</strong><div class="strip-right">' +
      '<a href="tel:' + esc(S.contact.nonEmergency.replace(/[^0-9]/g, '')) + '">Non-emergency: ' + esc(S.contact.nonEmergency) + '</a>' +
      '<span class="strip-social">' + socialLinks() + '</span><button type="button" data-open="members">' + I('lock') + 'Members</button></div></div></div>' +
      (S.alert && S.alert.active ? '<div class="alert" role="status"><div class="wrap">' + I('burn') + '<p>' + esc(S.alert.text) + (S.alert.link ? ' <a href="' + esc(S.alert.link.href) + '">' + esc(S.alert.link.label) + '</a>' : '') + '</p></div></div>' : '') + P.alertSlot(S) +
      '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="#top" aria-label="' + esc(S.company) + ', top of page">' + emblem() + '<span><b>' + esc(S.town) + '</b><span>' + esc(rest) + '</span></span></a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav">' + I('menu') + 'Menu</button>' +
      '<nav class="nav" id="nav" aria-label="Main">' + nav.map(function (n) { return '<a href="' + esc(n[1]) + '"' + (n[2] ? ' data-bay="' + esc(n[2]) + '"' + (n[2] === state.bay ? ' aria-current="page"' : '') : '') + '>' + esc(n[0]) + '</a>'; }).join('') +
      '<a class="btn btn--small" href="' + esc(cta().href) + '">' + esc(cta().label) + '</a></nav></div></header>';
  }

  /* The front of the firehouse. Drawn in brick unless `front.photo` gives a straight-on picture of
     the real building; then each door needs `box: [left, top, width, height]` in percent of the
     picture, and the real doors lift. */
  function hero() {
    var h = S.hero, f = S.front, photo = !!f.photo;
    var copy = '<h1 id="hero-h">' + esc(h.title) + '</h1><div class="hero2-side"><p>' + esc(h.text) + '</p>' +
      '<div class="hero-cta"><a class="btn' + (photo ? ' btn--white' : '') + '" href="' + h.primary.href + '">' + esc(h.primary.label) + '</a><a class="btn ' + (photo ? 'btn--ghost' : 'btn--line') + '" href="' + h.secondary.href + '">' + esc(h.secondary.label) + '</a></div></div>';
    var doors = '<ul class="house-doors">' + f.doors.map(function (d, i) {
      var box = photo && d.box, up = i === state.up;
      var at = box ? ' style="left:' + box[0] + '%;top:' + box[1] + '%;width:' + box[2] + '%;height:' + box[3] + '%"' : '';
      var face = box ? ';background-image:url(' + esc(f.photo) + ');background-size:' + (10000 / box[2]).toFixed(2) + '% ' + (10000 / box[3]).toFixed(2) + '%;background-position:' + (box[0] / (100 - box[2]) * 100).toFixed(2) + '% ' + (box[1] / (100 - box[3]) * 100).toFixed(2) + '%' : '';
      return '<li' + at + (d.lintel === 'inside' ? ' class="lintel-in"' : '') + '><span class="lintel" aria-hidden="true">' + esc(d.label) + '</span>' +
        '<a class="bdoor' + (up ? ' is-up' : '') + '" href="' + esc(d.href) + '" data-bdoor="' + i + '" style="--i:' + i + (box && d.arch ? ';border-radius:50% 50% 0 0 / ' + (+d.arch) + '% ' + (+d.arch) + '% 0 0' : '') + '" aria-label="' + esc(d.label + '. ' + d.line) + '">' +
        '<span class="bdoor-in"><img src="' + esc(d.photo) + '" alt=""' + (d.pos ? ' style="object-position:' + esc(d.pos) + '"' : '') + '><span class="bdoor-txt"><b>' + esc(d.label) + '</b><em>' + esc(d.line) + '</em><i>Go in</i></span></span>' +
        '<span class="bdoor-shut" style="' + face.slice(1) + '">' + (box ? '' : '<i></i><b>' + (i + 1) + '</b>') + '</span></a></li>';
    }).join('') + '</ul>';
    var cap = '<p class="house-cap" aria-live="polite">' + doorCap(state.up) + '</p>';
    var cls = (state.hinted ? '' : ' is-waiting');
    var side = f.layout === 'side', pv = '--photo:url(' + esc(new URL(f.photo || 'x', document.baseURI).href) + ')';
    if (photo) return '<section class="hero3 hero3--photo' + (side ? ' hero3--side' : '') + '" id="top" aria-labelledby="hero-h" style="' + pv + '"><div class="house-scroll" style="' + pv + '"><div class="house house--photo' + cls + '" style="--ar:' + (f.width || 16) + ' / ' + (f.height || 9) + ';--k:' + ((f.width || 16) / (f.height || 9)).toFixed(4) + (f.phoneWidth ? ';--pw:' + (+f.phoneWidth) + '%' : '') + '">' +
      '<img class="house-photo" src="' + esc(f.photo) + '" alt="' + esc(f.photoAlt || '') + '">' + doors + '</div></div>' +
      '<div class="house-copy"><div class="wrap hero3-top"><h1 id="hero-h">' + esc(h.title) + '</h1>' + (side ? '<p class="hero3-text">' + esc(h.text) + '</p>' : '') + '<div class="hero-cta"><a class="btn btn--white" href="' + h.primary.href + '">' + esc(h.primary.label) + '</a><a class="btn btn--ghost" href="' + h.secondary.href + '">' + esc(h.secondary.label) + '</a></div></div></div>' +
      '<div class="wrap house-line">' + (side ? '' : '<p>' + esc(h.text) + '</p>') + cap + '</div><div class="tape" aria-hidden="true"></div></section>';
    return '<section class="hero3" id="top" aria-labelledby="hero-h"><div class="wrap hero3-top">' + copy + '</div>' +
      '<div class="wrap"><div class="house' + cls + '" style="--n:' + f.doors.length + '"><div class="house-sign"><b>' + esc(f.sign || S.company) + '</b>' + (f.est ? '<span>' + esc(f.est) + '</span>' : '') + '</div>' + doors + '</div>' + cap + '</div><div class="tape" aria-hidden="true"></div></section>';
  }
  function doorCap(i) {
    var f = S.front, d = f.doors[i];
    return d ? '<b>' + esc(d.label) + '</b><span>' + esc(d.line) + '</span><a class="btn btn--small" href="' + esc(d.href) + '">Go in</a>' : '<span class="cap-mouse">' + esc(f.hint || 'Point at a door to look inside.') + '</span><span class="cap-touch">' + esc(f.hintTouch || 'Tap a door to look inside.') + '</span>';
  }
  function liftDoor(i) {
    if (i === state.up) return;
    state.up = i;
    app.querySelectorAll('.bdoor').forEach(function (d, k) { d.classList.toggle('is-up', k === i); });
    var cap = app.querySelector('.house-cap'); if (cap) cap.innerHTML = doorCap(i);
  }
  /* once the visitor can see the building, every door lifts a little and settles: they move */
  function hintDoors() {
    if (state.hinted) return;
    state.hinted = true;
    var h = app.querySelector('.house'); if (h) { h.classList.remove('is-waiting'); h.classList.add('is-hint'); }
  }
  /* the row of small doors across the top of every bay */
  function bayNav(id) {
    if (/^house-/.test(id)) id = 'firehouses';
    return '<nav class="bay-nav" aria-label="Bays"><div class="wrap"><a class="bay-home" href="#top">' + emblem() + '<span>Front of the house</span></a><ul>' +
      S.front.doors.map(function (d, i) { return '<li><a href="' + esc(d.href) + '"' + (d.bay === id ? ' aria-current="page"' : '') + '><i aria-hidden="true"><b>' + (i + 1) + '</b></i><span>' + esc(d.label) + '</span></a></li>'; }).join('') +
      (S.front.doors.some(function (d) { return d.bay === 'join'; }) ? '' : '<li><a class="bay-plain" href="#join"' + (id === 'join' ? ' aria-current="page"' : '') + '><span>Join</span></a></li>') + '</ul></div></nav>';
  }

  function partnerBanner() {
    if (!S.partners || !S.partners.top) return '';
    var ads = S.partners.top.filter(function (a) { return a.active !== false; });
    if (!ads.length) return '';
    if (state.ad >= ads.length) state.ad = 0;
    return '<aside class="pb" aria-label="Community partners"><div class="wrap"><div class="pb-frame">' +
      ads.map(function (a, i) {
        return '<a class="pb-ad' + (i === state.ad ? ' is-active' : '') + '" href="' + esc(a.url) + '" style="--from:' + a.theme.from + ';--to:' + a.theme.to + ';--ac:' + a.theme.accent + '"' + (i === state.ad ? '' : ' tabindex="-1" aria-hidden="true"') + '>' +
          '<span class="pb-mark">' + (a.logo ? '<img class="pb-logo" src="' + esc(a.logo) + '" alt="" width="52" height="52">' : '') + '<span><b>' + esc(a.mark[0]) + '</b><i>' + esc(a.mark[1] || '') + '</i></span></span>' +
          '<span class="pb-copy"><strong>' + esc(a.headline) + '</strong><span>' + esc(a.sub) + '</span></span>' +
          '<span class="pb-cta">' + esc(a.cta) + '</span></a>';
      }).join('') + '</div>' +
      '<div class="pb-bar"><span>Community partner. <a class="link" href="#partners">Put your business here</a></span><span class="pb-ctrl">' +
      ads.map(function (a, i) { return '<button class="pb-dot" type="button" data-ad="' + i + '" aria-label="Show ' + esc(a.name) + '"' + (i === state.ad ? ' aria-current="true"' : '') + '></button>'; }).join('') +
      '<button class="pb-pause" type="button" data-ad-pause aria-label="' + (state.adPaused ? 'Play partner rotation' : 'Pause partner rotation') + '">' + I(state.adPaused ? 'play' : 'pause') + '</button></span></div></div></aside>';
  }

  var FIND = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>';
  function tasks() {
    var t = S.tasks;
    return '<section class="finder" id="help" aria-labelledby="tasks-h"><div class="wrap"><h2 id="tasks-h">' + esc(t.title) + '</h2>' +
      '<label class="finder-box" for="finder-q">' + FIND + '<span class="vh">Type what you need</span><input id="finder-q" type="search" autocomplete="off" placeholder="' + esc(t.placeholder || 'Try smoke alarm, hall or hydrant') + '"></label>' +
      '<p class="finder-count vh" role="status" aria-live="polite"></p><ul class="finder-list">' +
      t.items.map(function (x) {
        var link = x.topic ? topicLink(x.action, x.topic) : '<a class="link" href="' + x.href + '">' + esc(x.action) + '</a>';
        return '<li class="task" data-find="' + esc((x.title + ' ' + x.text + ' ' + x.action + ' ' + (x.words || '')).toLowerCase()) + '">' + I(x.icon) + '<div><h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + '</p>' + link + '</div></li>';
      }).join('') + '</ul><p class="finder-none" hidden>Nothing here matches that. Call the non-emergency line, <a href="tel:' + esc(S.contact.nonEmergency.replace(/[^0-9]/g, '')) + '">' + esc(S.contact.nonEmergency) + '</a>, and a member will point you the right way.</p></div></section>';
  }
  function find(q) {
    var words = q.toLowerCase().split(/\s+/).filter(Boolean), shown = 0, items = app.querySelectorAll('.finder-list .task');
    items.forEach(function (li) {
      var hay = li.getAttribute('data-find'), ok = words.every(function (w) { return hay.indexOf(w) !== -1; });
      li.hidden = !ok; if (ok) shown++;
    });
    app.querySelector('.finder-none').hidden = shown > 0;
    app.querySelector('.finder-count').textContent = words.length ? shown + (shown === 1 ? ' match' : ' matches') : '';
  }

  function plates(units) { return units.map(function (u) { return '<span class="plate">' + esc(u) + '</span>'; }).join(''); }
  function stationPanel() {
    var x = S.stations.items[state.station];
    return '<div class="viewer"><div class="viewer-photo"><img src="' + esc(x.photo) + '" alt="Station ' + esc(x.number) + ', ' + esc(x.name) + '" loading="lazy"></div>' +
      '<div class="viewer-info"><h3>Station ' + esc(x.number) + '</h3><p class="rig-kind">' + esc(x.name) + '</p><p class="rig-text">' + esc(x.text) + '</p>' +
      '<dl class="specs specs--stack"><div><dt>Address</dt><dd>' + esc(x.address) + ', ' + esc(S.town) + '</dd></div><div><dt>Housed here</dt><dd>' + plates(x.units) + '</dd></div></dl></div></div>';
  }
  function stations() {
    var st = S.stations;
    if (!st || !st.items || !st.items.length) return '';
    if (st.items.length > 6 || !st.items.some(function (x) { return x.photo; })) return stationList(st);
    return '<section class="band" id="stations" aria-labelledby="sta-h"><div class="wrap"><div class="head"><h2 id="sta-h">' + esc(st.title) + '</h2><p class="lede">' + esc(st.text) + '</p></div>' +
      '<div class="rig-tabs" role="tablist" aria-label="Stations">' + st.items.map(function (x, i) {
        return '<button class="rig-tab" type="button" role="tab" id="st-tab-' + i + '" aria-controls="st-panel" aria-selected="' + (i === state.station) + '" tabindex="' + (i === state.station ? 0 : -1) + '" data-station="' + i + '"><span class="plate">' + esc(x.number) + '</span>' + esc(x.name) + '</button>';
      }).join('') + '</div><div id="st-panel" role="tabpanel" aria-labelledby="st-tab-' + state.station + '">' + stationPanel() + '</div></div></section>';
  }

  /* Many firehouses: one card each (with a small picture where there is one), then the offices. */
  function stationList(st) {
    return '<section class="band" id="stations" aria-labelledby="sta-h"><div class="wrap"><div class="head"><h2 id="sta-h">' + esc(st.title) + '</h2><p class="lede">' + esc(st.text) + '</p></div>' +
      '<label class="finder-box sta-find" for="sta-q">' + FIND + '<span class="vh">Find a firehouse by street, neighborhood or company</span><input id="sta-q" type="search" autocomplete="off" placeholder="' + esc(st.placeholder || 'Try a street, a neighborhood or a company') + '"></label>' +
      '<ul class="sta-list">' + st.items.map(function (x) {
        return '<li class="sta' + (x.photo ? ' sta--photo' : '') + '" data-sta="' + esc((x.name + ' ' + x.address + ' ' + x.area + ' ' + x.units.join(' ')).toLowerCase()) + '">' +
          (x.photo ? '<img class="sta-img" src="' + esc(x.photo) + '" alt="' + esc(x.photoAlt || x.name) + '" loading="lazy">' : '') + '<p class="sta-units">' + plates(x.units) + '</p><h3>' + (x.page ? '<a class="sta-go" href="#house-' + esc(x.page) + '">' + esc(x.name) + '</a>' : esc(x.name)) + '</h3><p class="sta-addr">' + esc(x.address) + '</p><p class="sta-area">' + I('pin') + esc(x.area) + '</p>' + (x.page ? '<p class="sta-more" aria-hidden="true">' + esc(st.more || 'Visit the firehouse') + ' \u2192</p>' : '') + '</li>';
      }).join('') + '</ul><p class="finder-none sta-none" hidden>No firehouse matches that. Try a neighborhood or a street name.</p>' +
      (st.offices && st.offices.length ? '<h3 class="people-sub">' + esc(st.officesTitle || 'Offices') + '</h3><ul class="captains sta-offices">' + st.offices.map(function (o) { return '<li><strong>' + esc(o[0]) + '</strong><span>' + esc(o[1]) + '</span></li>'; }).join('') + '</ul>' : '') +
      (st.foot ? '<p class="roll-foot">' + esc(st.foot) + '</p>' : '') + '</div></section>';
  }
  function findStation(q) {
    /* the whole phrase first ("ladder 5" is Ladder 5, not every card with a 5 in it), then every word */
    var phrase = q.toLowerCase().trim().replace(/\s+/g, ' '), words = phrase.split(' ').filter(Boolean), shown = 0, cards = app.querySelectorAll('.sta-list .sta');
    var whole = Array.prototype.some.call(cards, function (li) { return phrase && li.getAttribute('data-sta').indexOf(phrase) !== -1; });
    cards.forEach(function (li) { var hay = li.getAttribute('data-sta'), ok = whole ? hay.indexOf(phrase) !== -1 : words.every(function (w) { return hay.indexOf(w) !== -1; }); li.hidden = !ok; if (ok) shown++; });
    var none = app.querySelector('.sta-none'); if (none) none.hidden = shown > 0;
  }

  function calls() {
    var c = S.calls, max = Math.max.apply(null, c.byType.map(function (b) { return b.n; }));
    return '<section class="band band--dusk" id="calls" aria-labelledby="calls-h"><div class="wrap calls-grid"><div>' +
      '<h2 class="calls-total" id="calls-h"><b>' + Number(c.total).toLocaleString('en-US') + '</b><span>' + esc(c.label || ('calls answered in ' + c.year)) + '</span></h2>' +
      '<p class="calls-note">' + (c.through ? 'Through ' + esc(c.through) + '. ' : '') + esc(c.note) + '</p><ul class="bars">' +
      c.byType.map(function (b) { return '<li class="bar"><span>' + esc(b.label) + '</span><i style="width:' + Math.max(4, Math.round(b.n / max * 100)) + '%"></i><b>' + Number(b.n).toLocaleString('en-US') + '</b></li>'; }).join('') + '</ul></div>' +
      (c.recent && c.recent.length ? '<div><table class="runlog"><caption>' + esc(c.recentTitle || 'Latest calls') + '</caption><thead><tr><th scope="col">When</th><th scope="col">Call</th><th scope="col">Where</th><th scope="col">Units</th></tr></thead><tbody>' +
      c.recent.map(function (r) { return '<tr><td>' + esc(r.when) + '</td><td>' + esc(r.type) + '</td><td>' + esc(r.where) + '</td><td>' + plates(r.units) + '</td></tr>'; }).join('') +
      '</tbody></table><p class="calls-foot">' + esc(c.foot || 'Locations are given by block or intersection to protect privacy.') + '</p></div>' : (c.side ? '<div class="calls-side"><h3>' + esc(c.side.title) + '</h3><ul>' + c.side.items.map(function (x) { return '<li><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></li>'; }).join('') + '</ul></div>' : '')) + '</div></section>';
  }

  /* The typed surname as it is lettered on the coat: first letter capital, the rest as typed. */
  function onCoat(v) { v = String(v || '').trim(); return v.charAt(0).toUpperCase() + v.slice(1); }
  function gearCaption(g) { return state.coat && g.name && g.namedCaption ? g.namedCaption.replace('{name}', onCoat(state.coat)) : (g.caption || ''); }
  function zoomLabel() { return I(state.zoom ? 'zoomout' : 'zoomin') + '<span>' + (state.zoom ? 'Show the whole photo' : 'See the name up close') + '</span>'; }
  function gearFigure(g) {
    var n = g.name, z = g.zoom, W = g.width, H = g.height, has = !!(n && state.coat);
    var vars = '--ar:' + W + ' / ' + H + (z ? ';--zs:' + (W / z[2]).toFixed(4) + ';--zx:' + (-z[0] / W * 100).toFixed(3) + '%;--zy:' + (-z[1] / H * 100).toFixed(3) + '%' : '');
    var overlay = !n ? '' : '<svg class="gear-name" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<defs><path id="gear-arc" d="' + esc(n.arc) + '"/>' +
      '<filter id="gear-sewn" filterUnits="userSpaceOnUse" x="' + (n.box[0] - 12) + '" y="' + (n.box[1] - 12) + '" width="' + (n.box[2] + 24) + '" height="' + (n.box[3] + 24) + '"><feGaussianBlur in="SourceAlpha" stdDeviation=".9"/><feOffset dy=".9" result="o"/><feFlood flood-color="#000" flood-opacity=".6"/><feComposite in2="o" operator="in" result="sh"/><feGaussianBlur in="SourceGraphic" stdDeviation=".42" result="t"/><feMerge><feMergeNode in="sh"/><feMergeNode in="t"/></feMerge></filter></defs>' +
      '<image href="' + esc(n.blank) + '" x="' + n.box[0] + '" y="' + n.box[1] + '" width="' + n.box[2] + '" height="' + n.box[3] + '" preserveAspectRatio="none"/>' +
      '<text class="gear-letters" font-size="' + n.size + '" fill="' + esc(n.color) + '" filter="url(#gear-sewn)" data-max="' + n.max + '"><textPath href="#gear-arc" startOffset="50%" text-anchor="middle">' + esc(onCoat(state.coat)) + '</textPath></text></svg>';
    return '<figure class="gear' + (has ? ' has-name' : '') + (z && state.zoom ? ' is-zoomed' : '') + '" id="gear" style="' + vars + '">' +
      '<div class="gear-view"><div class="gear-stage"><img src="' + esc(g.photo) + '" alt="' + esc(g.alt || '') + '" width="' + W + '" height="' + H + '" loading="lazy">' + overlay + '</div>' +
      (z ? '<button class="gear-zoom" type="button" data-gear-zoom aria-pressed="' + !!state.zoom + '">' + zoomLabel() + '</button>' : '') + '</div>' +
      '<figcaption id="gear-cap" aria-live="polite">' + esc(gearCaption(g)) + '</figcaption></figure>';
  }
  /* Squeeze a long surname so it stays inside the panel. */
  function fitGearName() {
    var t = app.querySelector('.gear-letters'); if (!t || !t.getComputedTextLength) return;
    t.removeAttribute('textLength'); t.removeAttribute('lengthAdjust');
    var max = +t.getAttribute('data-max');
    if (max && t.getComputedTextLength() > max) { t.setAttribute('textLength', max); t.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
  }
  var capTimer;
  function setGearName() {
    var fig = document.getElementById('gear'), g = S.join.gear; if (!fig || !g) return false;
    var tp = fig.querySelector('.gear-letters textPath');
    if (tp) {
      if (state.coat) { tp.textContent = onCoat(state.coat); fitGearName(); }
      fig.classList.toggle('has-name', !!state.coat);
      setZoom(!!state.coat);
    }
    clearTimeout(capTimer);
    capTimer = setTimeout(function () { var c = document.getElementById('gear-cap'); if (c) c.textContent = gearCaption(g); }, 600);
    return true;
  }
  function setZoom(v) {
    var fig = document.getElementById('gear'), b = fig && fig.querySelector('[data-gear-zoom]'); if (!b) return;
    state.zoom = !!v;
    fig.classList.toggle('is-zoomed', state.zoom);
    b.setAttribute('aria-pressed', state.zoom); b.innerHTML = zoomLabel();
  }

  function join() {
    var j = S.join, name = state.coat || j.coatDefault, photo = j.gear && j.gear.photo, typing = !photo || !!j.gear.name;
    return '<section class="band" id="join" aria-labelledby="join-h"><div class="wrap">' +
      '<div class="join-top' + (photo ? ' join-top--photo' : '') + '"><div class="join-copy"><h2 id="join-h">' + esc(j.title) + '</h2><p class="lede">' + esc(j.text) + '</p>' +
      '<div class="coat-try">' + (typing ? '<label for="coat-name">' + esc(j.coatLabel) + '</label>' : '') + '<div class="coat-row">' + (typing ? '<input id="coat-name" type="text" maxlength="14" autocomplete="family-name" placeholder="Last name" value="' + esc(state.coat) + '">' : '') +
      (j.apply ? P.applyButton(S) + topicLink(j.cta.label, j.cta.topic, 'link') : topicLink(j.cta.label, j.cta.topic, 'btn btn--gold')) + '</div></div>' +
      '<ul class="perks">' + j.perks.map(function (p) { return '<li>' + I('check') + esc(p) + '</li>'; }).join('') + '</ul></div>' +
      (photo ? gearFigure(j.gear) : '<div class="join-coat" id="coat">' + A.coat(S, name) + '</div>') + '</div>' +
      '<div class="join-mid' + (j.film ? '' : ' join-mid--one') + '">' + (!j.film ? '' : '<figure class="film"><video controls playsinline preload="metadata" poster="' + esc(j.film.poster) + '"><source src="' + esc(j.film.src) + '" type="video/mp4"></video><figcaption>' + esc(j.film.caption) + '</figcaption></figure>') +
      '<div class="steps"><h3>How joining works</h3><ol>' + j.steps.map(function (s, i) { return '<li><b>' + (i + 1) + '</b><div><strong>' + esc(s.title) + '</strong><span>' + esc(s.text) + '</span></div></li>'; }).join('') + '</ol></div></div>' +
      '<ul class="roles"><li class="roles-title">' + esc(j.rolesTitle || 'There is a job for everyone') + '</li>' + j.roles.map(function (r) { return '<li class="role">' + A.shield(S, r.label, r.color) + '<strong>' + esc(r.title) + '</strong><span>' + esc(r.text) + '</span></li>'; }).join('') + '</ul>' +
      '<div class="faq"><h3>Questions people ask</h3><div class="faq-list">' + j.faq.map(function (f) { return '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join('') + '</div></div>' +
      '</div></section>';
  }

  function rigPanel() {
    var r = S.apparatus.rigs[state.rig];
    if (r.photo) return '<div class="viewer"><div class="viewer-photo"><img src="' + esc(r.photo) + '" alt="' + esc(r.name) + '" loading="lazy"></div>' +
      '<div class="viewer-info"><h3>' + esc(r.name) + '</h3><p class="rig-kind">' + esc(r.kind) + '</p><p class="rig-text">' + esc(r.text) + '</p>' +
      '<dl class="specs specs--stack">' + r.specs.map(function (s) { return '<div><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd></div>'; }).join('') + '</dl></div></div>';
    return '<div class="rig-stage">' + A.rig(r.type, S, { label: r.name }) + '<div class="rig-floor"></div></div>' +
      '<div class="rig-info"><div><h3>' + esc(r.name) + '</h3><p class="rig-kind">' + esc(r.kind) + '</p><p class="rig-text">' + esc(r.text) + '</p></div>' +
      '<dl class="specs">' + r.specs.map(function (s) { return '<div><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd></div>'; }).join('') + '</dl></div>';
  }
  function apparatus() {
    var a = S.apparatus;
    return '<section class="band band--concrete" id="apparatus" aria-labelledby="app-h"><div class="wrap"><div class="head"><h2 id="app-h">' + esc(a.title) + '</h2><p class="lede">' + esc(a.text) + '</p></div><ol class="sheets">' +
      a.rigs.map(function (r) {
        var code = r.plate || (r.code + ((r.name.match(/\d+$/) || [S.station])[0]));
        return '<li class="sheet"><div class="sheet-photo">' + (r.photo ? '<img src="' + esc(r.photo) + '" alt="' + esc(r.name) + '" loading="lazy">' : A.rig(r.type, S, { label: r.name })) + '</div>' +
          '<div class="sheet-info"><b class="sheet-code" aria-hidden="true">' + esc(code) + '</b><h3>' + esc(r.name) + '</h3><p class="rig-kind">' + esc(r.kind) + '</p><p class="rig-text">' + esc(r.text) + '</p>' +
          '<dl class="specs">' + r.specs.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl></div></li>';
      }).join('') + '</ol>' + (a.fleet ? '<p class="fleet">' + esc(a.fleet) + '</p>' : '') + '</div></section>';
  }

  /* one line of the roster */
  function rosterRow(p) {
    return '<li>' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="" loading="lazy">' : '<span class="roster-blank" aria-hidden="true"></span>') + '<span class="rank">' + esc(p.rank) + '</span><strong>' + esc(p.name) + '</strong><span class="note">' + esc(p.note || '') + '</span></li>';
  }
  function person(p) {
    var pic = p.photo ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.rank + ' ' + p.name) + '" loading="lazy">' : A.portrait(p, S);
    return '<li><figure class="person' + (p.photo ? ' person--photo' : '') + '">' + pic + '<figcaption><span class="rank">' + esc(p.rank) + '</span><strong>' + esc(p.name) + '</strong>' + (p.note ? '<span class="note">' + esc(p.note) + '</span>' : '') + '</figcaption></figure></li>';
  }
  function chief(c) {
    if (!c) return '';
    var both = c.portrait && c.uniform;
    var uni = c.uniform ? '<figure class="chief-uniform"><img src="' + esc(c.uniform) + '" alt="' + esc(c.uniformAlt || '') + '" loading="lazy">' + (c.uniformCaption ? '<figcaption>' + esc(c.uniformCaption) + '</figcaption>' : '') + '</figure>' : '';
    var pic = c.portrait ? '<figure class="chief-portrait"><img src="' + esc(c.portrait) + '" alt="' + esc(c.rank + ' ' + c.name) + '" loading="lazy"></figure>' : '';
    return '<article class="chief' + (both ? ' chief--both' : '') + (pic || uni ? '' : ' chief--plain') + '" aria-labelledby="chief-h">' + (pic || uni || (c.emblem ? '<div class="chief-mark">' + emblem() + '</div>' : '')) +
      '<div class="chief-copy"><p class="rank">' + esc(c.rank) + '</p><h3 id="chief-h">' + esc(c.name) + '</h3>' +
      ((c.message || []).length ? '<blockquote class="chief-words">' + c.message.map(function (m) { return '<p>' + esc(m) + '</p>'; }).join('') + '</blockquote>' : '') + (c.placeholder ? '<p class="placeholder-note">' + esc(c.placeholder) + '</p>' : '') +
      (c.facts && c.facts.length ? '<dl class="chief-facts">' + c.facts.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' : '') + '</div>' +
      (both ? uni : '') + '</article>';
  }
  /* The chief at the top and the deputy chiefs in one row beneath him (S.officers.chart): `left` and `right`
     sit either side of a gap under the chief. A box with `placeholder` holds a place until the name comes. */
  function orgBox(p, cls) {
    if (p.placeholder) return '<li class="org-box org-box--empty' + (cls || '') + '"><span class="org-pic org-pic--empty" aria-hidden="true"></span><span class="org-rank">' + esc(p.rank || 'Deputy Chief') + '</span><strong>' + esc(p.placeholder) + '</strong></li>';
    var pic = p.photo ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.rank + ' ' + p.name) + '" loading="lazy">' : '<span class="org-mono" aria-hidden="true">' + esc(inits(p.name)) + '</span>';
    var inner = '<span class="org-pic">' + pic + '</span><span class="org-rank">' + esc(p.rank) + '</span><strong>' + esc(p.name) + '</strong>' + (p.role ? '<span class="org-role">' + esc(p.role) + '</span>' : '');
    return '<li class="org-box' + (cls || '') + '">' + (p.href ? '<a href="' + esc(p.href) + '">' + inner + '</a>' : inner) + '</li>';
  }
  function orgChart(c) {
    var L = c.left || [], R = c.right || [];
    return '<div class="org" style="--l:' + L.length + ';--r:' + R.length + '"><ol class="org-top">' + orgBox(c.chief, ' org-box--chief') + '</ol>' +
      '<ol class="org-row">' + L.map(function (p, i) { return orgBox(p, ' org-l' + (i === 0 ? ' org-first' : '')); }).join('') +
      '<li class="org-gap" aria-hidden="true"></li>' + R.map(function (p, i) { return orgBox(p, ' org-r' + (i === R.length - 1 ? ' org-last' : '')); }).join('') + '</ol></div>';
  }
  function officers() {
    var o = S.officers;
    if (o.chart) return '<section class="band band--concrete" id="officers" aria-labelledby="off-h"><div class="wrap"><div class="head"><h2 id="off-h">' + esc(o.title) + '</h2><p class="lede">' + esc(o.text) + '</p></div>' + orgChart(o.chart) + '</div></section>';
    return '<section class="band" id="officers" aria-labelledby="off-h"><div class="wrap"><div class="head"><h2 id="off-h">' + esc(o.title) + '</h2><p class="lede">' + esc(o.text) + '</p></div>' +
      (S.chiefPage ? '' : chief(o.chief)) +
      (o.line.length ? '<ul class="roster' + (o.line.concat(o.admin || []).some(function (x) { return x.photo; }) ? '' : ' roster--plain') + '">' + o.line.map(rosterRow).join('') + '</ul>' : '') +
      (o.captains && o.captains.length ? '<h3 class="people-sub">' + esc(o.captainsTitle || 'Station captains') + '</h3><ul class="captains">' + o.captains.map(function (c) { return '<li><span>' + esc(c.station) + '</span><strong>' + esc(c.name) + '</strong></li>'; }).join('') + '</ul>' : '') +
      (o.admin && o.admin.length ? '<h3 class="people-sub">' + esc(o.adminTitle || 'Company officers') + '</h3><ul class="roster' + (o.line.concat(o.admin || []).some(function (x) { return x.photo; }) ? '' : ' roster--plain') + '">' + o.admin.map(rosterRow).join('') + '</ul>' : '') + '</div></section>';
  }

  function safety() {
    var s = S.safety;
    return '<section class="band" id="safety" aria-labelledby="safe-h"><div class="wrap safety-grid"><div><h2 id="safe-h">' + esc(s.title) + '</h2>' +
      '<div class="season"><b>' + esc(s.seasonal.label) + '</b><p>' + esc(s.seasonal.text) + '</p></div>' + topicLink(s.cta.label, s.cta.topic, 'btn') + '</div>' +
      '<ul class="tips">' + s.items.map(function (x) { return '<li>' + I(x.icon) + '<h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + '</p></li>'; }).join('') + '</ul></div></section>';
  }

  function events() {
    var e = S.events; if (!e) return '';
    return '<section class="band band--concrete" id="events" aria-labelledby="ev-h"><div class="wrap events-grid"><div><div class="head"><h2 id="ev-h">' + esc(e.title) + '</h2></div><ul>' +
      e.items.map(function (x, i) { return '<li class="event"><time><span>' + esc(x.month) + '</span><b>' + esc(x.day) + '</b></time><div><strong>' + esc(x.title) + '</strong><p>' + esc(x.meta) + '</p>' + (x.sponsor ? '<p class="event-sponsor">Sponsored by <b>' + esc(x.sponsor) + '</b></p>' : '') + P.calendarButton(S, i) + '</div></li>'; }).join('') + '</ul></div>' +
      '<div class="news"><h3>News from the ' + esc(org()) + '</h3><ul>' + e.news.map(function (n) { return '<li><time>' + esc(n.date) + '</time><strong>' + esc(n.title) + '</strong><p>' + esc(n.text) + '</p></li>'; }).join('') + '</ul></div></div></section>';
  }

  function support() {
    var s = S.support; if (!s) return '';
    var f = s.fund, pct = f.goal ? Math.round(f.raised / f.goal * 100) : 0;
    return '<section class="band band--accent" id="support" aria-labelledby="sup-h">' + sparks('accent') + '<div class="wrap support-grid"><div><h2 id="sup-h">' + esc(s.title) + '</h2><p class="lede">' + esc(s.text) + '</p>' +
      '<div class="card fund"><h3>' + esc(f.name) + '</h3>' + (f.goal ? '<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="Fund drive progress"><i style="width:' + pct + '%"></i></div>' +
      '<div class="fund-nums"><span><b>' + money(f.raised) + '</b> raised</span><span>of ' + money(f.goal) + '</span></div>' : '') + '<p class="fund-note">' + esc(f.note) + '</p>' +
      P.freq(S) + '<div class="amounts" role="group" aria-label="Gift amount">' + s.amounts.map(function (a) { return '<button class="amount" type="button" data-amount="' + a + '" aria-pressed="' + (state.amount === a) + '">' + money(a) + '</button>'; }).join('') + '</div>' +
      '<button class="btn btn--dusk" type="button" data-donate>' + I('heart') + '<span>' + (state.amount ? 'Donate ' + money(state.amount) : 'Donate') + '</span></button>' +
      '<p class="demo-note" id="donate-note" hidden>' + esc(s.demoNote || "Demo only. On a live site this button opens the company's payment page.") + '</p>' + P.giveQr(S) + '</div></div>' +
      '<div class="support-side">' + (s.hall ? '<div class="card hall"><h3>' + esc(s.hall.name) + '</h3><p>' + esc(s.hall.text) + '</p>' + topicLink(s.hall.cta.label, s.hall.cta.topic, 'btn btn--gold') + '</div>' : '') + P.signs(S) +
      '<div class="other"><h3>Other ways to give</h3><ul>' + s.other.map(function (x) { return '<li>' + I('check') + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul></div></div></div></section>';
  }

  function partners() {
    var p = S.partners; if (!p) return '';
    return '<section class="band" id="partners" aria-labelledby="par-h"><div class="wrap"><div class="head"><h2 id="par-h">' + esc(p.title) + '</h2><p class="lede">' + esc(p.text) + '</p></div>' +
      '<ul class="tiers">' + p.tiers.map(function (t) { return '<li class="tier"><h3>' + esc(t.name) + '</h3><p class="price">' + esc(t.price) + '</p><ul>' + t.items.map(function (x) { return '<li>' + I('check') + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul></li>'; }).join('') + '</ul>' +
      '<h3 class="wall-title">' + esc(p.wallTitle || "This year's partners") + '</h3><ul class="wall">' + p.wall.map(function (w, i) { return '<li style="--i:' + i + '"' + (w.logo ? ' class="has-logo"><img class="wall-logo" src="' + esc(w.logo) + '" alt="" width="56" height="56" loading="lazy"' : '') + '><div><b>' + esc(w.name) + '</b><span>' + esc(w.note || (w.tier + ' partner')) + '</span></div></li>'; }).join('') + '</ul>' +
      '<div class="partners-foot"><p>' + esc(p.disclosure) + ' ' + P.reportButton(S) + '</p>' + topicLink(p.cta.label, p.cta.topic, 'btn') + '</div></div></section>';
  }

  function gallery() {
    var g = S.gallery;
    if (!g || !g.items || !g.items.length) return '';
    return '<section class="band" id="photos" aria-labelledby="gal-h"><div class="wrap"><div class="head"><h2 id="gal-h">' + esc(g.title) + '</h2></div><ul class="gallery">' +
      g.items.map(function (x) { return '<li><figure><img src="' + esc(x.src) + '" alt="' + esc(x.alt || '') + '" loading="lazy">' + (x.caption ? '<figcaption>' + esc(x.caption) + '</figcaption>' : '') + '</figure></li>'; }).join('') + '</ul></div></section>';
  }

  function feature(x, id) {
    if (!x) return '';
    return '<section class="band band--concrete" id="' + id + '" aria-labelledby="' + id + '-h"><div class="wrap"><div class="head"><h2 id="' + id + '-h">' + esc(x.title) + '</h2><p class="lede">' + esc(x.text) + '</p></div>' +
      '<div class="feature"><div><ul class="feature-facts">' + (x.facts || []).map(function (f) { return '<li><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span></li>'; }).join('') + '</ul>' +
      (x.cta ? topicLink(x.cta.label, x.cta.topic, 'btn') : '') + '</div>' +
      (x.photos && x.photos.length ? '<ul class="gallery gallery--two">' + x.photos.map(function (g) { return '<li><figure><img src="' + esc(g.src) + '" alt="' + esc(g.alt || '') + '" loading="lazy"><figcaption>' + esc(g.caption || '') + '</figcaption></figure></li>'; }).join('') + '</ul>' : '') + '</div></div></section>';
  }
  /* A fundraising campaign in phases (S.buildatruck): each phase with its goal, date and progress,
     then why it is needed. */
  function campaign() {
    var c = S.buildatruck; if (!c) return '';
    return '<section class="band band--concrete campaign" id="' + esc(c.id || 'campaign') + '" aria-labelledby="camp-h"><div class="wrap"><div class="head"><h2 id="camp-h">' + esc(c.title) + '</h2><p class="lede">' + esc(c.text) + '</p></div>' +
      '<div class="camp-phases">' + c.phases.map(function (p) {
        var pct = p.raised ? Math.round(p.raised / p.goal * 100) : 0;
        return '<article class="camp-phase">' + (p.photo ? '<img class="camp-img" src="' + esc(p.photo) + '" alt="' + esc(p.alt || '') + '" loading="lazy">' : '') + '<div class="camp-body"><p class="camp-kicker">' + esc(p.kicker) + '</p><h3>' + esc(p.title) + '</h3>' +
          '<p class="camp-goal"><b>' + money(p.goal) + '</b> needed by ' + esc(p.by) + '</p>' +
          (p.raised ? '<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="' + esc(p.title) + ' progress"><i style="width:' + pct + '%"></i></div><div class="fund-nums"><span><b>' + money(p.raised) + '</b> raised</span><span>' + money(p.goal - p.raised) + ' to go</span></div>' : '') +
          '<p class="camp-text">' + esc(p.text) + '</p></div></article>';
      }).join('') + '</div>' +
      (c.why ? '<div class="camp-why"><h3>' + esc(c.whyTitle) + '</h3><div class="camp-why-cols">' + c.why.map(function (g) { return '<div><h4>' + esc(g.title) + '</h4><ul>' + g.items.map(function (x) { return '<li>' + I('check') + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul></div>'; }).join('') + '</div></div>' : '') +
      '<div class="camp-foot">' + (c.cta ? '<a class="btn" href="' + esc(c.cta.href) + '">' + esc(c.cta.label) + '</a>' : '') + '<div>' + (c.notes || []).map(function (n) { return '<p>' + esc(n) + '</p>'; }).join('') + '</div></div></div></section>';
  }
  /* A page for one person (S.chiefPage, S.mayor: any data block with `profile: true`): a portrait (or their
     initials until a photo comes), the facts that matter, a career ladder, more facts and photos. */
  function inits(name) {
    var parts = String(name).replace(/["“”][^"“”]*["“”]/g, ' ').replace(/\b(Jr|Sr|II|III)\.?$/i, '').trim().split(/\s+/);
    return ((parts[0] || '').charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : '')).toUpperCase();
  }
  function profilePic(x, cls) {
    return x.portrait ? '<img src="' + esc(x.portrait) + '" alt="' + esc(x.portraitAlt || (x.kicker + ' ' + x.name)) + '"' + (cls === 'lead' ? '' : ' loading="lazy"') + '>'
      : '<div class="profile-mono" aria-hidden="true"><span>' + esc(inits(x.name)) + '</span></div>';
  }
  function profile(x, k) {
    var id = x.id || k;
    return '<section class="band profile profile--' + esc(id) + '" id="' + esc(id) + '" aria-labelledby="' + esc(id) + '-h"><div class="wrap">' +
      '<div class="profile-top"><figure class="profile-pic' + (x.portrait ? '' : ' profile-pic--mono') + '">' + profilePic(x, 'lead') + (x.portraitCaption ? '<figcaption>' + esc(x.portraitCaption) + '</figcaption>' : '') + '</figure>' +
      '<div class="profile-copy"><p class="profile-kicker">' + esc(x.kicker) + '</p><h2 id="' + esc(id) + '-h">' + esc(x.name) + '</h2>' +
      (x.title ? '<p class="profile-title">' + esc(x.title) + '</p>' : '') + (x.lead ? '<p class="profile-lead">' + esc(x.lead) + '</p>' : '') +
      (x.badges && x.badges.length ? '<ul class="profile-badges">' + x.badges.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' : '') +
      (x.note ? '<p class="profile-note">' + esc(x.note) + '</p>' : '') +
      (x.placeholder ? '<p class="placeholder-note">' + esc(x.placeholder) + '</p>' : '') + '</div></div>' +
      (x.ladder && x.ladder.length ? '<h3 class="profile-sub">' + esc(x.ladderTitle || 'Career') + '</h3><ol class="profile-ladder" style="--n:' + x.ladder.length + '">' +
        x.ladder.map(function (s, i) { return '<li style="--i:' + i + '"><b>' + esc(s.year) + '</b><strong>' + esc(s.title) + '</strong>' + (s.text ? '<span>' + esc(s.text) + '</span>' : '') + '</li>'; }).join('') + '</ol>' : '') +
      (x.facts && x.facts.length ? '<dl class="profile-facts">' + x.facts.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
      (x.photos && x.photos.length ? (x.photosTitle ? '<h3 class="profile-sub">' + esc(x.photosTitle) + '</h3>' : '') + '<ul class="profile-photos" data-n="' + x.photos.length + '">' + x.photos.map(function (g) {
        return '<li><figure><img src="' + esc(g.src) + '" alt="' + esc(g.alt || '') + '"' + (g.pos ? ' style="object-position:' + esc(g.pos) + '"' : '') + ' loading="lazy">' + (g.caption ? '<figcaption>' + esc(g.caption) + '</figcaption>' : '') + '</figure></li>'; }).join('') + '</ul>' : '') +
      (x.galleries || []).map(function (gal) { return '<h3 class="profile-sub">' + esc(gal.title) + '</h3><ul class="profile-photos' + (gal.portrait ? ' profile-photos--portrait' : '') + '" data-n="' + gal.photos.length + '">' + gal.photos.map(function (g) {
        return '<li><figure><img src="' + esc(g.src) + '" alt="' + esc(g.alt || g.caption || '') + '"' + (g.pos ? ' style="object-position:' + esc(g.pos) + '"' : '') + ' loading="lazy">' + (g.caption ? '<figcaption>' + esc(g.caption) + '</figcaption>' : '') + '</figure></li>'; }).join('') + '</ul>'; }).join('') +
      (x.credit ? '<p class="profile-credit">' + esc(x.credit) + '</p>' : '') + '</div></section>';
  }
  /* ---------- a firehouse's own page (S.houses) ----------
     The house, its companies and its story, built from what is already known, with plainly
     marked frames for the videos, interviews and photos its crews will add. Each house gets a
     bay of its own (no door on the front); its card in the Firehouses bay opens it. */
  var CAM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg>';
  var PLAY = '<svg class="hs-play" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="rgba(14,15,17,.72)" stroke="#fff" stroke-width="2"/><path d="M26 20v24l19-12z" fill="#fff"/></svg>';
  function hsPhotos(list, cls) {
    return '<ul class="hs-photos' + (cls ? ' ' + cls : '') + '">' + list.map(function (g) {
      return '<li><figure>' + (g.src ? '<img src="' + esc(g.src) + '" alt="' + esc(g.alt || g.caption || '') + '" loading="lazy">' : '<span class="hs-coming" aria-hidden="true">' + CAM + '</span>') +
        (g.caption ? '<figcaption>' + (g.src ? '' : '<b class="hs-flag">Photo coming</b> ') + esc(g.caption) + '</figcaption>' : '') + '</figure></li>'; }).join('') + '</ul>';
  }
  function hsVideo(v) {
    return '<figure class="hs-video"><div class="hs-frame">' + (v.poster ? '<img src="' + esc(v.poster) + '" alt="" loading="lazy">' : '') + PLAY +
      '<span class="hs-flag hs-flag--on">' + esc(v.flag || 'Video coming') + '</span></div>' +
      (v.caption ? '<figcaption>' + esc(v.caption) + '</figcaption>' : '') + '</figure>';
  }
  function hsTodo(t) { return t ? '<p class="hs-todo"><b>To gather</b> ' + esc(t) + '</p>' : ''; }
  function hsSignature(s) {
    var top = '<p class="hs-sig-kicker">' + esc(s.kicker || 'Only at this house') + '</p><h3 class="hs-sig-h">' + esc(s.title) + '</h3>' + (s.text ? '<p class="hs-sig-text">' + esc(s.text) + '</p>' : '');
    var side = '';
    if (s.points) side += '<ul class="hs-points">' + s.points.map(function (p) { return '<li><strong>' + esc(p[0]) + '</strong><span>' + esc(p[1]) + '</span></li>'; }).join('') + '</ul>';
    if (s.outline) side += '<div class="hs-outline"><p class="hs-outline-h">' + esc(s.outline.title) + '</p><ol>' + s.outline.items.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ol></div>';
    var body = '';
    if (s.kind === 'video') body = '<div class="hs-sig-grid"><div>' + hsVideo(s.video) + '</div><div>' + top + side + hsTodo(s.todo) + '</div></div>';
    else if (s.kind === 'videos') body = '<div class="hs-sig-wide">' + top + hsTodo(s.todo) + '</div><ul class="hs-videos">' + s.videos.map(function (v) { return '<li>' + hsVideo(v) + '</li>'; }).join('') + '</ul>';
    else if (s.kind === 'patch') body = '<div class="hs-sig-grid hs-sig-grid--patch"><figure class="hs-patch"><img src="' + esc(s.patch.src) + '" alt="' + esc(s.patch.alt) + '" loading="lazy"><figcaption>' + esc(s.patch.caption) + '</figcaption></figure><div>' + top + side + hsTodo(s.todo) + '</div></div>' +
      (s.rigs ? '<h4 class="hs-sub">' + esc(s.rigs.title) + '</h4><ol class="hs-rigs">' + s.rigs.items.map(function (r) { return '<li><figure><img src="' + esc(r.src) + '" alt="' + esc(r.alt) + '" loading="lazy"><figcaption><b>' + esc(r.year) + '</b>' + esc(r.caption) + '</figcaption></figure></li>'; }).join('') + '</ol>' : '');
    else if (s.kind === 'dispatch') {
      var d = s.dispatch;
      body = '<div class="hs-sig-wide">' + top + '</div><div class="hs-move">' +
        d.places.map(function (p, i) { return (i ? '<span class="hs-arrow" aria-hidden="true">\u2192</span>' : '') + '<div class="hs-place' + (i ? ' hs-place--next' : '') + '"><p class="hs-place-k">' + esc(p.when) + '</p><p class="hs-place-a">' + esc(p.address) + '</p><p class="hs-place-t">' + esc(p.text) + '</p></div>'; }).join('') + '</div>' +
        '<h4 class="hs-sub">' + esc(d.progressTitle) + '</h4><ol class="hs-steps">' + d.steps.map(function (st) { return '<li><b>' + esc(st[0]) + '</b><span>' + esc(st[1]) + '</span></li>'; }).join('') + '</ol>' + hsTodo(d.progressTodo) +
        '<div class="hs-news"><div class="hs-news-mast"><p class="hs-news-k">' + esc(d.newsletter.kicker) + '</p><p class="hs-news-t">' + esc(d.newsletter.title) + '</p></div><div><p>' + esc(d.newsletter.text) + '</p><ul class="hs-news-list">' + d.newsletter.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' + hsTodo(d.newsletter.todo) + '</div></div>';
    }
    return '<div class="hs-sig">' + body + '</div>';
  }
  function hsTours() {
    var c = S.officers && S.officers.chart; if (!c || !c.right) return '';
    return '<ol class="org-row hs-tours">' + c.right.map(function (p) { return orgBox(p, ''); }).join('') + '</ol>';
  }
  function house(h, i) {
    var all = S.houses, prev = all[(i + all.length - 1) % all.length], next = all[(i + 1) % all.length], id = 'house-' + h.id;
    return '<section class="band hs" id="' + id + '" aria-labelledby="' + id + '-h"><div class="wrap">' +
      '<p class="hs-back"><a href="#stations">' + esc(S.housesBack || 'All the firehouses') + '</a></p>' +
      '<div class="hs-top"><div class="hs-copy"><p class="hs-kicker">' + esc(h.kicker) + '</p><h2 id="' + id + '-h">' + esc(h.name) + '</h2>' +
        '<p class="hs-addr">' + I('pin') + esc(h.address) + '</p><p class="sta-units hs-units">' + plates(h.units) + '</p>' +
        '<p class="hs-lead">' + esc(h.lead) + '</p>' +
        (h.facts ? '<dl class="hs-facts">' + h.facts.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' : '') + '</div>' +
        '<figure class="hs-pic"><img src="' + esc(h.photo) + '" alt="' + esc(h.photoAlt) + '"><figcaption>' + esc(h.photoCaption || h.photoAlt) + '</figcaption></figure></div>' +
      (h.signature ? hsSignature(h.signature) : '') +
      (h.topics ? '<h3 class="hs-h3">' + esc(h.topicsTitle || 'Inside the house') + '</h3><ul class="hs-topics">' + h.topics.map(function (t) {
        return '<li class="hs-topic">' + (t.photo ? '<img src="' + esc(t.photo) + '" alt="' + esc(t.alt || '') + '" loading="lazy">' : '') + '<div><h4>' + esc(t.title) + '</h4><p>' + esc(t.text) + '</p>' +
          (t.link ? '<p><a class="link" href="' + esc(t.link[1]) + '">' + esc(t.link[0]) + '</a></p>' : '') + (t.tours ? hsTours() : '') + hsTodo(t.todo) + '</div></li>'; }).join('') + '</ul>' : '') +
      (h.interview ? '<div class="hs-interview"><h3 class="hs-h3">' + esc(h.interview.title || 'In their words') + '</h3><p class="hs-int-who">' + esc(h.interview.who) + '</p><ol class="hs-qs">' +
        h.interview.questions.map(function (q) { return '<li><p class="hs-q">' + esc(q) + '</p><p class="hs-a"><b class="hs-flag">Answer coming</b> From the interview.</p></li>'; }).join('') + '</ol></div>' : '') +
      (h.timeline ? '<h3 class="hs-h3">' + esc(h.timelineTitle || 'The house through the years') + '</h3><ol class="hs-time">' + h.timeline.map(function (t) { return '<li><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></li>'; }).join('') + '</ol>' : '') +
      (h.photos ? '<h3 class="hs-h3">' + esc(h.photosTitle || 'Photos') + '</h3>' + hsPhotos(h.photos) : '') +
      (h.collect ? '<div class="hs-collect"><h3 class="hs-h3">' + esc(S.housesCollectTitle || 'Still to come from the crew') + '</h3><ul>' + h.collect.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' : '') +
      (h.credit ? '<p class="profile-credit">' + esc(h.credit) + '</p>' : '') +
      '<nav class="hs-pn" aria-label="More firehouses"><a href="#house-' + esc(prev.id) + '"><span>Previous firehouse</span><strong>\u2190 ' + esc(prev.short) + '</strong></a><a href="#house-' + esc(next.id) + '"><span>Next firehouse</span><strong>' + esc(next.short) + ' \u2192</strong></a></nav>' +
      '</div></section>';
  }
  /* Two cards that lead to the profiles (S.leaders), for the home page. */
  function leaders() {
    var L = S.leaders; if (!L) return '';
    return '<section class="band leaders" id="leaders" aria-labelledby="leaders-h"><div class="wrap"><h2 class="leaders-h" id="leaders-h">' + esc(L.title) + '</h2><div class="leaders-grid">' +
      L.items.map(function (it) {
        var x = S[it.ref]; if (!x) return '';
        return '<a class="leader-card" href="#' + esc(x.id || it.ref) + '"><span class="leader-pic' + (x.portrait ? '' : ' leader-pic--mono') + '">' + profilePic(x) + '</span><span class="leader-copy"><span class="leader-kicker">' + esc(x.kicker) + '</span><strong>' + esc(x.name) + '</strong><span class="leader-line">' + esc(it.line) + '</span><span class="leader-go">' + esc(it.link) + ' <span aria-hidden="true">&rarr;</span></span></span></a>';
      }).join('') + '</div></div></section>';
  }
  /* A big photo with a short dedication beside or over it (S.tribute). */
  function tribute() {
    var t = S.tribute; if (!t || !t.photo) return '';
    return '<section class="band tribute" id="' + esc(t.id || 'remember') + '" aria-labelledby="trib-h"><div class="wrap"><figure class="tribute-fig"><img src="' + esc(t.photo) + '" alt="' + esc(t.alt || '') + '" loading="lazy"' + (t.width ? ' width="' + t.width + '" height="' + t.height + '"' : '') + '>' +
      '<figcaption class="tribute-copy"><h2 id="trib-h">' + esc(t.title) + '</h2><p>' + esc(t.text) + '</p>' + (t.caption ? '<small>' + esc(t.caption) + '</small>' : '') + '</figcaption></figure></div></section>';
  }
  function roll() {
    var r = S.roll; if (!r) return '';
    return '<section class="band" id="members" aria-labelledby="roll-h"><div class="wrap"><div class="head"><h2 id="roll-h">' + esc(r.title) + '</h2><p class="lede">' + esc(r.text) + '</p></div><div class="roll">' +
      r.groups.map(function (g) { return '<div><h3>' + esc(g.title) + ' <span>' + g.names.length + '</span></h3><ul>' + g.names.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' + (g.note ? '<p class="roll-note">' + esc(g.note) + '</p>' : '') + '</div>'; }).join('') +
      '</div>' + (r.foot ? '<p class="roll-foot">' + esc(r.foot) + '</p>' : '') + '</div></section>';
  }
  /* Concept mode: a label that stays on screen and a "Sample" tag in every section that holds placeholder content. */
  function conceptMarks() {
    var c = S.concept, old = document.getElementById('concept-badge');
    if (old) old.remove();
    if (!c) return;
    Object.keys(c.sample || {}).forEach(function (id) {
      var sec = document.getElementById(id), h = sec && sec.querySelector('h2');
      if (h) h.insertAdjacentHTML('afterend', '<p class="sample-tag"><b>Sample</b> ' + esc(c.sample[id]) + '</p>');
    });
    var shut = false;
    try { shut = window.sessionStorage.getItem('concept-badge-off') === '1'; } catch (e) { /* storage blocked: show it */ }
    if (!shut) document.body.insertAdjacentHTML('beforeend', '<aside class="concept-badge" id="concept-badge" aria-label="About this page"><b>' + esc(c.badge) + '</b><span>' + esc(c.badgeNote) + '</span>' + P.tourButton(S) + '<button class="badge-x" type="button" data-badge-close aria-label="Hide this label">' + I('close') + '</button></aside>');
  }

  function mobileBar() {
    return '<nav class="mbar" aria-label="Quick actions"><a href="tel:' + esc(S.contact.nonEmergency.replace(/[^0-9]/g, '')) + '">' + I('phone') + esc(S.mobileCall || 'Call station') + '</a><a href="#join">' + I('ladder') + 'Join</a><a href="' + esc((S.mobileCta || cta()).href) + '">' + I((S.mobileCta && S.mobileCta.icon) || 'heart') + esc((S.mobileCta || cta()).label) + '</a></nav>';
  }

  function jsonLd() {
    if (S.concept) { var gone = document.getElementById('ld'); if (gone) gone.remove(); return; }
    var c = S.contact, d = { '@context': 'https://schema.org', '@type': 'FireStation', name: S.company, foundingDate: String(S.founded), telephone: c.nonEmergency, email: c.email, address: { '@type': 'PostalAddress', streetAddress: c.address, addressLocality: S.town, addressRegion: S.state } };
    var el = document.getElementById('ld');
    if (!el) { el = document.createElement('script'); el.type = 'application/ld+json'; el.id = 'ld'; document.head.appendChild(el); }
    el.textContent = JSON.stringify(d);
  }

  function history() {
    var h = S.history;
    return '<section class="band band--dusk" id="history" aria-labelledby="his-h">' + sparks('dusk') + '<div class="wrap"><div class="head"><h2 id="his-h">' + esc(h.title) + '</h2></div><ol class="timeline">' +
      h.items.map(function (x, i) { return '<li style="--i:' + i + '"><b>' + esc(x.year) + '</b><strong>' + esc(x.title) + '</strong><p>' + esc(x.text) + '</p></li>'; }).join('') + '</ol>' +
      (h.photos && h.photos.length ? '<ul class="gallery gallery--dusk">' + h.photos.map(function (x) { return '<li><figure><img src="' + esc(x.src) + '" alt="' + esc(x.alt || '') + '" loading="lazy"><figcaption>' + esc(x.caption || '') + '</figcaption></figure></li>'; }).join('') + '</ul>' : '') +
      (h.chiefs && h.chiefs.length ? '<h3 class="chiefs-title">' + esc(h.chiefsTitle || 'Chiefs of the company') + '</h3><ol class="chiefs">' + h.chiefs.map(function (x) { return '<li><strong>' + esc(x[0]) + '</strong><span>' + esc(x[1] || '') + '</span></li>'; }).join('') + '</ol>' : '') + '</div></section>';
  }

  function contact() {
    var c = S.contact, f = S.contactForm;
    return '<section class="band band--concrete" id="contact" aria-labelledby="con-h"><div class="wrap"><div class="head"><h2 id="con-h">' + esc(f.title) + '</h2></div><div class="contact-grid"><div>' +
      '<div class="contact-map">' + A.map(S) + '</div><dl class="facts">' +
      '<div><dt>' + esc(f.stationLabel || ('Station ' + S.station)) + '</dt><dd>' + esc(c.address) + '<br>' + esc(c.cityLine) + '</dd></div>' +
      '<div><dt>Non-emergency</dt><dd>' + esc(c.nonEmergency) + '</dd></div>' +
      (c.drill ? '<div><dt>Drill night</dt><dd>' + esc(c.drill) + '</dd></div>' : '') +
      (c.meeting ? '<div><dt>Company meeting</dt><dd>' + esc(c.meeting) + '</dd></div>' : '') +
      (c.email ? '<div><dt>' + esc(c.emailLabel || 'Email') + '</dt><dd>' + esc(c.email) + '</dd></div>' : '') +
      (c.extra || []).map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') +
      '<div><dt>Emergency</dt><dd>Call 911</dd></div></dl></div>' +
      '<form class="card form" data-form novalidate><label>Name<input name="name" autocomplete="name" required></label><label>Phone<input name="phone" type="tel" autocomplete="tel"></label>' +
      '<label class="full">Email<input name="email" type="email" autocomplete="email" required></label>' +
      '<label class="full">What is this about?<select name="topic" id="topic">' + f.topics.map(function (t) { return '<option>' + esc(t) + '</option>'; }).join('') + '</select></label>' +
      '<label class="full">Message<textarea name="message"></textarea></label>' +
      '<button class="btn full" type="submit">Send message</button>' +
      '<p class="demo-note full" data-form-note hidden></p></form></div></div></section>';
  }


  /* The welcome (js/welcome.js). It opens on every visit until the visitor ticks "Don't show this again";
     `force` plays it regardless. With `once: true` in the data it shows a single time instead. */
  function welcome(force) {
    var w = S.welcome, FW = window.FireWelcome;
    if (!w || w.on === false || !FW) return false;
    var key = 'welcome-off:' + (w.id || 'v1'), off = false;
    try { off = window.localStorage.getItem(key) === '1'; } catch (e) { /* storage blocked: show it */ }
    if (off && !force) return false;
    FW.open({
      badge: emblem(), title: esc(w.title), text: esc(w.text || ''), button: esc(w.button || 'Take a look around'), still: state.still,
      links: (w.links || []).map(function (l) { return { href: esc(l.href), label: esc(l.label) }; }),
      note: S.concept ? esc(S.concept.badge + '. ' + S.concept.badgeNote) : esc(w.note || ''),
      again: w.once ? null : { label: esc(w.again || "Don't show this again"), checked: off },
      onClose: function (dont) {
        try { if (dont || w.once) window.localStorage.setItem(key, '1'); else window.localStorage.removeItem(key); } catch (e) { /* it will show again next visit */ }
        hintDoors();
      }
    });
    return true;
  }
  function footer() {
    var c = S.contact, word = S.town.toUpperCase(), ww = Math.max(260, Math.round(word.length * 55));
    return '<footer class="site-footer"><div class="wrap"><div class="foot-grid">' +
      '<div class="foot-brand">' + emblem() + '<div><b>' + esc(S.company) + '</b><p>' + esc(c.address) + ', ' + esc(c.cityLine) + '<br>' + esc(c.nonEmergency) + '</p></div></div>' +
      '<div class="foot-col"><h3>The ' + esc(org()) + '</h3><ul><li><a href="#join">Join</a></li>' + (S.stations && S.stations.items && S.stations.items.length ? '<li><a href="#stations">Stations</a></li>' : '') + '<li><a href="#apparatus">Apparatus</a></li><li><a href="#officers">Officers</a></li><li><a href="#history">History</a></li></ul></div>' +
      '<div class="foot-col"><h3>For residents</h3><ul><li><a href="#safety">Fire safety</a></li>' + (S.events ? '<li><a href="#events">Events</a></li>' : '') + (S.support ? '<li><a href="#support">Donate</a></li>' : '') + (S.prevention ? '<li><a href="#prevention">Fire prevention</a></li>' : '') + (S.community ? '<li><a href="#community">' + esc(S.community.navLabel || 'Ways to help') + '</a></li>' : '') + (S.partners ? '<li><a href="#partners">Partners</a></li>' : '') + '</ul></div>' +
      '<div class="foot-col"><h3>' + esc(S.footer.followTitle || 'Follow and sign in') + '</h3><ul>' + (c.social || []).map(function (s) { return '<li><a href="' + esc(s.url) + '"' + (s.icon ? ' class="soc" target="_blank" rel="noopener"' : '') + '>' + (SOCIAL_IC[s.icon] || '') + esc(s.label) + '</a></li>'; }).join('') + '<li><button type="button" data-open="members">Members\' area</button></li></ul></div></div>' +
      '<div class="foot-legal"><p class="foot-911">In an emergency, call 911. This website is not monitored.</p><p>&copy; ' + new Date().getFullYear() + ' ' + esc(S.company) + '.' + (S.footer.status === undefined ? ' A 501(c)(3) nonprofit.' : (S.footer.status ? ' ' + esc(S.footer.status) : '')) + (S.footer.builtBy ? ' ' + esc(S.footer.builtBy) : '') + '</p><p>' + esc(S.footer.sample) + '</p>' + (motionOn() || S.welcome || S.tour ? '<p class="foot-tools">' + (motionOn() ? stillButton('foot-still') : '') + (S.welcome && S.welcome.on !== false ? '<button class="foot-still" type="button" data-welcome>' + I('play') + '<span>Play the welcome again</span></button>' : '') + (S.tour ? '<button class="foot-still" type="button" data-tour>' + I('play') + '<span>' + esc(S.tour.button || 'Take the tour') + '</span></button>' : '') + '</p>' : '') + '</div></div>' +
      '<svg class="foot-word" viewBox="0 0 ' + ww + ' 100" aria-hidden="true" focusable="false"><text x="0" y="100" textLength="' + ww + '" lengthAdjust="spacingAndGlyphs">' + esc(word) + '</text></svg><div class="chevrons" aria-hidden="true"></div></footer>';
  }

  function membersDialog() {
    return '<dialog id="members" aria-labelledby="mem-h"><div class="dlg"><h2 id="mem-h">Members\' area</h2><ul>' +
      ['Duty roster and drill sign-in', 'Training calendar and certificates', 'Truck checks and maintenance requests', 'Minutes, bylaws and SOGs'].map(function (x) { return '<li>' + I('check') + '<span>' + x + '</span></li>'; }).join('') +
      '</ul><p class="demo-note">Demo only. On a live site, members sign in here.</p><button class="btn btn--line" type="button" data-close>Close</button></div></dialog>';
  }

  /* ---------- template controls (delete this block for a live site) ---------- */
  var PRESETS = [
    { name: 'Red with a white cab', livery: { body: '#C4161C', upper: '#F5F3EC', stripe: '#E9B949', letter: '#E9B949' }, accent: '#C4161C' },
    { name: 'Black over red', livery: { body: '#B3131B', upper: '#16181D', stripe: '#F5F3EC', letter: '#E9B949' }, accent: '#B3131B' },
    { name: 'White with blue', livery: { body: '#F5F3EC', upper: '#F5F3EC', stripe: '#1D4E89', letter: '#1D4E89' }, accent: '#1D4E89' },
    { name: 'Forest green', livery: { body: '#1F5D3A', upper: '#F5F3EC', stripe: '#E9B949', letter: '#E9B949' }, accent: '#1F5D3A' }
  ];
  function controls() {
    var el = document.createElement('div');
    el.innerHTML = '<button class="tc-open" type="button" aria-expanded="false" aria-controls="tc">' + I('tune') + '<span>Template controls</span></button>' +
      '<div class="tc" id="tc" hidden><h2>Template controls</h2><p>Rename the town and repaint the rigs. The whole site re-letters itself.</p>' +
      '<div class="tc-row"><label>Town<input id="tc-town" maxlength="22" value="' + esc(RAW.town) + '"></label><label>Station<input id="tc-station" maxlength="3" value="' + esc(RAW.station) + '"></label></div>' +
      '<fieldset><legend>Rig colors</legend><div class="swatches">' + PRESETS.map(function (p, i) {
        return '<button class="swatch" type="button" data-preset="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="' + p.name + '" title="' + p.name + '"><span style="background:' + p.livery.upper + '"></span><span style="background:' + p.livery.body + '"></span><span style="background:' + p.livery.stripe + '"></span></button>';
      }).join('') + '</div></fieldset></div>';
    document.body.appendChild(el);
  }

  /* ---------- render ---------- */
  function theme() {
    var r = document.documentElement.style;
    r.setProperty('--accent', S.accent);
    r.setProperty('--accent-deep', shade(S.accent, 0.72));
    document.title = S.company + (S.concept ? ' (website concept, not the official site)' : (S.sampleBanner ? ' (sample site, design 2)' : ''));
  }
  function render() {
    S = resolve(RAW);
    theme();
    function bay(id, html) { return '<div class="bay" data-bay="' + id + '"' + (id === state.bay ? '' : ' hidden') + '>' + (id === 'home' ? '' : bayNav(id)) + html + '</div>'; }
    var SECT = {
      hero: hero, tribute: tribute, buildatruck: campaign, partnerBanner: partnerBanner, tasks: tasks, calls: calls, safety: safety, contact: contact, join: join, apparatus: apparatus, stations: stations,
      officers: officers, leaders: leaders, roll: roll, history: history, events: events, support: support, partners: partners, gallery: gallery,
      lake: function () { return P.lake(S, ''); }, neighbors: function () { return P.neighbors(S); }, year: function () { return P.year(S); },
      santa: function () { return P.santa(S, ''); }, feed: function () { return P.feed(S); },
      juniors: function () { return feature(S.juniors, 'juniors'); }, prevention: function () { return feature(S.prevention, 'prevention'); }, community: function () { return feature(S.community, 'community'); }
    };
    var BAYS = S.bays || {
      home: ['hero', 'partnerBanner', 'tasks', 'calls', 'safety', 'lake', 'contact'], join: ['join', 'juniors', 'neighbors'], rigs: ['apparatus', 'stations'],
      people: ['officers', 'roll', 'year', 'history'], events: ['events', 'santa', 'feed'], give: ['support', 'partners', 'gallery']
    };
    (S.houses || []).forEach(function (h, i) { BAYS['house-' + h.id] = ['house:' + i]; SECT['house:' + i] = function () { return house(h, i); }; });
    app.innerHTML = header() + '<main id="main">' +
      Object.keys(BAYS).map(function (id) { return bay(id, BAYS[id].map(function (k) { return SECT[k] ? SECT[k]() : (S[k] && S[k].profile ? profile(S[k], k) : (S[k] && S[k].facts ? feature(S[k], k) : '')); }).join('')); }).join('') +
      '</main>' + footer() + mobileBar() + membersDialog() + P.dialogs(S);
    jsonLd();
    conceptMarks();
    /* on a phone the photographed building is wider than the screen: start with the doors in view */
    var pan = app.querySelector('.house-scroll'); if (pan && pan.scrollWidth > pan.clientWidth + 4) pan.scrollLeft = pan.scrollWidth * 0.4 - pan.clientWidth / 2;
    P.mount(app, S);
    fitGearName();
    state.first = false;
    document.documentElement.classList.toggle('is-still', motionOn() && state.still);
  }
  /* Show the bay that holds this section (or the bay itself), then bring the section into view. */
  function go(id) {
    var el = id && (document.getElementById(id) || app.querySelector('.bay[data-bay="' + id + '"]'));
    var b = el && el.closest ? el.closest('.bay') : null; if (!b) return false;
    var name = b.getAttribute('data-bay'), changed = name !== state.bay, first = b.querySelector('section');
    state.bay = name;
    app.querySelectorAll('.bay').forEach(function (x) { x.hidden = x !== b; });
    var navName = /^house-/.test(name) ? 'firehouses' : name;
    app.querySelectorAll('.nav a[data-bay]').forEach(function (a) { if (a.getAttribute('data-bay') === navName) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (el === b || el === first || id === 'top') window.scrollTo({ top: 0, behavior: 'instant' });
    else el.scrollIntoView({ behavior: changed || reduced ? 'instant' : 'smooth', block: 'start' });
    if (changed) liftDoor(-1);
    return true;
  }
  window.FireBays = { show: go };
  window.addEventListener('hashchange', function () { go(window.location.hash.slice(1) || 'top'); });

  function rerender() {
    var y = window.scrollY, active = document.activeElement && document.activeElement.id;
    render();
    window.scrollTo(0, y);
    if (active && document.getElementById(active)) document.getElementById(active).focus();
  }

  /* ---------- interactions (delegated, so they survive a re-render) ---------- */
  function showAd(i) {
    var ads = app.querySelectorAll('.pb-ad'), dots = app.querySelectorAll('.pb-dot');
    if (!ads.length) return;
    state.ad = (i + ads.length) % ads.length;
    ads.forEach(function (a, k) { var on = k === state.ad; a.classList.toggle('is-active', on); if (on) { a.removeAttribute('tabindex'); a.removeAttribute('aria-hidden'); } else { a.setAttribute('tabindex', '-1'); a.setAttribute('aria-hidden', 'true'); } });
    dots.forEach(function (d, k) { if (k === state.ad) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
  }
  function withUtm(url) {
    var u = S.partners.utm;
    if (!u || !/^https?:/.test(url)) return url;
    try { var x = new URL(url); if (!x.searchParams.has('utm_source')) { x.searchParams.set('utm_source', u.source); x.searchParams.set('utm_medium', u.medium || 'partner'); } return x.href; } catch (e) { return url; }
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-rig],[data-station],[data-ad],[data-ad-pause],[data-topic],[data-open],[data-close],[data-amount],[data-donate],[data-still],[data-gear-zoom],[data-welcome],[data-preset],[data-station-go],[data-rig-go],.bdoor,.nav-toggle,.tc-open,.pb-ad,.nav a');
    if (!t) return;
    if (t.matches('[data-rig],[data-rig-go]')) {
      state.rig = +(t.getAttribute('data-rig') || t.getAttribute('data-rig-go'));
      app.querySelectorAll('#apparatus .rig-tab').forEach(function (b, i) { var on = i === state.rig; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
      var panel = document.getElementById('rig-panel'); panel.innerHTML = rigPanel(); panel.setAttribute('aria-labelledby', 'rig-tab-' + state.rig);
    } else if (t.matches('[data-station],[data-station-go]')) {
      state.station = +(t.getAttribute('data-station') || t.getAttribute('data-station-go'));
      app.querySelectorAll('#stations .rig-tab').forEach(function (b, i) { var on = i === state.station; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
      var sp = document.getElementById('st-panel'); sp.innerHTML = stationPanel(); sp.setAttribute('aria-labelledby', 'st-tab-' + state.station);
    } else if (t.matches('.bdoor')) {
      /* a finger cannot hover: the first tap lifts the door, the second goes in */
      var bi = +t.getAttribute('data-bdoor');
      if (lastPointer !== 'mouse' && e.detail !== 0 && bi !== state.up) { e.preventDefault(); liftDoor(bi); }
    }
    else if (t.matches('[data-ad]')) { showAd(+t.getAttribute('data-ad')); }
    else if (t.matches('[data-ad-pause]')) {
      state.adPaused = !state.adPaused;
      t.innerHTML = I(state.adPaused ? 'play' : 'pause'); t.setAttribute('aria-label', state.adPaused ? 'Play partner rotation' : 'Pause partner rotation');
    } else if (t.matches('.pb-ad')) { var href = withUtm(t.getAttribute('href')); if (href !== t.getAttribute('href')) t.setAttribute('href', href); }
    else if (t.matches('[data-topic]')) { var sel = document.getElementById('topic'); if (sel) sel.value = t.getAttribute('data-topic'); }
    else if (t.matches('[data-open]')) { var d = document.getElementById(t.getAttribute('data-open')); if (d && d.showModal) d.showModal(); }
    else if (t.matches('[data-close]')) { t.closest('dialog').close(); }
    else if (t.matches('[data-amount]')) {
      state.amount = +t.getAttribute('data-amount');
      app.querySelectorAll('.amount').forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-amount') === state.amount); });
      app.querySelector('[data-donate] span').textContent = 'Donate ' + money(state.amount);
    } else if (t.matches('[data-donate]')) { document.getElementById('donate-note').hidden = false; }
    else if (t.matches('[data-still]')) { setStill(!state.still); }
    else if (t.matches('[data-gear-zoom]')) { setZoom(!state.zoom); }
    else if (t.matches('[data-welcome]')) { welcome(true); }
    else if (t.matches('.nav-toggle')) {
      var nav = document.getElementById('nav'), open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open); t.setAttribute('aria-expanded', open);
    } else if (t.matches('.nav a')) {
      document.getElementById('nav').classList.remove('is-open'); var nt = app.querySelector('.nav-toggle'); if (nt) nt.setAttribute('aria-expanded', 'false');
    } else if (t.matches('.tc-open')) {
      var tc = document.getElementById('tc'); tc.hidden = !tc.hidden; t.setAttribute('aria-expanded', !tc.hidden);
    } else if (t.matches('[data-preset]')) {
      var p = PRESETS[+t.getAttribute('data-preset')];
      RAW.livery = p.livery; RAW.accent = p.accent;
      document.querySelectorAll('.swatch').forEach(function (b) { b.setAttribute('aria-pressed', b === t); });
      rerender();
    }
  });

  document.addEventListener('keydown', function (e) {
    var tab = e.target.closest && e.target.closest('.rig-tab');
    if (!tab || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    var tabs = Array.prototype.slice.call(tab.parentNode.querySelectorAll('.rig-tab')), i = tabs.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : -1);
    var next = tabs[(i + tabs.length) % tabs.length]; next.click(); next.focus(); e.preventDefault();
  });

  /* a door lifts under the mouse or on keyboard focus, and drops when the pointer leaves the building */
  var lastPointer = 'mouse', touchAt = 0;
  document.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType || 'mouse'; if (lastPointer !== 'mouse') touchAt = Date.now(); }, true);
  document.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse' || !e.target.closest) return;
    var d = e.target.closest('.bdoor');
    if (d) liftDoor(+d.getAttribute('data-bdoor'));
    else if (state.up !== -1 && !e.target.closest('.house')) liftDoor(-1);
  });
  document.addEventListener('focusin', function (e) {
    /* a tap focuses the door just before it clicks it; leave that to the click, which lifts first and goes in second */
    var d = e.target.closest && e.target.closest('.bdoor'); if (d && Date.now() - touchAt > 700) liftDoor(+d.getAttribute('data-bdoor'));
  });

  document.addEventListener('input', function (e) {
    if (e.target.id === 'finder-q') { find(e.target.value); return; }
    if (e.target.id === 'sta-q') { findStation(e.target.value); return; }
    if (e.target.id === 'coat-name') {
      state.coat = e.target.value.trim();
      var box = document.getElementById('coat'), nm = state.coat || S.join.coatDefault;
      if (!setGearName() && box && !A.coatName(box, S, nm)) box.innerHTML = A.coat(S, nm);
    } else if (e.target.id === 'tc-town' || e.target.id === 'tc-station') {
      var town = document.getElementById('tc-town').value.trim(), st = document.getElementById('tc-station').value.trim();
      RAW.town = town || 'Your Town'; RAW.station = st || '1';
      rerender();
    }
  });

  document.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-form]'); if (!f) return;
    e.preventDefault();
    var note = f.querySelector('[data-form-note]'), name = f.elements.name.value.trim(), email = f.elements.email.value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) { note.textContent = 'Add your name and a valid email address so we can reply.'; note.hidden = false; (name ? f.elements.email : f.elements.name).focus(); return; }
    note.textContent = 'Demo only. On a live site, "' + f.elements.topic.value + '" would now be in the company\'s inbox.'; note.hidden = false;
  });

  document.addEventListener('click', function (e) {
    var x = e.target.closest && e.target.closest('[data-badge-close]'); if (!x) return;
    var badge = document.getElementById('concept-badge'); if (badge) badge.parentNode.removeChild(badge);
    try { window.sessionStorage.setItem('concept-badge-off', '1'); } catch (err) { /* it comes back on the next page load */ }
  });
  document.addEventListener('error', function (e) {
    var t = e.target; if (!t || t.tagName !== 'IMG' || t.getAttribute('data-fell') || !/^https?:/.test(t.getAttribute('src') || '')) return;
    t.setAttribute('data-fell', '1'); t.src = 'images/photo-missing.jpg';
  }, true);
  window.addEventListener('scroll', function () { var h = app.querySelector('.site-header'); if (h) h.classList.toggle('is-stuck', window.scrollY > 48); }, { passive: true });

  render();
  /* The doors stir once the visitor can see them: straight away, or when the welcome is closed.
     ?tour starts the guided tour instead of the welcome. */
  if (window.location.hash.length > 1) go(window.location.hash.slice(1));
  setTimeout(function () {
    if (/[?&]tour\b/.test(window.location.search)) { P.tour(); hintDoors(); }
    else if (!welcome(/[?&]welcome\b/.test(window.location.search))) hintDoors();
  }, 700);
  if (RAW.templateControls !== false) controls();
  setInterval(function () {
    if (state.adPaused || document.hidden) return;
    var frame = app.querySelector('.pb-frame'); if (!frame || frame.matches(':hover') || frame.contains(document.activeElement)) return;
    showAd(state.ad + 1);
  }, (RAW.partners.rotateSeconds || 7) * 1000);
})();
