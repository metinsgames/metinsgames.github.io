/* METINS GAME STUDIO — shared site script (no external libraries). */
(function () {
  'use strict';
  var S = window.SITE, G = window.GAMES, U = window.UPDATES, T = window.I18N;

  /* ---------- language ---------- */
  function getLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'tr' || q === 'en') { try { localStorage.setItem('mgs-lang', q); } catch (e) {} return q; }
    try { var s = localStorage.getItem('mgs-lang'); if (s === 'tr' || s === 'en') return s; } catch (e) {}
    return 'tr'; // Turkish is the default
  }
  var lang = getLang();
  function t(k) { return (T[lang] && T[lang][k]) || T.tr[k] || k; }
  function L(o) { return o == null ? '' : (typeof o === 'string' ? o : (o[lang] || o.tr || '')); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function applyStatic() {
    document.documentElement.lang = lang;
    $all('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $all('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $all('[data-lang-only]').forEach(function (el) { el.hidden = el.getAttribute('data-lang-only') !== lang; });
    var tt = document.body.getAttribute('data-title-' + lang); if (tt) document.title = tt;
  }
  function setLang(l) {
    lang = l; try { localStorage.setItem('mgs-lang', l); } catch (e) {}
    renderAll();
  }

  /* every unpublished game shows the same "Coming soon" badge; the detailed stage is in the game's facts */
  function statusBadge(st) { return st === 'live' ? '<span class="badge badge-live">' + esc(t('status.live')) + '</span>' : '<span class="badge">' + esc(t('card.soon').toUpperCase()) + '</span>'; }
  function gameById(id) { for (var i = 0; i < G.length; i++) if (G[i].id === id) return G[i]; return null; }
  function bugLink(g) { return S.bugForm + (g ? '?usp=pp_url&' + S.bugGameEntry + '=' + encodeURIComponent(g.formName) : ''); }
  function betaLink(g) { return S.betaForm + (g ? '?usp=pp_url&' + S.betaGameEntry + '=' + encodeURIComponent(g.formName) : ''); }
  function ext(url) { return /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ''; }

  /* ---------- header / footer ---------- */
  function renderHeader() {
    var h = $('#site-header'); if (!h) return;
    var page = document.body.getAttribute('data-page') || '';
    function nav(href, key, id) { return '<a href="' + href + '"' + (page === id ? ' aria-current="page"' : '') + '>' + esc(t(key)) + '</a>'; }
    h.innerHTML =
      '<a class="skip" href="#main">' + esc(t('skip')) + '</a>' +
      '<div class="bar wrap">' +
        '<a class="brand" href="index.html" aria-label="METINS GAME STUDIO"><img src="logo-192.png" width="48" height="48" alt=""><span>METINS<b>GAME STUDIO</b></span></a>' +
        '<nav id="main-nav" class="nav">' +
          nav('index.html', 'nav.home', 'home') + nav('index.html#oyunlar', 'nav.ourGames', 'games') + nav('index.html#hakkimizda', 'nav.about', 'about') +
          nav('destek.html', 'nav.support', 'support') +
          '<button class="lang-btn" type="button" aria-label="' + esc(t('lang.label')) + '" title="' + esc(t('lang.label')) + '">' + esc(t('lang.switchShort')) + '</button>' +
        '</nav>' +
        '<div class="head-cta"><a class="btn btn-gold" href="destek.html#iletisim">' + ICONS.mail + '<span>' + esc(t('nav.contact')) + '</span></a>' +
        '<button class="menu-btn" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span><em>' + esc(t('nav.menu')) + '</em></button></div>' +
      '</div>';
    var btn = $('.menu-btn', h), navEl = $('#main-nav', h);
    btn.addEventListener('click', function () { var o = navEl.classList.toggle('open'); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    $('.lang-btn', h).addEventListener('click', function () { setLang(lang === 'tr' ? 'en' : 'tr'); });
    $all('a', navEl).forEach(function (a) { a.addEventListener('click', function () { navEl.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }); });
  }

  var ICONS = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 4.6a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4zm0 8.6a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8zm5.4-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1-5.8 3.1z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.6 1.5V6.7a4.6 4.6 0 0 1-4.6-4.7z"/></svg>',
    pad: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6h10a5 5 0 0 1 4.9 6l-1 5a3 3 0 0 1-5.2 1.4L14 16.5h-4l-1.7 1.9A3 3 0 0 1 3.1 17l-1-5A5 5 0 0 1 7 6zm0 3v2H5v2h2v2h2v-2h2v-2H9V9H7zm9.5 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm-2 2.6a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm4 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z"/></svg>',
    gem: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3h11l4.5 6-10 12L2 9l4.5-6zm1 2L5 8.3h3.3L9.7 5H7.5zm4.5 0-1.4 3.3h2.8L12 5zm2.3 0 1.4 3.3H19L16.5 5h-2.2zM4.6 10.2l5.9 7.1-2.3-7.1H4.6zm5.7 0L12 15.6l1.7-5.4h-3.4zm5.5 0-2.3 7.1 5.9-7.1h-3.6z"/></svg>',
    people: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a3.2 3.2 0 1 1 0 6.4A3.2 3.2 0 0 1 12 4zM5.2 6.2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm13.6 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM12 12c3.3 0 6 1.7 6 4.2V19H6v-2.8C6 13.7 8.7 12 12 12zM1 17.3c0-1.9 1.6-3.3 4-3.6-.6.8-1 1.7-1 2.6V19H1v-1.7zm22 0V19h-3v-2.7c0-1-.4-1.8-1-2.6 2.4.3 4 1.7 4 3.6z"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d7fe" d="M3.6 2.3 13.5 12l-9.9 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z"/><path fill="#ffce00" d="m16.8 8.7-3.3 3.3 3.3 3.3 3.8-2.1c.8-.5.8-1.7 0-2.2l-3.8-2.3z"/><path fill="#ff3a44" d="M16.8 15.3 13.5 12l-9.9 9.7c.4.2.9.2 1.3 0l11.9-6.4z"/><path fill="#00f076" d="M4.9 2.3c-.4-.2-.9-.2-1.3 0L13.5 12l3.3-3.3L4.9 2.3z"/></svg>',
    apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8 2.2-1.3 3.1-2.5c1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 5c.7-.9 1.2-2 1-3.2-1 .1-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.1L4 7.3V17h16V7.3l-8 4.8zM5.4 7l6.6 4 6.6-4H5.4z"/></svg>'
  };
  /** A social account is linked only when its real address is in data.js; otherwise it is shown greyed out without a link. */
  function social(key, label, cls) {
    var url = S[key];
    return url
      ? '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener" aria-label="' + esc(label) + '" title="' + esc(label) + '">' + ICONS[key] + '</a>'
      : '<span class="' + cls + '" title="' + esc(label + ' · ' + t('footer.soon')) + '">' + ICONS[key] + '</span>';
  }
  function renderFooter() {
    var f = $('#site-footer'); if (!f) return;
    f.innerHTML =
      '<div class="wrap foot2">' +
        '<a class="foot-logo" href="index.html" aria-label="METINS GAME STUDIO"><img src="logo-192.png" width="120" height="120" alt="METINS GAME STUDIO logo"></a>' +
        '<ul class="foot-links">' +
          '<li><a href="index.html#oyunlar">' + esc(t('nav.ourGames')) + '</a></li>' +
          '<li><a href="gizlilik.html">' + esc(t('footer.privacy1')) + '</a></li>' +
          '<li><a href="index.html#hakkimizda">' + esc(t('nav.about')) + '</a></li>' +
          '<li><a href="kosullar.html">' + esc(t('footer.terms1')) + '</a></li>' +
          '<li><a href="destek.html">' + esc(t('footer.support')) + '</a></li>' +
          '<li><a href="destek.html#iletisim">' + esc(t('nav.contact')) + '</a></li>' +
        '</ul>' +
        '<div class="foot-sep" aria-hidden="true"></div>' +
        '<div class="foot-right"><div class="rounds">' + social('instagram', 'Instagram', 'ig') + social('youtube', 'YouTube', 'yt') + social('tiktok', 'TikTok', 'tt') + '</div>' +
          '<div class="copy2">© 2026 METINS GAME STUDIO<br><small>' + esc(t('footer.rights')) + '</small></div></div>' +
      '</div>';
  }

  /* ---------- home ---------- */
  /* ---------- home ---------- */
  function playButton(g, cls) {
    return g.playUrl
      ? '<a class="btn btn-gold ' + cls + '" href="' + g.playUrl + '" target="_blank" rel="noopener">Google Play</a>'
      : '<span class="btn btn-disabled ' + cls + '" aria-disabled="true">Google Play · ' + esc(t('card.soon')) + '</span>';
  }
  function store(name, icon, url) {
    return url
      ? '<a class="store" href="' + url + '" target="_blank" rel="noopener">' + ICONS[icon] + name + '</a>'
      : '<span class="store off" aria-label="' + esc(name + ' · ' + t('card.soon')) + '">' + ICONS[icon] + name + '<em>' + esc(t('card.soon').toUpperCase()) + '</em></span>';
  }
  function gameCard(g) {
    var shots = (g.screenshots[lang] || g.screenshots.tr || []).slice(0, 3);
    return '<article class="gcard">' +
      '<a class="gcard-icon" href="' + g.page + '"><img loading="lazy" src="' + g.icon + '" alt="' + esc(L(g.name)) + ' ' + esc(t('card.icon')) + '"></a>' +
      '<h3><a href="' + g.page + '">' + esc(L(g.name)) + '</a></h3>' +
      '<p>' + esc(L(g.tagline)) + '</p>' +
      '<div class="stores">' + store('Google Play', 'play', g.playUrl) + store('App Store', 'apple', g.appStoreUrl) + '</div>' +
      (shots.length
        ? '<div class="shots-mini">' + shots.map(function (x) { return '<img loading="lazy" src="' + x + '" alt="">'; }).join('') + '</div>'
        : '<div class="shots-note">' + esc(t('card.noShots')) + '</div>') +
      '<a class="more" href="' + g.page + '">' + esc(t('card.details')) + ' →</a>' +
    '</article>';
  }
  function renderHome() {
    var grid = $('#games-grid'); if (grid) grid.innerHTML = G.map(gameCard).join('');
    var dev = $('#dev-list');
    if (dev) dev.innerHTML = G.filter(function (g) { return g.status !== 'live'; }).map(function (g) {
      return '<a class="dev-item reveal" href="' + g.page + '"><img loading="lazy" src="' + g.icon + '" width="64" height="64" alt=""><div><h3>' + esc(L(g.name)) + '</h3>' + statusBadge(g.status) +
        '<p>' + esc(L(g.progress)) + '</p></div></a>';
    }).join('');
    var up = $('#updates-list');
    if (up) up.innerHTML = U.map(function (u) {
      var g = u.game ? gameById(u.game) : null;
      var d = new Date(u.date + 'T12:00:00');
      return '<article class="update reveal"><time datetime="' + u.date + '">' + d.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + '</time>' +
        '<h3>' + esc(L(u.title)) + '</h3><p>' + esc(L(u.text)) + '</p>' + (g ? '<a href="' + g.page + '">' + esc(L(g.name)) + ' →</a>' : '') + '</article>';
    }).join('');
    $all('[data-count="games"]').forEach(function (el) { el.textContent = G.length; });
    $all('[data-href="beta"]').forEach(function (a) { a.href = 'beta.html'; });
    $all('[data-href="bug"]').forEach(function (a) { a.href = bugLink(null); });
    $all('[data-href="youtube"]').forEach(function (a) { a.href = S.youtube; });
    $all('[data-href="mail"]').forEach(function (a) { a.href = 'mailto:' + S.email; a.textContent = a.textContent || S.email; });
    $all('[data-text="email"]').forEach(function (el) { el.textContent = S.email; });
  }

  /* ---------- game page ---------- */
  function renderGame() {
    var root = $('#game-page'); if (!root) return;
    var g = gameById(root.getAttribute('data-game'));
    if (!g) { root.innerHTML = '<div class="wrap"><p>' + esc(t('game.notFound')) + '</p></div>'; return; }
    document.title = L(g.name) + ' — METINS GAME STUDIO';
    var shots = g.screenshots[lang] || g.screenshots.tr || [];
    var play = playButton(g, '');
    var links = [];
    links.push(g.privacyUrl ? '<li><a href="' + g.privacyUrl + '"' + ext(g.privacyUrl) + '>🔒 ' + esc(t('game.privacy')) + '</a></li>' : '<li class="muted">🔒 ' + esc(t('game.privacySoon')) + '</li>');
    if (g.termsUrl) links.push('<li><a href="' + g.termsUrl + '"' + ext(g.termsUrl) + '>📄 ' + esc(t('game.terms')) + '</a></li>');
    if (g.website) links.push('<li><a href="' + g.website + '" target="_blank" rel="noopener">🌐 ' + esc(t('game.website')) + '</a></li>');
    if (g.supportUrl) links.push('<li><a href="' + g.supportUrl + '" target="_blank" rel="noopener">💬 ' + esc(t('game.support')) + '</a></li>');
    if (g.deleteUrl) links.push('<li><a href="' + g.deleteUrl + '" target="_blank" rel="noopener">🗑️ ' + esc(t('game.delete')) + '</a></li>');
    links.push('<li><a href="' + bugLink(g) + '" target="_blank" rel="noopener">🐞 ' + esc(t('game.bug')) + '</a></li>');

    root.innerHTML =
      '<section class="game-hero" style="--hero:url(\'' + L(g.hero) + '\')"><div class="wrap game-hero-in">' +
        '<a class="back" href="index.html#oyunlar">← ' + esc(t('game.back')) + '</a>' +
        '<div class="game-title"><img class="app-icon big" src="' + g.icon + '" width="112" height="112" alt="">' +
          '<div><h1>' + esc(L(g.name)) + '</h1>' + (g.altName ? '<p class="alt">' + esc(L(g.altName)) + '</p>' : '') + statusBadge(g.status) + '</div></div>' +
        '<p class="lead">' + esc(L(g.tagline)) + '</p>' +
        '<div class="actions">' + play + '<a class="btn btn-ghost" href="' + betaLink(g) + '" target="_blank" rel="noopener">' + esc(t('game.beta')) + '</a><a class="btn btn-ghost" href="' + bugLink(g) + '" target="_blank" rel="noopener">🐞 ' + esc(t('game.bug')) + '</a></div>' +
      '</div></section>' +
      '<section class="wrap section"><div class="cols">' +
        '<div class="reveal"><h2>' + esc(t('game.about')) + '</h2><p class="big-text">' + esc(L(g.description)) + '</p></div>' +
        '<aside class="panel reveal"><h3>' + esc(t('game.info')) + '</h3><dl>' + g.facts.map(function (f) { return '<dt>' + esc(L(f.k)) + '</dt><dd>' + esc(L(f.v)) + '</dd>'; }).join('') + '</dl>' +
          '<h3>' + esc(t('game.links')) + '</h3><ul class="links">' + links.join('') + '</ul></aside>' +
      '</div></section>' +
      '<section class="wrap section"><h2 class="reveal">' + esc(t('game.features')) + '</h2><div class="features">' +
        g.features.map(function (f) { return '<div class="feature reveal"><span class="f-icon" aria-hidden="true">' + f.icon + '</span><h3>' + esc(L(f.title)) + '</h3><p>' + esc(L(f.text)) + '</p></div>'; }).join('') +
      '</div></section>' +
      '<section class="wrap section"><h2 class="reveal">' + esc(t('game.screens')) + '</h2>' +
        (shots.length ? '<div class="shots reveal">' + shots.map(function (s, i) { return '<button class="shot" type="button" data-full="' + s + '"><img loading="lazy" src="' + s + '" alt="' + esc(L(g.name)) + ' ' + (i + 1) + '"></button>'; }).join('') + '</div>' : '') +
        (g.screenshotNote ? '<p class="muted note">' + esc(L(g.screenshotNote)) + '</p>' : '') +
      '</section>' +
      '<section class="wrap section"><div class="cta reveal"><div><h2>' + esc(t('game.betaBox')) + '</h2><p>' + esc(t('game.betaBoxText')) + '</p></div>' +
        '<a class="btn btn-gold" href="' + betaLink(g) + '" target="_blank" rel="noopener">' + esc(t('game.beta')) + '</a></div></section>';

    $all('.shot', root).forEach(function (b) { b.addEventListener('click', function () { openLightbox(b.getAttribute('data-full')); }); });
  }

  function openLightbox(src) {
    var lb = document.createElement('div'); lb.className = 'lightbox';
    lb.innerHTML = '<img src="' + src + '" alt=""><button type="button" aria-label="Close">×</button>';
    function close() { lb.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    lb.addEventListener('click', close); document.addEventListener('keydown', onKey);
    document.body.appendChild(lb);
  }

  /* ---------- legal / support ---------- */
  function renderLegal() {
    var el = $('#privacy-list'); if (!el) return;
    el.innerHTML = G.map(function (g) {
      return '<li class="reveal"><img src="' + g.icon + '" width="44" height="44" alt=""><div><strong>' + esc(L(g.name)) + '</strong>' +
        (g.privacyUrl ? '<a href="' + g.privacyUrl + '"' + ext(g.privacyUrl) + '>' + esc(g.privacyUrl.replace(/^https:\/\//, '')) + '</a>' : '<span class="muted">' + esc(t('legal.notReady')) + '</span>') +
        '</div></li>';
    }).join('');
  }
  function renderSupport() {
    var el = $('#bug-per-game');
    if (el) el.innerHTML = G.map(function (g) { return '<a class="chip" href="' + bugLink(g) + '" target="_blank" rel="noopener"><img src="' + g.icon + '" width="24" height="24" alt="">' + esc(L(g.name)) + '</a>'; }).join('');
    $all('[data-embed]').forEach(function (fr) {
      var src = fr.getAttribute('data-embed') === 'beta' ? S.betaForm : S.bugForm;
      if (fr.getAttribute('src') !== src + '?embedded=true') fr.setAttribute('src', src + '?embedded=true');
    });
    $all('[data-href="beta-form"]').forEach(function (a) { a.href = S.betaForm; });
    $all('[data-href="bug-form"]').forEach(function (a) { a.href = S.bugForm; });
  }

  /* No decorative scroll animations: content is visible immediately. */
  function setupReveal() { $all('.reveal').forEach(function (e) { e.classList.remove('reveal'); }); }

  function renderAll() {
    applyStatic(); renderHeader(); renderFooter(); renderHome(); renderGame(); renderLegal(); renderSupport(); setupReveal();
  }
  document.addEventListener('DOMContentLoaded', renderAll);
})();
