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

  function statusBadge(st) { return '<span class="badge badge-' + st + '">' + esc(t('status.' + st)) + '</span>'; }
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
        '<a class="brand" href="index.html" aria-label="METINS GAME STUDIO"><img src="logo-64.png" width="40" height="40" alt=""><span>METINS<b>GAME STUDIO</b></span></a>' +
        '<button class="menu-btn" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span><em>' + esc(t('nav.menu')) + '</em></button>' +
        '<nav id="main-nav" class="nav">' +
          nav('index.html', 'nav.home', 'home') + nav('index.html#oyunlar', 'nav.games', 'games') + nav('beta.html', 'nav.beta', 'beta') +
          nav('destek.html', 'nav.support', 'support') + nav('gizlilik.html', 'nav.legal', 'legal') +
          '<button class="lang-btn" type="button" aria-label="' + esc(t('lang.label')) + '" title="' + esc(t('lang.label')) + '">' + esc(t('lang.switchShort')) + '</button>' +
        '</nav>' +
      '</div>';
    var btn = $('.menu-btn', h), navEl = $('#main-nav', h);
    btn.addEventListener('click', function () { var o = navEl.classList.toggle('open'); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    $('.lang-btn', h).addEventListener('click', function () { setLang(lang === 'tr' ? 'en' : 'tr'); });
    $all('a', navEl).forEach(function (a) { a.addEventListener('click', function () { navEl.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }); });
  }

  function renderFooter() {
    var f = $('#site-footer'); if (!f) return;
    var games = G.map(function (g) { return '<li><a href="' + g.page + '">' + esc(L(g.name)) + '</a></li>'; }).join('');
    f.innerHTML =
      '<div class="wrap foot">' +
        '<div><a class="brand" href="index.html"><img src="logo-64.png" width="40" height="40" alt=""><span>METINS<b>GAME STUDIO</b></span></a><p>' + esc(t('footer.tagline')) + '</p></div>' +
        '<div><h4>' + esc(t('footer.games')) + '</h4><ul>' + games + '</ul></div>' +
        '<div><h4>' + esc(t('footer.studio')) + '</h4><ul><li><a href="beta.html">' + esc(t('nav.beta')) + '</a></li><li><a href="destek.html">' + esc(t('nav.support')) + '</a></li><li><a href="' + S.youtube + '" target="_blank" rel="noopener">' + esc(t('footer.youtube')) + '</a></li><li><a href="mailto:' + S.email + '">' + esc(S.email) + '</a></li></ul></div>' +
        '<div><h4>' + esc(t('footer.legal')) + '</h4><ul><li><a href="gizlilik.html">' + esc(t('footer.privacy')) + '</a></li><li><a href="kosullar.html">' + esc(t('footer.terms')) + '</a></li></ul></div>' +
      '</div>' +
      '<div class="wrap copy">© ' + new Date().getFullYear() + ' METINS GAME STUDIO · ' + esc(t('footer.rights')) + '</div>';
  }

  /* ---------- home ---------- */
  function gameCard(g) {
    return '<article class="card reveal">' +
      '<a class="card-img" href="' + g.page + '"><img loading="lazy" src="' + L(g.card) + '" alt="' + esc(L(g.name)) + '"></a>' +
      '<div class="card-body">' +
        '<div class="card-head"><img class="app-icon" loading="lazy" src="' + g.icon + '" width="56" height="56" alt=""><div><h3>' + esc(L(g.name)) + '</h3><p class="muted">' + esc(L(g.genre)) + '</p></div></div>' +
        statusBadge(g.status) +
        '<p>' + esc(L(g.tagline)) + '</p>' +
        '<a class="btn btn-ghost" href="' + g.page + '">' + esc(t('games.more')) + ' →</a>' +
      '</div></article>';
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
    var play = g.playUrl
      ? '<a class="btn btn-gold" href="' + g.playUrl + '" target="_blank" rel="noopener">▶ ' + esc(t('game.play')) + '</a>'
      : '<span class="btn btn-disabled" aria-disabled="true">▶ ' + esc(t('game.playSoon')) + '</span>';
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

  /* ---------- animations ---------- */
  var io = null;
  function setupReveal() {
    var els = $all('.reveal:not(.in)');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) io = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  function renderAll() {
    applyStatic(); renderHeader(); renderFooter(); renderHome(); renderGame(); renderLegal(); renderSupport(); setupReveal();
  }
  window.addEventListener('scroll', function () { document.body.classList.toggle('scrolled', window.scrollY > 10); }, { passive: true });
  document.addEventListener('DOMContentLoaded', renderAll);
})();
