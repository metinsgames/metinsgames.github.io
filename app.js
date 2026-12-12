/* METINS GAMES — ortak site betiği (harici kütüphane yok).
 * Veri: önce data.js (varsayılan), sonra yönetim panelinden yayınlanan güncel veri (Firestore, yalnızca okuma). */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var T = window.I18N;
  var DATA = { site: window.SITE, games: window.GAMES || [], news: window.NEWS || window.UPDATES || [] };
  var FS = 'https://firestore.googleapis.com/v1/projects/' + (window.SITE.firebaseProject || 'metins-admin') + '/databases/(default)/documents/';
  var CACHE_KEY = 'mg-site-v1', CACHE_MS = 5 * 60 * 1000;

  /* ---------- helpers ---------- */
  function getLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'tr' || q === 'en') { try { localStorage.setItem('mgs-lang', q); } catch (e) {} return q; }
    try { var s = localStorage.getItem('mgs-lang'); if (s === 'tr' || s === 'en') return s; } catch (e) {}
    return 'tr';
  }
  var lang = getLang();
  function t(k) { return (T[lang] && T[lang][k]) || T.tr[k] || k; }
  function L(o) { return o == null ? '' : (typeof o === 'string' ? o : (o[lang] || o.tr || '')); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  /** Yalnızca güvenli adresler: https, site içi göreli yol, mailto ve panelden yüklenen görsel (media:ID). */
  function safeUrl(u) {
    if (typeof u !== 'string' || !u) return '';
    u = u.trim();
    if (/^https:\/\//i.test(u) || /^mailto:/i.test(u)) return u;
    if (/^media:[A-Za-z0-9_-]{1,64}$/.test(u)) return u;
    if (/^[a-z0-9][a-z0-9._\/-]*(\?[a-z0-9=&._-]*)?(#[a-z0-9_-]*)?$/i.test(u) && u.indexOf('..') < 0) return u;
    return '';
  }
  function ext(u) { return /^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : ''; }
  function pageOf(g) { return safeUrl(g.page) || ('oyun.html?id=' + encodeURIComponent(g.id)); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function shotsOf(g) { var s = g.screenshots; if (Array.isArray(s)) return s; return s ? arr(s[lang]).length ? s[lang] : arr(s.tr) : []; }

  /* ---------- panelden yüklenen görseller (media:ID) ---------- */
  var mediaMem = {};
  function img(u) {
    u = safeUrl(u);
    if (u.indexOf('media:') !== 0) return u;
    var id = u.slice(6);
    if (mediaMem[id]) return mediaMem[id];
    try { var c = sessionStorage.getItem('mg-media-' + id); if (c) return (mediaMem[id] = c); } catch (e) {}
    return 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
  }
  function resolveMedia(root) {
    $all('[data-media]', root).forEach(function (el) {
      var id = el.getAttribute('data-media');
      if (mediaMem[id]) return apply(el, mediaMem[id]);
      fetch(FS + 'site_media/' + encodeURIComponent(id)).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        var f = d && d.fields, mime = f && f.mime && f.mime.stringValue, b64 = f && f.b64 && f.b64.stringValue;
        if (!b64 || ['image/webp', 'image/jpeg', 'image/png'].indexOf(mime) < 0 || !/^[A-Za-z0-9+\/=]+$/.test(b64)) return;
        var v = 'data:' + mime + ';base64,' + b64;
        mediaMem[id] = v; try { sessionStorage.setItem('mg-media-' + id, v); } catch (e) {}
        $all('[data-media="' + id + '"]').forEach(function (x) { apply(x, v); });
      }).catch(function () {});
    });
    function apply(el, v) { if (el.tagName === 'IMG') el.src = v; else el.style.setProperty(el.getAttribute('data-media-var') || '--art', 'url("' + v + '")'); }
  }
  function imgTag(src, alt, attrs) {
    var u = safeUrl(src); if (!u) return '';
    var m = u.indexOf('media:') === 0 ? ' data-media="' + esc(u.slice(6)) + '"' : '';
    // Büyük tanıtım görsellerinin 960 px sürümü varsa küçük ekranlar onu indirir
    var km = /^assets\/img\/(kv-[a-z-]+|oa-kv)\.webp$/.exec(u);
    var ss = km && !/-960$/.test(km[1]) ? ' srcset="assets/img/' + km[1] + '-960.webp 960w, ' + esc(u) + ' 1672w" sizes="100vw"' : '';
    return '<img src="' + esc(img(u)) + '"' + ss + ' alt="' + esc(alt || '') + '"' + m + (attrs || '') + '>';
  }
  function artStyle(src, v) {
    var u = safeUrl(src); if (!u) return '';
    var m = u.indexOf('media:') === 0 ? ' data-media="' + esc(u.slice(6)) + '" data-media-var="' + (v || '--art') + '"' : '';
    return ' style="' + (v || '--art') + ':url(&quot;' + esc(img(u)) + '&quot;)"' + m;
  }

  /* ---------- güncel veri (panel) ---------- */
  function valid(d) { return d && Array.isArray(d.games) && Array.isArray(d.news) && d.site && typeof d.site === 'object'; }
  function useData(d) {
    var site = {}; var k;
    for (k in window.SITE) site[k] = window.SITE[k];
    for (k in d.site) if (typeof d.site[k] === 'string' || typeof d.site[k] === 'number') site[k] = d.site[k];
    DATA = { site: site, games: d.games.filter(function (g) { return g && g.id && g.published !== false; }), news: d.news.filter(function (n) { return n && n.published !== false; }) };
  }
  function loadRemote() {
    try {
      var c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      if (c && valid(c.d)) { useData(c.d); if (Date.now() - c.t < CACHE_MS) return; }
    } catch (e) {}
    if (!window.fetch) return;
    fetch(FS + 'site/public', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (doc) {
      var s = doc && doc.fields && doc.fields.json && doc.fields.json.stringValue; if (!s) return;
      var d = JSON.parse(s); if (!valid(d)) return;
      var prev = JSON.stringify(DATA.games) + JSON.stringify(DATA.news);
      useData(d);
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {}
      if (JSON.stringify(DATA.games) + JSON.stringify(DATA.news) !== prev) renderAll(true);
    }).catch(function () {});
  }

  function S() { return DATA.site; }
  function G() { return DATA.games.slice().sort(function (a, b) { return (a.order || 99) - (b.order || 99); }); }
  function N() { return DATA.news.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }); }
  function gameById(id) { var g = G(); for (var i = 0; i < g.length; i++) if (g[i].id === id) return g[i]; return null; }
  function bugLink(g) { return S().bugForm + (g ? '?usp=pp_url&' + S().bugGameEntry + '=' + encodeURIComponent(g.formName || L(g.name)) : ''); }
  function betaLink(g) { return S().betaForm + (g ? '?usp=pp_url&' + S().betaGameEntry + '=' + encodeURIComponent(g.formName || L(g.name)) : ''); }
  function fmtDate(d) { var x = new Date(d + 'T12:00:00'); return isNaN(x) ? '' : x.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }

  /* ---------- icons ---------- */
  var IC = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 4.6a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4zm0 8.6a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8zm5.4-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1-5.8 3.1z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.6 1.5V6.7a4.6 4.6 0 0 1-4.6-4.7z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.9 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.1L4 7.3V17h16V7.3l-8 4.8zM5.4 7l6.6 4 6.6-4H5.4z"/></svg>',
    android: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.6 9.5 19.4 6.4a.4.4 0 0 0-.7-.4l-1.8 3.1A11 11 0 0 0 12 8a11 11 0 0 0-4.9 1.1L5.3 6a.4.4 0 0 0-.7.4l1.8 3.1A9.6 9.6 0 0 0 1.5 17h21a9.6 9.6 0 0 0-4.9-7.5zM7 14.3a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm10 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>',
    pc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 4h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-7v2h3v2H7v-2h3v-2H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm1 2v9h16V6H4z"/></svg>',
    ios: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8 2.2-1.3 3.1-2.5c1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 5c.7-.9 1.2-2 1-3.2-1 .1-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/></svg>',
    web: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4zM4.3 14a8.2 8.2 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4H4.3zm.8 2h3a15.7 15.7 0 0 0 1.4 3.6A8 8 0 0 1 5.1 16zm3-8h-3a8 8 0 0 1 4.4-3.6C8.9 5.5 8.4 6.7 8.1 8zM12 20c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h3a8 8 0 0 1-4.4 3.6zm1.7-5.6a16.5 16.5 0 0 0 0-4h3.4a8.2 8.2 0 0 1 0 4h-3.4z"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d7fe" d="M3.6 2.3 13.5 12l-9.9 9.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z"/><path fill="#ffce00" d="m16.8 8.7-3.3 3.3 3.3 3.3 3.8-2.1c.8-.5.8-1.7 0-2.2l-3.8-2.3z"/><path fill="#ff3a44" d="M16.8 15.3 13.5 12l-9.9 9.7c.4.2.9.2 1.3 0l11.9-6.4z"/><path fill="#00f076" d="M4.9 2.3c-.4-.2-.9-.2-1.3 0L13.5 12l3.3-3.3L4.9 2.3z"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 3h2v9.2l3.3-3.3 1.4 1.4L12 16l-5.7-5.7 1.4-1.4 3.3 3.3V3zM4 18h16v2H4z"/></svg>'
  };
  var PLAT = { android: 'Android', pc: 'PC', ios: 'iOS', web: 'Web' };
  function platforms(g) { return '<span class="platforms">' + arr(g.platforms).filter(function (p) { return PLAT[p]; }).map(function (p) { return '<span class="plat">' + IC[p] + PLAT[p] + '</span>'; }).join('') + '</span>'; }
  function badge(st) { st = ['live', 'beta', 'soon', 'dev'].indexOf(st) >= 0 ? st : 'dev'; return '<span class="badge st-' + st + '">' + esc(t('status.' + st)) + '</span>'; }

  /* ---------- language ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    $all('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $all('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $all('[data-lang-only]').forEach(function (el) { el.hidden = el.getAttribute('data-lang-only') !== lang; });
    var tt = document.body.getAttribute('data-title-' + lang); if (tt) document.title = tt;
  }
  function setLang(l) { if (l === lang) return; lang = l; try { localStorage.setItem('mgs-lang', l); } catch (e) {} renderAll(); }

  /* ---------- header / footer ---------- */
  function renderHeader() {
    var h = $('#site-header'); if (!h) return;
    var page = document.body.getAttribute('data-page') || '';
    function nav(href, key, id) { return '<a href="' + href + '"' + (page === id ? ' aria-current="page"' : '') + '>' + esc(t(key)) + '</a>'; }
    h.innerHTML = '<a class="skip" href="#main">' + esc(t('skip')) + '</a>' +
      '<div class="bar wrap">' +
        '<a class="brand" href="index.html" aria-label="METINS GAMES — ' + esc(t('nav.home')) + '"><img src="assets/img/brand-emblem.webp" width="98" height="40" alt=""><span class="brand-name">METINS <b>GAMES</b></span></a>' +
        '<nav id="main-nav" class="nav" aria-label="' + esc(t('nav.menu')) + '">' +
          nav('index.html', 'nav.home', 'home') + nav('oyunlar.html', 'nav.ourGames', 'games') + nav('haberler.html', 'nav.news', 'news') +
          nav('hakkimizda.html', 'nav.about', 'about') + nav('iletisim.html', 'nav.contact', 'contact') +
          '<span class="lang" role="group" aria-label="' + esc(t('lang.label')) + '"><button type="button" data-lang="tr" aria-pressed="' + (lang === 'tr') + '">TR</button><button type="button" data-lang="en" aria-pressed="' + (lang === 'en') + '">EN</button></span>' +
        '</nav>' +
        '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="' + esc(t('nav.menu')) + '"><span></span><span></span><span></span></button>' +
      '</div>';
    var btn = $('.menu-btn', h), navEl = $('#main-nav', h);
    btn.addEventListener('click', function () { var o = navEl.classList.toggle('open'); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); document.body.style.overflow = o ? 'hidden' : ''; });
    $all('[data-lang]', h).forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });
  }
  function onScroll() { var h = $('#site-header'); if (h) h.classList.toggle('scrolled', window.scrollY > 24); }

  function socialLinks(cls) {
    return ['youtube', 'instagram', 'tiktok', 'x'].filter(function (k) { return safeUrl(S()[k]); }).map(function (k) {
      var n = { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', x: 'X' }[k];
      return '<a class="' + (cls || 'social') + '" href="' + esc(safeUrl(S()[k])) + '" target="_blank" rel="noopener" aria-label="' + n + '" title="' + n + '">' + IC[k] + '</a>';
    }).join('');
  }
  function renderFooter() {
    var f = $('#site-footer'); if (!f) return;
    f.innerHTML = '<div class="wrap foot">' +
        '<div><a class="brand" href="index.html"><img src="assets/img/brand-emblem.webp" width="98" height="40" alt=""><span class="brand-name">METINS <b>GAMES</b></span></a>' +
          '<p>' + esc(t('footer.tagline')) + '</p><div class="socials">' + socialLinks() + '</div></div>' +
        '<div><h4>' + esc(t('nav.ourGames')) + '</h4><ul>' + G().map(function (g) { return '<li><a href="' + esc(pageOf(g)) + '">' + esc(L(g.name)) + '</a></li>'; }).join('') + '</ul></div>' +
        '<div><h4>' + esc(t('footer.studio')) + '</h4><ul><li><a href="hakkimizda.html">' + esc(t('nav.about')) + '</a></li><li><a href="haberler.html">' + esc(t('nav.news')) + '</a></li><li><a href="beta.html">' + esc(t('nav.beta')) + '</a></li><li><a href="iletisim.html#is-birligi">' + esc(t('contact.partner.t')) + '</a></li></ul></div>' +
        '<div><h4>' + esc(t('footer.support')) + '</h4><ul><li><a href="destek.html">' + esc(t('nav.support')) + '</a></li><li><a href="iletisim.html">' + esc(t('nav.contact')) + '</a></li><li><a href="gizlilik.html">' + esc(t('footer.privacy1')) + '</a></li><li><a href="kosullar.html">' + esc(t('footer.terms1')) + '</a></li></ul></div>' +
      '</div>' +
      '<div class="wrap foot-bottom"><span>© ' + new Date().getFullYear() + ' METINS GAMES. ' + esc(t('footer.rights')) + '</span><span>' + esc(t('footer.made')) + '</span></div>';
  }

  /* ---------- game card ---------- */
  function gameCard(g) {
    var href = esc(pageOf(g));
    return '<article class="gcard reveal">' +
      '<a class="gcard-media" href="' + href + '" tabindex="-1" aria-hidden="true">' + imgTag(L(g.cover) || L(g.hero), '', ' loading="lazy" width="960" height="540"') + '</a>' +
      '<div class="gcard-body">' +
        '<div class="gcard-meta">' + badge(g.status) + platforms(g) + '</div>' +
        '<div class="gcard-text"><span class="genre">' + esc(L(g.genre)) + '</span><h3><a href="' + href + '">' + esc(L(g.name)) + '</a></h3><p>' + esc(L(g.tagline)) + '</p></div>' +
        '<a class="btn btn-ghost btn-sm" href="' + href + '">' + esc(t('card.details')) + ' →</a>' +
      '</div>' +
    '</article>';
  }
  function newsCard(n) {
    var g = n.game ? gameById(n.game) : null;
    var pic = safeUrl(n.image) || (g ? L(g.cover) : (S().studioArt || ''));
    return '<article class="news-card reveal">' +
      (pic ? '<div class="news-media">' + imgTag(pic, '', ' loading="lazy"') + '</div>' : '') +
      '<div class="news-body"><div class="news-meta"><time datetime="' + esc(n.date) + '">' + esc(fmtDate(n.date)) + '</time>' + (g ? '<span class="genre">' + esc(L(g.name)) + '</span>' : '<span class="genre">METINS GAMES</span>') + '</div>' +
      '<h3>' + esc(L(n.title)) + '</h3><p>' + esc(L(n.text)) + '</p>' +
      (g ? '<a class="link-arrow" href="' + esc(pageOf(g)) + '">' + esc(t('card.details')) + ' <span>→</span></a>' : '') + '</div></article>';
  }

  /* ---------- home: sinematik vitrin (stüdyo + oyunlar) ---------- */
  var timer = null, showcaseState = null;
  function renderHome() {
    var sc = $('#showcase'); if (!sc) return;
    var games = G(), DUR = 7000;
    var items = [{ studio: true, art: S().studioArt, name: 'METINS GAMES', tagline: t('hero.studio.d') }].concat(games.map(function (g) {
      return { g: g, art: L(g.hero) || L(g.cover), name: L(g.name), tagline: L(g.tagline) };
    })).filter(function (x) { return safeUrl(x.art); });
    sc.innerHTML = '<h1 class="sr-only">METINS GAMES — ' + esc(t('hero.studio.d')) + '</h1>' +
      '<div class="slides">' + items.map(function (it, i) {
        return '<div class="slide' + (i === 0 ? ' on' : '') + '" aria-hidden="' + (i !== 0) + '">' + imgTag(it.art, it.name, (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + ' width="1672" height="941"') + '</div>';
      }).join('') + '</div>' +
      '<div class="showcase-info"><div class="wrap"><div class="si-text"></div><div class="si-ui"></div></div></div>' +
      '<div class="showcase-nav"><div class="wrap dots" role="tablist">' + items.map(function (it, i) {
        return '<button class="dot" type="button" role="tab" aria-current="' + (i === 0) + '" style="--dur:' + DUR + 'ms"><i></i>' + esc(it.studio ? 'METINS GAMES' : it.name) + '</button>';
      }).join('') + '</div></div>';

    var slides = $all('.slide', sc), dots = $all('.dot', sc), txt = $('.si-text', sc), ui = $('.si-ui', sc);
    var st = showcaseState = { cur: 0, paused: false };
    function info(it) {
      if (it.studio) {
        txt.innerHTML = '<span class="genre">' + esc(t('hero.studio.k')) + '</span><h2>METINS GAMES</h2><p>' + esc(it.tagline) + '</p>';
        ui.innerHTML = '<a class="btn btn-gold" href="oyunlar.html">' + esc(t('hero2.cta')) + '</a><a class="btn btn-ghost" href="hakkimizda.html">' + esc(t('nav.about')) + '</a>';
        return;
      }
      var g = it.g;
      txt.innerHTML = '<span class="genre">' + esc(L(g.genre)) + '</span><h2>' + esc(L(g.name)) + '</h2><p>' + esc(L(g.tagline)) + '</p>';
      ui.innerHTML = '<div class="si-meta">' + badge(g.status) + platforms(g) + '</div>' +
        '<a class="btn btn-gold" href="' + esc(pageOf(g)) + '">' + esc(t('card.explore')) + '</a>' +
        (g.betaOpen !== false && g.status !== 'live' ? '<a class="btn btn-ghost" href="beta.html">' + esc(t('game.beta')) + '</a>' : '');
    }
    function go(n) {
      st.cur = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('on', i === st.cur); s.setAttribute('aria-hidden', i !== st.cur); });
      dots.forEach(function (d, i) { d.setAttribute('aria-current', i === st.cur); d.classList.toggle('done', i < st.cur); var x = d.querySelector('i'); x.style.animation = 'none'; void x.offsetWidth; x.style.animation = ''; });
      var box = $('.showcase-info', sc); box.classList.remove('in'); void box.offsetWidth; info(items[st.cur]); box.classList.add('in');
      schedule();
    }
    function schedule() { clearTimeout(timer); if (showcaseState === st && !st.paused && slides.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setTimeout(function () { go(st.cur + 1); }, DUR); }
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
    if (!sc._bound) {
      sc._bound = true;
      sc.addEventListener('mouseenter', function () { showcaseState.paused = true; sc.classList.add('paused'); clearTimeout(timer); });
      sc.addEventListener('mouseleave', function () { showcaseState.paused = false; sc.classList.remove('paused'); showcaseState.resume(); });
      var x0 = null;
      sc.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      sc.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) showcaseState.go(showcaseState.cur + (dx < 0 ? 1 : -1)); x0 = null; });
      document.addEventListener('visibilitychange', function () { if (document.hidden) clearTimeout(timer); else showcaseState.resume(); });
    }
    st.go = go; st.resume = function () { go(st.cur); };
    go(0);

    var hg = $('#home-games'); if (hg) hg.innerHTML = games.map(gameCard).join('');
    var hn = $('#home-news'); if (hn) hn.innerHTML = N().slice(0, 3).map(newsCard).join('');
  }

  function renderLists() {
    var gl = $('#games-list'); if (gl) gl.innerHTML = G().map(gameCard).join('') || '<p class="empty">' + esc(t('games.empty')) + '</p>';
    var nl = $('#news-list'); if (nl) nl.innerHTML = N().map(newsCard).join('') || '<p class="empty">' + esc(t('news.empty')) + '</p>';
    $all('[data-social]').forEach(function (el) {
      el.innerHTML = ['youtube', 'instagram', 'tiktok', 'x'].filter(function (k) { return safeUrl(S()[k]); }).map(function (k) {
        var n = { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', x: 'X' }[k];
        var handle = safeUrl(S()[k]).replace(/^https:\/\/(www\.)?[^\/]+\//, '').replace(/\/$/, '');
        return '<a class="social big" href="' + esc(safeUrl(S()[k])) + '" target="_blank" rel="noopener">' + IC[k] + '<span><b>' + n + '</b><small>' + esc(handle) + '</small></span></a>';
      }).join('');
    });
    $all('[data-mail]').forEach(function (a) { a.href = 'mailto:' + S().email + (a.getAttribute('data-mail') ? '?subject=' + encodeURIComponent(t(a.getAttribute('data-mail'))) : ''); });
    $all('[data-text="email"]').forEach(function (el) { el.textContent = S().email; });
    var sg = $('#support-games');
    if (sg) sg.innerHTML = G().map(function (g) {
      var links = [];
      if (safeUrl(g.supportUrl)) links.push('<a href="' + esc(safeUrl(g.supportUrl)) + '" target="_blank" rel="noopener">' + esc(t('game.support')) + '</a>');
      links.push('<a href="' + esc(bugLink(g)) + '" target="_blank" rel="noopener">' + esc(t('game.bug')) + '</a>');
      links.push('<a href="mailto:' + esc(S().email) + '?subject=' + encodeURIComponent(L(g.name) + ' — ' + t('nav.support')) + '">' + esc(t('contact.mail')) + '</a>');
      return '<div class="support-game">' + imgTag(g.icon, '', ' width="48" height="48" loading="lazy"') + '<div><b>' + esc(L(g.name)) + '</b>' + links.join('') + '</div></div>';
    }).join('');
  }

  /* ---------- game page ---------- */
  function ytId(u) { var m = String(u || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/); return m ? m[1] : null; }
  function renderGame() {
    var root = $('#game-page'); if (!root) return;
    var id = root.getAttribute('data-game') || new URLSearchParams(location.search).get('id');
    var g = gameById(id);
    if (!g) { root.innerHTML = '<section class="page-head"><div class="wrap"><h1>' + esc(t('game.notFound')) + '</h1><p><a href="oyunlar.html">' + esc(t('nav.ourGames')) + ' →</a></p></div></section>'; return; }
    document.title = L(g.name) + ' — METINS GAMES';
    var shots = shotsOf(g).filter(safeUrl);
    var play = safeUrl(g.playUrl), pc = safeUrl(g.pcUrl), apk = safeUrl(g.apkUrl), ios = safeUrl(g.appStoreUrl);
    var actions = [];
    actions.push(play ? '<a class="btn btn-dark" href="' + esc(play) + '" target="_blank" rel="noopener">' + IC.play + 'Google Play</a>' : '<span class="btn btn-disabled" aria-disabled="true">' + IC.play + 'Google Play · ' + esc(g.status === 'dev' ? t('status.dev.short') : t('status.soon.short')) + '</span>');
    if (ios) actions.push('<a class="btn btn-dark" href="' + esc(ios) + '" target="_blank" rel="noopener">' + IC.ios + 'App Store</a>');
    if (pc) actions.push('<a class="btn btn-ghost" href="' + esc(pc) + '"' + ext(pc) + '>' + IC.pc + esc(t('game.pc')) + '</a>');
    if (apk) actions.push('<a class="btn btn-ghost" href="' + esc(apk) + '"' + ext(apk) + '>' + IC.download + esc(t('game.apk')) + '</a>');
    if (g.betaOpen !== false && g.status !== 'live') actions.push('<a class="btn btn-gold" href="' + esc(betaLink(g)) + '" target="_blank" rel="noopener">' + esc(t('game.beta')) + '</a>');

    var links = [];
    links.push(safeUrl(g.privacyUrl) ? '<li><a href="' + esc(safeUrl(g.privacyUrl)) + '"' + ext(g.privacyUrl) + '>' + esc(t('game.privacy')) + '</a></li>' : '<li class="off">' + esc(t('game.privacySoon')) + '</li>');
    if (safeUrl(g.termsUrl)) links.push('<li><a href="' + esc(safeUrl(g.termsUrl)) + '"' + ext(g.termsUrl) + '>' + esc(t('game.terms')) + '</a></li>');
    if (safeUrl(g.website)) links.push('<li><a href="' + esc(safeUrl(g.website)) + '" target="_blank" rel="noopener">' + esc(t('game.website')) + '</a></li>');
    if (safeUrl(g.supportUrl)) links.push('<li><a href="' + esc(safeUrl(g.supportUrl)) + '" target="_blank" rel="noopener">' + esc(t('game.support')) + '</a></li>');
    if (safeUrl(g.deleteUrl)) links.push('<li><a href="' + esc(safeUrl(g.deleteUrl)) + '" target="_blank" rel="noopener">' + esc(t('game.delete')) + '</a></li>');
    links.push('<li><a href="' + esc(bugLink(g)) + '" target="_blank" rel="noopener">' + esc(t('game.bug')) + '</a></li>');

    var facts = arr(g.facts).map(function (f) { return '<dt>' + esc(L(f.k)) + '</dt><dd>' + esc(L(f.v)) + '</dd>'; }).join('');
    if (g.version && !/Sürüm|Version/.test(facts)) facts += '<dt>' + esc(t('game.version')) + '</dt><dd>' + esc(g.version) + '</dd>';
    var yt = ytId(g.trailer);
    var log = arr(g.changelog).slice().sort(function (a, b) { return (a.date || '') < (b.date || '') ? 1 : -1; });
    var portrait = false;
    if (g.shotsLayout) portrait = g.shotsLayout === 'portrait';

    root.innerHTML =
      '<section class="game-hero"><div class="key-art">' + imgTag(L(g.hero) || L(g.cover), L(g.name), ' fetchpriority="high" width="1672" height="941"') +
        (g.artNote ? '<span class="art-note">' + esc(L(g.artNote)) + '</span>' : '') + '</div>' +
        '<div class="game-hero-in">' +
        '<nav class="crumbs" aria-label="breadcrumb"><a href="index.html">' + esc(t('nav.home')) + '</a><span>/</span><a href="oyunlar.html">' + esc(t('nav.ourGames')) + '</a><span>/</span><span>' + esc(L(g.name)) + '</span></nav>' +
        '<div class="game-id">' + (safeUrl(g.icon) ? imgTag(g.icon, '', ' class="app-icon" width="96" height="96"') : '') +
          '<div><span class="genre">' + esc(L(g.genre)) + '</span><h1>' + esc(L(g.name)) + '</h1>' + (g.altName ? '<p class="alt">' + esc(L(g.altName)) + '</p>' : '') + '</div></div>' +
        '<div class="slide-meta">' + badge(g.status) + platforms(g) + '</div>' +
        '<p class="lead">' + esc(L(g.tagline)) + '</p>' +
        '<div class="btn-row">' + actions.join('') + '</div>' +
      '</div></section>' +

      '<section class="wrap section"><div class="game-layout">' +
        '<div>' +
          '<div class="reveal"><span class="eyebrow">' + esc(t('game.about')) + '</span><p class="big-text">' + esc(L(g.description)) + '</p>' +
            (g.progress ? '<p class="muted">' + esc(L(g.progress)) + '</p>' : '') + '</div>' +
          (yt ? '<div class="reveal" style="margin-top:48px"><span class="eyebrow">' + esc(t('game.trailer')) + '</span><div class="trailer"><button type="button" data-yt="' + yt + '" style="--poster:url(&quot;https://i.ytimg.com/vi/' + yt + '/hqdefault.jpg&quot;)" aria-label="' + esc(t('game.trailerPlay')) + '"><span></span></button></div></div>' : '') +
        '</div>' +
        '<aside class="panel reveal"><h3>' + esc(t('game.info')) + '</h3><dl>' + facts + '</dl>' +
          (L(g.requirements) ? '<h3>' + esc(t('game.req')) + '</h3><p class="req">' + esc(L(g.requirements)) + '</p>' : '') +
          '<h3>' + esc(t('game.links')) + '</h3><ul class="links">' + links.join('') + '</ul></aside>' +
      '</div></section>' +

      (arr(g.features).length ? '<section class="wrap section tight"><div class="sec-head reveal"><div><span class="eyebrow">' + esc(t('game.features')) + '</span><h2>' + esc(t('game.featuresTitle')) + '</h2></div></div><div class="features">' +
        arr(g.features).map(function (f) { return '<div class="feature reveal"><span class="f-icon" aria-hidden="true">' + esc(f.icon || '★') + '</span><h3>' + esc(L(f.title)) + '</h3><p>' + esc(L(f.text)) + '</p></div>'; }).join('') + '</div></section>' : '') +

      '<section class="wrap section tight"><div class="sec-head reveal"><div><span class="eyebrow">' + esc(t('game.screens')) + '</span><h2>' + esc(t('game.screensTitle')) + '</h2></div></div>' +
        (shots.length ? '<div class="gallery ' + (portrait ? 'portrait' : 'landscape') + ' reveal">' + shots.map(function (s, i) { return '<button class="shot" type="button" data-i="' + i + '">' + imgTag(s, L(g.name) + ' ' + (i + 1), ' loading="lazy"') + '</button>'; }).join('') + '</div>' : '<p class="empty">' + esc(t('card.noShots')) + '</p>') +
        (g.screenshotNote ? '<p class="note">' + esc(L(g.screenshotNote)) + '</p>' : '') +
      '</section>' +

      (log.length ? '<section class="wrap section tight"><div class="two-col"><div class="reveal"><span class="eyebrow">' + esc(t('game.changelog')) + '</span><h2>' + esc(t('game.changelogTitle')) + '</h2></div><ol class="timeline reveal">' +
        log.map(function (c) { return '<li><b>' + esc(c.version || '') + '</b><time datetime="' + esc(c.date || '') + '">' + esc(fmtDate(c.date)) + '</time><p>' + esc(L(c.text)) + '</p></li>'; }).join('') + '</ol></div></section>' : '') +

      '<section class="wrap section tight"><div class="cta-band reveal"><div><h2>' + esc(g.status === 'live' ? t('game.supportBox') : t('game.betaBox')) + '</h2><p>' + esc(g.status === 'live' ? t('game.supportBoxText') : t('game.betaBoxText')) + '</p></div>' +
        '<div class="btn-row">' + (g.status !== 'live' && g.betaOpen !== false ? '<a class="btn btn-gold" href="' + esc(betaLink(g)) + '" target="_blank" rel="noopener">' + esc(t('game.beta')) + '</a>' : '') +
        '<a class="btn btn-ghost" href="iletisim.html#destek">' + esc(t('nav.support')) + '</a></div></div></section>';

    var all = $all('.shot', root);
    all.forEach(function (b) { b.addEventListener('click', function () { openLightbox(shots, +b.getAttribute('data-i')); }); });
    var tb = $('[data-yt]', root);
    if (tb) tb.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + tb.getAttribute('data-yt') + '?autoplay=1&rel=0';
      f.title = L(g.name) + ' — ' + t('game.trailer'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
      tb.replaceWith(f);
    });
  }

  function openLightbox(list, i) {
    var lb = document.createElement('div'); lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = '<img alt=""><button type="button" class="lb-close" aria-label="' + esc(t('close')) + '">×</button>' +
      (list.length > 1 ? '<button type="button" class="lb-prev" aria-label="‹">‹</button><button type="button" class="lb-next" aria-label="›">›</button>' : '');
    var im = $('img', lb);
    function show(n) { i = (n + list.length) % list.length; var u = safeUrl(list[i]); im.src = img(u); if (u.indexOf('media:') === 0) { im.setAttribute('data-media', u.slice(6)); resolveMedia(lb); } }
    function close() { lb.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); }
    lb.addEventListener('click', function (e) {
      if (e.target.classList.contains('lb-next')) return show(i + 1);
      if (e.target.classList.contains('lb-prev')) return show(i - 1);
      if (e.target !== im) close();
    });
    document.addEventListener('keydown', onKey); document.body.appendChild(lb); show(i); $('.lb-close', lb).focus();
  }

  /* ---------- legacy pages (beta / destek / gizlilik) ---------- */
  function renderLegacy() {
    var dev = $('#dev-list');
    if (dev) dev.innerHTML = G().filter(function (g) { return g.status !== 'live'; }).map(function (g) {
      return '<a class="dev-item" href="' + esc(pageOf(g)) + '">' + imgTag(g.icon, '', ' width="52" height="52" loading="lazy"') + '<div><h3>' + esc(L(g.name)) + '</h3>' + badge(g.status) + '<p>' + esc(L(g.progress)) + '</p></div></a>';
    }).join('');
    var pl = $('#privacy-list');
    if (pl) pl.innerHTML = G().map(function (g) {
      var u = safeUrl(g.privacyUrl);
      return '<li>' + imgTag(g.icon, '', ' width="44" height="44" loading="lazy"') + '<div><strong>' + esc(L(g.name)) + '</strong>' +
        (u ? '<a href="' + esc(u) + '"' + ext(u) + '>' + esc(u.replace(/^https:\/\//, '')) + '</a>' : '<span class="muted">' + esc(t('legal.notReady')) + '</span>') + '</div></li>';
    }).join('');
    var bp = $('#bug-per-game');
    if (bp) bp.innerHTML = G().map(function (g) { return '<a class="chip" href="' + esc(bugLink(g)) + '" target="_blank" rel="noopener">' + imgTag(g.icon, '', ' width="26" height="26"') + esc(L(g.name)) + '</a>'; }).join('');
    $all('[data-embed]').forEach(function (fr) {
      var src = (fr.getAttribute('data-embed') === 'beta' ? S().betaForm : S().bugForm) + '?embedded=true';
      if (fr.getAttribute('src') !== src) fr.setAttribute('src', src);
    });
    $all('[data-href="beta-form"]').forEach(function (a) { a.href = S().betaForm; });
    $all('[data-href="bug-form"]').forEach(function (a) { a.href = S().bugForm; });
    $all('[data-href="mail"]').forEach(function (a) { a.href = 'mailto:' + S().email; });
  }

  /* ---------- reveal + transitions ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .08 }) : null;
  function setupReveal() { $all('.reveal:not(.in)').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); }); }
  function setupTransitions() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
      var href = a.getAttribute('href'); if (!href || href.charAt(0) === '#' || /^(mailto:|https?:)/i.test(href)) return;
      var u = new URL(a.href, location.href); if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash)) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault(); document.body.classList.add('leaving'); setTimeout(function () { location.href = a.href; }, 170);
    });
    window.addEventListener('pageshow', function () { document.body.classList.remove('leaving'); });
  }

  function renderAll(quiet) {
    var y = window.scrollY;
    applyStatic(); renderHeader(); renderFooter(); renderHome(); renderLists(); renderGame(); renderLegacy();
    if (quiet) { $all('.reveal').forEach(function (el) { el.classList.add('in'); }); window.scrollTo(0, y); }
    setupReveal(); resolveMedia(document); onScroll();
  }
  document.addEventListener('DOMContentLoaded', function () {
    loadRemote(); renderAll(); setupTransitions();
    window.addEventListener('scroll', onScroll, { passive: true });
  });
})();
