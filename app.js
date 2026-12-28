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

  /* ---------- güncel veri (panel) ---------- */
  function valid(d) { return d && Array.isArray(d.games) && Array.isArray(d.news) && d.site && typeof d.site === 'object'; }
  function useData(d) {
    var site = {}; var k;
    for (k in window.SITE) site[k] = window.SITE[k];
    for (k in d.site) if (typeof d.site[k] === 'string' || typeof d.site[k] === 'number') site[k] = d.site[k];
    /* data.js'te 'siteden' işaretli oyun panel verisinde henüz yoksa yine görünür; panele eklenince panelinki geçerlidir */
    var ek = (window.GAMES || []).filter(function (g) { return g.siteden && !d.games.some(function (x) { return x && x.id === g.id; }); });
    DATA = { site: site, games: d.games.concat(ek).filter(function (g) { return g && g.id && g.published !== false; }), news: d.news.filter(function (n) { return n && n.published !== false; }) };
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
  function sade(g) { // Berber Patronu sayfasında sürüm ve güncelleme yazısı olmaz
    if (g.id !== 'barber-boss') return g;
    var o = {}; for (var k in g) o[k] = g[k];
    if (/0\.4/.test(JSON.stringify(g.progress || ''))) o.progress = { tr: "Google Play ve App Store'da yayında.", en: 'Out now on Google Play and the App Store.' };
    o.facts = arr(g.facts).filter(function (f) { return !f.k || f.k.en !== 'Version'; }); o.version = ''; o.changelog = []; return o;
  }
  function G() { return DATA.games.map(sade).sort(function (a, b) { return (a.order || 99) - (b.order || 99); }); }
  var ESKI_HABER = ['n-bb03', 'n1', 'n3']; // eski sürüm haberleri sitede gösterilmez
  function N() { return DATA.news.filter(function (n) { return ESKI_HABER.indexOf(n.id) < 0; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }); }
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

  /* ---------- 3D dünyalar ---------- */
  /* krom: telefonun ekran köşeleri (sol üst, sağ üst, sağ alt, sol alt; yüzde), her dönme karesi için. Bu oyunlarda görselin ekranı deliktir, altında oynanış videosu döner:
     assets/3d/<id>.mp4, <id>-ekran.webp, delikli görsel <id>-d-800/1600.webp, metal zemin <id>-zemin.webp. */
  /* Her oyunun kendi rengi ve 3D dünyası. Görseller: assets/3d/<id>-800.webp, -1600.webp; dönme kareleri assets/3d/<id>/00.avif… */
  var WORLDS = {
    'barber-boss': { field: '#ffc93c', krom: [[43.4,11.5,77.5,18.4,70,86.4,34.9,81.4],[43.4,11.5,77.2,18.4,69.9,86.3,35,81.5],[43.4,11.5,76.9,18.5,69.8,86.3,35.2,81.5],[43.4,11.4,76.6,18.5,69.8,86.2,35.4,81.6],[43.4,11.4,76.3,18.6,69.7,86.2,35.6,81.6],[43.4,11.4,76,18.6,69.6,86.1,35.8,81.7],[43.5,11.4,75.7,18.7,69.5,86.1,36,81.7],[43.5,11.3,75.4,18.7,69.3,86,36.2,81.8],[43.5,11.3,75.1,18.8,69.2,86,36.5,81.8],[43.6,11.3,74.7,18.8,69.1,85.9,36.7,81.9],[43.6,11.3,74.4,18.8,69,85.9,36.9,81.9],[43.7,11.2,74,18.9,68.8,85.8,37.2,82],[43.7,11.2,73.7,18.9,68.7,85.8,37.5,82],[43.8,11.2,73.3,19,68.5,85.7,37.7,82.1],[43.8,11.2,72.9,19,68.4,85.7,38,82.2],[43.9,11.1,72.6,19,68.2,85.6,38.3,82.2],[44,11.1,72.2,19.1,68,85.6,38.5,82.3],[44,11.1,71.8,19.1,67.9,85.5,38.9,82.3],[44.1,11.1,71.4,19.1,67.7,85.5,39.1,82.3],[44.2,11.1,71,19.2,67.5,85.4,39.5,82.4],[44.3,11,70.6,19.2,67.3,85.4,39.8,82.4],[44.4,11,70.2,19.3,67.1,85.3,40.1,82.5],[44.5,11,69.8,19.3,66.9,85.3,40.4,82.5],[44.5,10.9,69.3,19.3,66.7,85.2,40.8,82.6],[44.6,10.9,68.9,19.4,66.5,85.2,41.1,82.6],[44.8,10.9,68.5,19.4,66.3,85.1,41.5,82.7],[44.9,10.9,68,19.4,66.1,85.1,41.8,82.7]] },
    'findik-zamani': { field: '#8ed3f0', yatay: true, krom: [[26.7,21,90.2,12.5,95.4,50.4,31,58.6],[26.6,21,89.9,12.6,95.2,50.3,30.9,58.6],[26.4,21,89.6,12.7,95,50.3,30.9,58.7],[26.3,20.9,89.3,12.8,94.7,50.3,30.9,58.7],[26.2,20.9,89,12.8,94.4,50.3,30.9,58.7],[26.1,20.8,88.7,12.9,94.2,50.3,30.8,58.8],[26.1,20.8,88.4,13,93.9,50.2,30.8,58.8],[26,20.8,88.1,13.1,93.6,50.2,30.8,58.8],[25.9,20.7,87.8,13.1,93.3,50.2,30.9,58.8],[25.9,20.7,87.4,13.2,93,50.2,30.9,58.9],[25.8,20.6,87,13.3,92.6,50.2,30.9,58.9],[25.8,20.6,86.7,13.3,92.3,50.1,30.9,58.9],[25.8,20.5,86.3,13.4,92,50.1,31,58.9],[25.7,20.5,86,13.5,91.6,50.1,31,59],[25.7,20.4,85.6,13.6,91.2,50.1,31.1,59],[25.7,20.4,85.2,13.6,90.9,50.1,31.1,59],[25.7,20.4,84.8,13.7,90.5,50.1,31.2,59],[25.7,20.3,84.4,13.8,90.1,50,31.3,59],[25.7,20.3,84,13.8,89.7,50,31.4,59.1],[25.8,20.2,83.6,13.9,89.3,50,31.4,59.1],[25.8,20.2,83.1,13.9,88.9,50,31.5,59.1],[25.9,20.1,82.7,14,88.5,50,31.6,59.1],[25.9,20.1,82.3,14.1,88,50,31.8,59.2],[26,20,81.8,14.1,87.6,49.9,31.9,59.2],[26,20,81.4,14.2,87.1,49.9,32,59.2],[26.1,19.9,80.9,14.3,86.7,49.9,32.1,59.3],[26.2,19.9,80.5,14.3,86.2,49.9,32.3,59.3]] },
    'metins-football': { field: '#5b2fc9', dark: true, yatay: true, krom: [[26.7,21,90.2,12.5,95.4,50.4,31,58.6],[26.6,21,89.9,12.6,95.2,50.3,30.9,58.6],[26.4,21,89.6,12.7,95,50.3,30.9,58.7],[26.3,20.9,89.3,12.8,94.7,50.3,30.9,58.7],[26.2,20.9,89,12.8,94.4,50.3,30.9,58.7],[26.1,20.8,88.7,12.9,94.2,50.3,30.8,58.8],[26.1,20.8,88.4,13,93.9,50.2,30.8,58.8],[26,20.8,88.1,13.1,93.6,50.2,30.8,58.8],[25.9,20.7,87.8,13.1,93.3,50.2,30.9,58.8],[25.9,20.7,87.4,13.2,93,50.2,30.9,58.9],[25.8,20.6,87,13.3,92.6,50.2,30.9,58.9],[25.8,20.6,86.7,13.3,92.3,50.1,30.9,58.9],[25.8,20.5,86.3,13.4,92,50.1,31,58.9],[25.7,20.5,86,13.5,91.6,50.1,31,59],[25.7,20.4,85.6,13.6,91.2,50.1,31.1,59],[25.7,20.4,85.2,13.6,90.9,50.1,31.1,59],[25.7,20.4,84.8,13.7,90.5,50.1,31.2,59],[25.7,20.3,84.4,13.8,90.1,50,31.3,59],[25.7,20.3,84,13.8,89.7,50,31.4,59.1],[25.8,20.2,83.6,13.9,89.3,50,31.4,59.1],[25.8,20.2,83.1,13.9,88.9,50,31.5,59.1],[25.9,20.1,82.7,14,88.5,50,31.6,59.1],[25.9,20.1,82.3,14.1,88,50,31.8,59.2],[26,20,81.8,14.1,87.6,49.9,31.9,59.2],[26,20,81.4,14.2,87.1,49.9,32,59.2],[26.1,19.9,80.9,14.3,86.7,49.9,32.1,59.3],[26.2,19.9,80.5,14.3,86.2,49.9,32.3,59.3]] },
    'angry-coach': { field: '#ff7a59', yatay: true, perde: true, krom: [[26.7,21,90.2,12.5,95.4,50.4,31,58.6],[26.6,21,89.9,12.6,95.2,50.3,30.9,58.6],[26.4,21,89.6,12.7,95,50.3,30.9,58.7],[26.3,20.9,89.3,12.8,94.7,50.3,30.9,58.7],[26.2,20.9,89,12.8,94.4,50.3,30.9,58.7],[26.1,20.8,88.7,12.9,94.2,50.3,30.8,58.8],[26.1,20.8,88.4,13,93.9,50.2,30.8,58.8],[26,20.8,88.1,13.1,93.6,50.2,30.8,58.8],[25.9,20.7,87.8,13.1,93.3,50.2,30.9,58.8],[25.9,20.7,87.4,13.2,93,50.2,30.9,58.9],[25.8,20.6,87,13.3,92.6,50.2,30.9,58.9],[25.8,20.6,86.7,13.3,92.3,50.1,30.9,58.9],[25.8,20.5,86.3,13.4,92,50.1,31,58.9],[25.7,20.5,86,13.5,91.6,50.1,31,59],[25.7,20.4,85.6,13.6,91.2,50.1,31.1,59],[25.7,20.4,85.2,13.6,90.9,50.1,31.1,59],[25.7,20.4,84.8,13.7,90.5,50.1,31.2,59],[25.7,20.3,84.4,13.8,90.1,50,31.3,59],[25.7,20.3,84,13.8,89.7,50,31.4,59.1],[25.8,20.2,83.6,13.9,89.3,50,31.4,59.1],[25.8,20.2,83.1,13.9,88.9,50,31.5,59.1],[25.9,20.1,82.7,14,88.5,50,31.6,59.1],[25.9,20.1,82.3,14.1,88,50,31.8,59.2],[26,20,81.8,14.1,87.6,49.9,31.9,59.2],[26,20,81.4,14.2,87.1,49.9,32,59.2],[26.1,19.9,80.9,14.3,86.7,49.9,32.1,59.3],[26.2,19.9,80.5,14.3,86.2,49.9,32.3,59.3]] },
    'oyna-arkadas': { field: '#ffa9d0', perde: true, krom: [[41.4,15.8,75,21.2,67.8,85.9,33.5,81.2],[41.3,15.8,74.7,21.2,67.7,85.9,33.6,81.3],[41.2,15.7,74.4,21.2,67.6,85.8,33.6,81.3],[41.1,15.7,74.1,21.3,67.5,85.8,33.6,81.4],[41,15.7,73.8,21.3,67.3,85.7,33.7,81.4],[40.9,15.7,73.5,21.4,67.2,85.7,33.8,81.5],[40.8,15.6,73.2,21.4,67,85.6,33.8,81.5],[40.8,15.6,72.9,21.4,66.9,85.6,33.9,81.6],[40.7,15.6,72.5,21.4,66.8,85.5,34,81.7],[40.6,15.6,72.2,21.5,66.6,85.5,34.1,81.7],[40.6,15.5,71.9,21.5,66.4,85.5,34.2,81.8],[40.5,15.5,71.5,21.6,66.3,85.4,34.3,81.8],[40.5,15.5,71.2,21.6,66.1,85.4,34.4,81.9],[40.5,15.4,70.8,21.6,65.9,85.3,34.5,82],[40.4,15.4,70.5,21.6,65.7,85.3,34.7,82],[40.4,15.4,70.1,21.7,65.5,85.2,34.8,82.1],[40.4,15.4,69.7,21.7,65.4,85.2,35,82.1],[40.3,15.3,69.4,21.7,65.2,85.2,35.1,82.2],[40.3,15.3,69,21.8,65,85.1,35.3,82.2],[40.3,15.3,68.6,21.8,64.8,85.1,35.5,82.3],[40.3,15.3,68.2,21.8,64.6,85,35.6,82.4],[40.3,15.2,67.8,21.9,64.3,85,35.8,82.4],[40.3,15.2,67.4,21.9,64.1,85,36,82.5],[40.3,15.2,67,21.9,63.9,84.9,36.2,82.5],[40.4,15.1,66.6,21.9,63.7,84.9,36.5,82.6],[40.4,15.1,66.2,21.9,63.5,84.8,36.7,82.6],[40.4,15.1,65.8,22,63.2,84.8,36.9,82.7]] }
  };
  var FRAMES = 27, SWING = 26; /* kare sayısı ve iki yana dönüş açısı */
  function worldOf(g) { return g && Object.prototype.hasOwnProperty.call(WORLDS, g.id) ? WORLDS[g.id] : null; }
  function fieldAttr(g, cls) { var w = worldOf(g) || (/^#[0-9a-f]{6}$/i.test(g && g.field || '') ? { field: g.field } : { field: '#2b1963', dark: true }); return ' class="' + cls + ' field' + (w.dark ? ' field-dark' : '') + (w.krom ? ' krom' : '') + (w.perde ? ' krom-perde' : '') + '" style="--field:' + w.field + (w.krom ? ';--zemin:url(assets/3d/' + g.id + '-zemin.webp);--zemin-s:url(assets/3d/' + g.id + '-zemin-s.webp)' : '') + '"'; }
  function worldImg(g, sizes, big, wait) {
    var f = 'assets/3d/' + g.id + (big && worldOf(g).krom ? '-d-' : '-');
    var html = '<img src="' + f + '800.webp" srcset="' + f + '800.webp 800w, ' + f + '1600.webp 1600w" sizes="' + sizes + '" width="1600" height="1504" alt="' + (big ? esc(L(g.name) + ' — ' + t('world.alt')) : '') + '"' + (big ? ' fetchpriority="high"' : ' loading="lazy"') + ' draggable="false">';
    return wait ? html.replace(' src=', ' data-src=').replace(' srcset=', ' data-srcset=').replace(' fetchpriority="high"', '') : html;
  }
  function heroArt(g, wait) {
    if (!worldOf(g)) return '<div class="key-art">' + imgTag(L(g.hero) || L(g.cover), L(g.name), (wait ? ' loading="lazy"' : ' fetchpriority="high"') + ' width="1672" height="941"') + '</div>';
    return '<div class="world" data-world="' + esc(g.id) + '"' + (wait ? ' data-wait' : '') + '>' +
      (worldOf(g).krom ? '<div class="ekran' + (worldOf(g).yatay ? ' yatay' : '') + '"><video muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" ' + (wait ? 'data-poster' : 'poster') + '="assets/3d/' + g.id + '-ekran.webp" data-src="assets/3d/' + g.id + '.mp4"></video></div>' : '') +
      worldImg(g, '(max-width: 860px) 110vw, 62vw', true, wait) +
      '<span class="world-hint"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M3 12c0-2.8 4-5 9-5s9 2.2 9 5-4 5-9 5M12 17l3-3M12 17l3 3"/></svg>' + esc(t('world.hint')) + '</span></div>';
  }
  /** Telefonun ekranı: videoyu görseldeki ekranın dört köşesine oturtur (matrix3d) ve yalnızca görünürken oynatır. */
  function setupEkran(el) {
    var box = $('.ekran', el), v = box && $('video', box); if (!v || el._e) return;
    var q = WORLDS[el.getAttribute('data-world')].krom, wide = box.classList.contains('yatay'), at = (FRAMES - 1) / 2, seen = false, c = navigator.connection || {};
    var calm = c.saveData || matchMedia('(prefers-reduced-motion: reduce)').matches;
    function fit(i) {
      if (i != null) at = i;
      var W = el.clientWidth / 100, H = el.clientHeight / 100, p = q[at].map(function (n, k) { return n * (k % 2 ? H : W); }); if (!W) return;
      var x0 = p[0], y0 = p[1], x1 = p[2], y1 = p[3], x2 = p[4], y2 = p[5], x3 = p[6], y3 = p[7];
      var ax = x1 - x2, ay = y1 - y2, bx = x3 - x2, by = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3, d = ax * by - bx * ay, g = (sx * by - bx * sy) / d, h = (ax * sy - sx * ay) / d, w = wide ? 960 : 540, z = wide ? 540 : 960;
      box.style.transform = 'matrix3d(' + [(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + h * x3) / z, (y3 - y0 + h * y3) / z, 0, h / z, 0, 0, 1, 0, x0, y0, 0, 1].map(function (n) { return n.toFixed(8); }).join(',') + ')';
    }
    function play() {
      var s = el.closest('.slide'), on = seen && !calm && !document.hidden && (!s || s.classList.contains('on'));
      if (!on) return v.pause();
      if (v.hasAttribute('data-src')) { v.src = v.getAttribute('data-src'); v.removeAttribute('data-src'); }
      v.muted = true; var r = v.play(); if (r && r.catch) r.catch(function () {});
    }
    el._e = { fit: fit, play: play }; fit();
    if (window.ResizeObserver) new ResizeObserver(function () { fit(); }).observe(el); else window.addEventListener('resize', function () { fit(); });
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { seen = en[en.length - 1].isIntersecting; play(); }, { threshold: .15 }).observe(el); else { seen = true; play(); }
    document.addEventListener('visibilitychange', play);
  }
  /** Sürükleyince dünyayı döndürür. Kareler sayfa açıldıktan sonra iner; veri tasarrufu veya az hareket isteyenlerde sabit görsel kalır. */
  function setupWorld(el) {
    var id = el.getAttribute('data-world'), c = navigator.connection || {};
    if (el._w || c.saveData || /(^|-)2g$/.test(c.effectiveType || '') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el._w = true;
    var mid = (FRAMES - 1) / 2, imgs = [], cv = document.createElement('canvas'), cx = cv.getContext('2d'), cur = mid, goal = mid, raf = 0, drag = null, last = -1;
    var dir = 'assets/3d/' + id + '/' + (innerWidth < 860 ? 's' : 'l') + '/';
    function load(i) { return new Promise(function (ok, no) { var im = new Image(); im.onload = function () { imgs[i] = im; ok(); }; im.onerror = no; im.src = dir + (i < 10 ? '0' : '') + i + '.avif'; }); }
    function draw() {
      var i = Math.max(0, Math.min(FRAMES - 1, Math.round(cur)));
      if (i !== last && imgs[i]) { cx.clearRect(0, 0, cv.width, cv.height); cx.drawImage(imgs[i], 0, 0, cv.width, cv.height); last = i; if (el._e) el._e.fit(i); }
    }
    function tick() {
      cur += (goal - cur) * (drag ? .35 : .1); draw();
      var rest = !drag && goal === mid && Math.abs(cur - mid) < .3;
      el.classList.toggle('spinning', !rest);
      raf = Math.abs(goal - cur) > .02 && !rest ? requestAnimationFrame(tick) : 0;
      if (rest) { cur = mid; if (el._e) el._e.fit(mid); last = -1; }
    }
    function to(f) { goal = Math.max(0, Math.min(FRAMES - 1, f)); if (!raf) raf = requestAnimationFrame(tick); }
    function start() {
      cv.width = imgs[mid].naturalWidth; cv.height = imgs[mid].naturalHeight; cv.setAttribute('aria-hidden', 'true'); el.appendChild(cv); draw(); el.classList.add('ready');
      el.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, f: cur }; el.classList.add('touched'); try { el.setPointerCapture(e.pointerId); } catch (x) {} });
      el.addEventListener('pointermove', function (e) { if (drag) to(drag.f + (e.clientX - drag.x) / el.clientWidth * FRAMES * 1.3); });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { el.addEventListener(n, function () { if (drag) { drag = null; to(goal); } }); });
      /* Bir kez hafifçe salınır; dönebildiği anlaşılır */
      var seq = [mid - 5, mid + 5, mid];
      (function step() { if (drag || el.classList.contains('touched') || !seq.length) return; to(seq.shift()); setTimeout(step, 620); })();
    }
    function go() {
      load(mid).then(function () { var all = []; for (var i = 0; i < FRAMES; i++) if (i !== mid) all.push(load(i)); return Promise.all(all); }).then(function () { if (document.contains(el)) start(); }).catch(function () {});
    }
    var idle = window.requestIdleCallback || function (f) { setTimeout(f, 400); };
    if (document.readyState === 'complete') idle(go); else window.addEventListener('load', function () { idle(go); });
  }

  /* ---------- mağaza düğmeleri ---------- */
  function isApple() { return /iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1); }
  function stores(g) {
    var play = safeUrl(g.playUrl), ios = safeUrl(g.appStoreUrl), b = [];
    b.push(play ? '<a class="btn btn-dark store" href="' + esc(play) + '" target="_blank" rel="noopener">' + IC.play + 'Google Play</a>' : '<span class="btn btn-disabled" aria-disabled="true">' + IC.play + 'Google Play · ' + esc(g.status === 'dev' ? t('status.dev.short') : t('status.soon.short')) + '</span>');
    if (ios) b.push('<a class="btn btn-dark store" href="' + esc(ios) + '" target="_blank" rel="noopener">' + IC.ios + 'App Store</a>');
    if (isApple()) b.reverse();
    return b;
  }
  function meta(g) { return '<div class="meta">' + badge(g.status) + platforms(g) + '</div>'; }

  /* ---------- game card ---------- */
  function gameCard(g) {
    var href = esc(pageOf(g));
    return '<article' + fieldAttr(g, 'gcard') + '>' +
      '<div class="gcard-body"><h3><a href="' + href + '">' + esc(L(g.name)) + '</a></h3><p>' + esc(L(g.tagline)) + '</p>' + meta(g) + '</div>' +
      (worldOf(g) ? '<div class="world">' + worldImg(g, '(max-width: 640px) 88vw, 600px') + '</div>' : '<div class="key-art">' + imgTag(L(g.cover) || L(g.hero), '', ' loading="lazy" width="960" height="540"') + '</div>') +
    '</article>';
  }
  function newsCard(n) {
    var g = n.game ? gameById(n.game) : null, own = safeUrl(n.image);
    var pic = worldOf(g) ? '<div' + fieldAttr(g, 'news-media') + '><div class="world">' + worldImg(g, '172px') + '</div></div>'
      : '<div class="news-media field field-dark">' + imgTag(own || (g ? L(g.cover) : 'assets/img/brand-logo-960.webp'), '', ' loading="lazy"') + '</div>';
    return '<article class="news-card">' + pic +
      '<div class="news-body"><div class="news-meta"><time datetime="' + esc(n.date) + '">' + esc(fmtDate(n.date)) + '</time>' + (g ? '<a class="genre" href="' + esc(pageOf(g)) + '">' + esc(L(g.name)) + '</a>' : '') + '</div>' +
      '<h3>' + esc(L(n.title)) + '</h3><p>' + esc(L(n.text)) + '</p></div></article>';
  }

  /* ---------- home: yayındaki oyun + diğer dünyalar ---------- */
  function heroFacts(g) {
    return arr(g.facts).filter(function (f) { return /^(Fiyat|Dil)$/.test(f && f.k && f.k.tr || ''); }).map(function (f) { return esc(L(f.v)); }).join(' · ');
  }
  function slideHtml(g, first) {
    var facts = heroFacts(g), live = g.status === 'live';
    return '<div' + fieldAttr(g, 'slide hero' + (first ? ' on' : '')) + (first ? '' : ' inert') + ' data-slide="' + esc(g.id) + '" role="group" aria-roledescription="slide" aria-label="' + esc(L(g.name)) + '"><div class="wrap hero-in"><div class="hero-text">' +
        '<div class="hero-id">' + (safeUrl(g.icon) ? imgTag(g.icon, '', ' class="app-icon" width="68" height="68"') : '') + (live ? badge(g.status) : meta(g)) + '</div>' +
        '<h2>' + esc(L(g.name)) + '</h2><p class="lead">' + esc(L(g.tagline)) + '</p>' +
        (live
          ? '<div class="btn-row">' + stores(g).join('') + '</div>' + (facts ? '<p class="hero-facts">' + facts + '</p>' : '') + '<a class="link-arrow" href="' + esc(pageOf(g)) + '">' + esc(t('card.explore')) + ' <span>→</span></a>'
          : '<div class="btn-row"><a class="btn btn-dark" href="' + esc(pageOf(g)) + '">' + esc(t('card.explore')) + '</a></div>') +
      '</div>' + heroArt(g, !first) + '</div></div>';
  }
  function renderHome() {
    var sc = $('#showcase'); if (!sc) return;
    var games = G(), g = games.filter(function (x) { return x.status === 'live'; })[0] || games[0]; if (!g) return;
    var rest = games.filter(function (x) { return x !== g; }), all = [g].concat(rest);
    if (slides) { slides.stop(); slides = null; }
    sc.innerHTML = '<h1 class="sr-only">METINS GAMES — ' + esc(t('hero.studio.d')) + '</h1>' +
      '<div class="slides" role="region" aria-roledescription="carousel" aria-label="' + esc(t('slides.label')) + '"><div class="slides-view">' + all.map(function (x, i) { return slideHtml(x, !i); }).join('') + '</div>' +
      (all.length > 1 ? '<div class="slides-nav"><div class="wrap">' + all.map(function (x, i) {
        return '<button type="button" class="slide-tab" aria-label="' + esc(L(x.name)) + '"' + (i ? '' : ' aria-current="true"') + '>' + imgTag(x.icon, '', ' width="48" height="48"') + '<i></i></button>';
      }).join('') + '<button type="button" class="slide-pause"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" fill="currentColor" d="M7 5h3.6v14H7zM13.400 5H17v14h-3.600z"/><path class="p2" fill="currentColor" d="M8 5l11 7-11 7z"/></svg></button></div></div>' : '') + '</div>';
    if (all.length > 1) slides = setupSlides($('.slides', sc));
    var hg = $('#home-games'); if (hg) hg.innerHTML = rest.map(gameCard).join('');
    var hn = $('#home-news'); if (hn) hn.innerHTML = N().slice(0, 3).map(newsCard).join('');
  }
  /** Ana sayfadaki oyunlar sırayla soldan kayarak gelir. Süreyi etkin simgenin altındaki çubuk (CSS animasyonu) tutar; çubuk dolunca sıradaki oyun gelir.
      Sahne çevrilirken, düğmelerin üstündeyken, alan ekranda değilken ve durdur düğmesine basılınca bekler. Az hareket isteyenlerde kendiliğinden kaymaz. */
  var slides = null, slideAt = null, slideOff = false, slideTouched = false;
  function setupSlides(root) {
    var els = $all('.slide', root), tabs = $all('.slide-tab', root), nav = $('.slides-nav', root), pause = $('.slide-pause', root), n = els.length, now = 0, busy = false, dead = false, holds = {}, later = 0;
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = innerWidth < 860;
    function hold(k, v) { holds[k] = v; root.classList.toggle('hold', Object.keys(holds).some(function (x) { return holds[x]; })); }
    function prime(i) {
      var im = $('.world img', els[i]), v = $('video[data-poster]', els[i]); if (!im) return Promise.resolve();
      if (v) { v.poster = v.getAttribute('data-poster'); v.removeAttribute('data-poster'); }
      if (im.hasAttribute('data-src')) { im.loading = 'eager'; im.srcset = im.getAttribute('data-srcset'); im.src = im.getAttribute('data-src'); im.removeAttribute('data-src'); im.removeAttribute('data-srcset'); }
      return im.decode ? Promise.race([im.decode().catch(function () {}), new Promise(function (ok) { setTimeout(ok, 700); })]) : Promise.resolve();
    }
    /* Dönme kareleri yalnızca görülen oyun için iner; telefonda ancak ziyaretçi bir sahneye dokunduysa */
    function wake(i) {
      var w = $('.world[data-wait]', els[i]); if (!w || calm) return;
      if (!small || slideTouched) { w.removeAttribute('data-wait'); w.classList.remove('tap'); setupWorld(w); return; }
      if (w.classList.contains('tap')) return;
      w.classList.add('tap'); w.addEventListener('pointerdown', function () { slideTouched = true; wake(i); }, { once: true });
    }
    function paint() {
      tabs.forEach(function (b, i) { if (i === now) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      nav.classList.toggle('field-dark', els[now].classList.contains('field-dark')); slideAt = els[now].getAttribute('data-slide');
      els.forEach(function (x) { var w = $('.world', x); if (w && w._e) w._e.play(); });
    }
    function settle(a, b) { var w = $('.world', a); a.classList.remove('on'); if (w && w._e) w._e.play(); a.inert = true; b.inert = false; busy = false; wake(now); prime((now + 1) % n); }
    function go(i, back) {
      if (busy || dead || i === now) return; busy = true;
      prime(i).then(function () {
        if (dead) return;
        var a = els[now], b = els[i]; now = i; b.classList.add('on'); paint();
        if (calm || !b.animate) return settle(a, b);
        var o = { duration: 850, easing: 'cubic-bezier(.6, 0, .15, 1)' }, d = back ? 100 : -100;
        a.animate([{ transform: 'none' }, { transform: 'translateX(' + -d + '%)' }], o);
        var m = b.animate([{ transform: 'translateX(' + d + '%)' }, { transform: 'none' }], o); m.onfinish = m.oncancel = function () { if (!dead) settle(a, b); };
      });
    }
    function step(d) { go((now + d + n) % n, d < 0); }
    function label() { pause.setAttribute('aria-label', t(slideOff ? 'slides.play' : 'slides.pause')); root.classList.toggle('off', slideOff); }
    tabs.forEach(function (b, i) { b.addEventListener('click', function () { go(i, i < now); }); });
    pause.addEventListener('click', function () { slideOff = !slideOff; label(); }); label();
    root.addEventListener('animationend', function (e) { if (e.animationName === 'slide-fill') step(1); });
    root.addEventListener('pointerover', function (e) { if (e.pointerType === 'mouse') hold('over', !!e.target.closest('.btn-row, .link-arrow')); });
    root.addEventListener('pointerleave', function () { hold('over', false); });
    root.addEventListener('focusin', function (e) { hold('focus', e.target.matches(':focus-visible') && !!e.target.closest('.slide')); });
    root.addEventListener('focusout', function () { hold('focus', false); });
    /* Sahneye dokununca bekler, bırakınca 3 saniye sonra sürer. Sahnenin dışında parmakla kaydırınca oyun değişir. */
    var from = null;
    root.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.world')) { clearTimeout(later); hold('drag', true); slideTouched = true; }
      else if (e.pointerType !== 'mouse' && !e.target.closest('.slides-nav')) from = { x: e.clientX, y: e.clientY };
    });
    function up(e) {
      if (holds.drag) { clearTimeout(later); later = setTimeout(function () { hold('drag', false); }, 3000); }
      if (from && e.type === 'pointerup') { var x = e.clientX - from.x, y = e.clientY - from.y; if (Math.abs(x) > 46 && Math.abs(x) > Math.abs(y) * 1.5) step(x > 0 ? 1 : -1); }
      from = null;
    }
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    var io = window.IntersectionObserver ? new IntersectionObserver(function (en) { hold('away', !en[en.length - 1].isIntersecting); }, { threshold: .35 }) : null;
    if (io) io.observe(root);
    /* Dil değişince ya da güncel veri gelince ziyaretçi baktığı oyunda kalır */
    els.forEach(function (el, i) { if (i && el.getAttribute('data-slide') === slideAt) { els[0].classList.remove('on'); els[0].inert = true; now = i; el.classList.add('on'); el.inert = false; prime(i); wake(i); } });
    paint();
    function begin() { if (dead) return; prime((now + 1) % n); if (!calm) root.classList.add('auto'); }
    if (document.readyState === 'complete') begin(); else window.addEventListener('load', begin);
    return { stop: function () { dead = true; clearTimeout(later); if (io) io.disconnect(); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); window.removeEventListener('load', begin); } };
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
  /* Panelde seçilen emoji → aynı anlamda 3D simge. Listede olmayan emoji olduğu gibi gösterilir. */
  var ICON3D = { '✂': 'makas', '👥': 'insanlar', '🏪': 'dukkan', '🎁': 'hediye', '🌍': 'dunya', '📶': 'cevrimdisi', '🌰': 'findik', '🌦': 'hava', '🚜': 'traktor', '🐄': 'inek', '📜': 'parsomen', '🏡': 'ev', '🃏': 'kartlar', '📋': 'pano', '🥅': 'kale', '🏆': 'kupa', '🤝': 'tokalasma', '☁': 'bulut', '⚽': 'top', '🧠': 'beyin', '📣': 'megafon', '🏟': 'stadyum', '🎲': 'zar', '🏠': 'ev', '🤖': 'robot', '🎙': 'mikrofon', '💬': 'sohbet', '🔒': 'kalkan', '✏': 'kalem', '◆': 'kupa', '⚖': 'kalkan' };
  function icon3d(e) { var n = ICON3D[String(e || '').replace(/\uFE0F/g, '')]; return n ? '<img src="assets/3d/simge/' + n + '.webp" width="104" height="104" alt="" loading="lazy">' : esc(e || '★'); }
  function ytId(u) { var m = String(u || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/); return m ? m[1] : null; }
  function renderGame() {
    var root = $('#game-page'); if (!root) return;
    var id = root.getAttribute('data-game') || new URLSearchParams(location.search).get('id');
    var g = gameById(id);
    if (!g) { root.innerHTML = '<section class="page-head"><div class="wrap"><h1>' + esc(t('game.notFound')) + '</h1><p><a href="oyunlar.html">' + esc(t('nav.ourGames')) + ' →</a></p></div></section>'; return; }
    document.title = L(g.name) + ' — METINS GAMES';
    var shots = shotsOf(g).filter(safeUrl);
    var pc = safeUrl(g.pcUrl), apk = safeUrl(g.apkUrl), beta = g.betaOpen !== false && g.status !== 'live';
    var actions = stores(g);
    if (pc) actions.push('<a class="btn btn-ghost" href="' + esc(pc) + '"' + ext(pc) + '>' + IC.pc + esc(t('game.pc')) + '</a>');
    if (apk) actions.push('<a class="btn btn-ghost" href="' + esc(apk) + '"' + ext(apk) + '>' + IC.download + esc(t('game.apk')) + '</a>');
    if (beta) actions.unshift('<a class="btn btn-gold" href="' + esc(betaLink(g)) + '" target="_blank" rel="noopener">' + esc(t('game.beta')) + '</a>');

    var links = [];
    links.push(safeUrl(g.privacyUrl) ? '<li><a href="' + esc(safeUrl(g.privacyUrl)) + '"' + ext(g.privacyUrl) + '>' + esc(t('game.privacy')) + '</a></li>' : '<li class="off">' + esc(t('game.privacySoon')) + '</li>');
    if (safeUrl(g.termsUrl)) links.push('<li><a href="' + esc(safeUrl(g.termsUrl)) + '"' + ext(g.termsUrl) + '>' + esc(t('game.terms')) + '</a></li>');
    if (safeUrl(g.website)) links.push('<li><a href="' + esc(safeUrl(g.website)) + '" target="_blank" rel="noopener">' + esc(t('game.website')) + '</a></li>');
    if (safeUrl(g.supportUrl)) links.push('<li><a href="' + esc(safeUrl(g.supportUrl)) + '" target="_blank" rel="noopener">' + esc(t('game.support')) + '</a></li>');
    if (safeUrl(g.deleteUrl)) links.push('<li><a href="' + esc(safeUrl(g.deleteUrl)) + '" target="_blank" rel="noopener">' + esc(t('game.delete')) + '</a></li>');
    links.push('<li><a href="' + esc(bugLink(g)) + '" target="_blank" rel="noopener">' + esc(t('game.bug')) + '</a></li>');

    function fact(k, v) { return '<div><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>'; }
    var facts = arr(g.facts).map(function (f) { return fact(L(f.k), L(f.v)); }).join('');
    if (g.version && !/Sürüm|Version/.test(facts)) facts += fact(t('game.version'), g.version);
    var yt = ytId(g.trailer);
    var log = arr(g.changelog).slice().sort(function (a, b) { return (a.date || '') < (b.date || '') ? 1 : -1; });
    var portrait = g.shotsLayout === 'portrait';

    root.innerHTML =
      '<section' + fieldAttr(g, 'hero') + '><div class="wrap hero-in"><div class="hero-text">' +
        '<nav class="crumbs" aria-label="breadcrumb"><a href="index.html">' + esc(t('nav.home')) + '</a><span>/</span><a href="oyunlar.html">' + esc(t('nav.ourGames')) + '</a></nav>' +
        '<div class="hero-id">' + (safeUrl(g.icon) ? imgTag(g.icon, '', ' class="app-icon" width="68" height="68"') : '') + meta(g) + '</div>' +
        '<h1>' + esc(L(g.name)) + '</h1>' + (g.altName ? '<p class="alt">' + esc(L(g.altName)) + '</p>' : '') +
        '<p class="lead">' + esc(L(g.tagline)) + '</p>' +
        '<div class="btn-row" id="get">' + actions.join('') + '</div>' +
        (g.progress ? '<p class="hero-note">' + esc(L(g.progress)) + '</p>' : '') +
      '</div>' + heroArt(g) + '</div></section>' +

      (shots.length ? '<section class="screens section"><div class="wrap sec-head"><h2>' + esc(t('game.screensTitle')) + '</h2></div>' +
        '<div class="gallery ' + (portrait ? 'portrait' : 'landscape') + '">' + shots.map(function (s, i) { return '<button class="shot" type="button" data-i="' + i + '">' + imgTag(s, L(g.name) + ' — ' + t('game.screens') + ' ' + (i + 1), ' loading="lazy"') + '</button>'; }).join('') + '</div>' +
        (g.screenshotNote ? '<div class="wrap"><p class="note">' + esc(L(g.screenshotNote)) + '</p></div>' : '') + '</section>' : '') +

      '<section class="wrap section"><div class="game-layout"><div>' +
          '<h2>' + esc(t('game.about')) + '</h2><p class="big-text">' + esc(L(g.description)) + '</p>' +
          (shots.length ? '' : '<p class="muted">' + esc(t('card.noShots')) + '</p>') +
          (yt ? '<h2 style="margin-top:48px">' + esc(t('game.trailer')) + '</h2><div class="trailer"><button type="button" data-yt="' + yt + '" style="--poster:url(&quot;https://i.ytimg.com/vi/' + yt + '/hqdefault.jpg&quot;)" aria-label="' + esc(t('game.trailerPlay')) + '"><span></span></button></div>' : '') +
          (arr(g.features).length ? '<h2 class="features-title">' + esc(t('game.featuresTitle')) + '</h2><div class="features">' +
            arr(g.features).map(function (f) { return '<div class="feature"><span class="f-icon" aria-hidden="true">' + icon3d(f.icon) + '</span><h3>' + esc(L(f.title)) + '</h3><p>' + esc(L(f.text)) + '</p></div>'; }).join('') + '</div>' : '') +
        '</div>' +
        '<aside class="panel"><h3>' + esc(t('game.info')) + '</h3><dl>' + (L(g.genre) ? '<div><dt>' + esc(t('game.genre')) + '</dt><dd>' + esc(L(g.genre)) + '</dd></div>' : '') + facts + '</dl>' +
          (L(g.requirements) ? '<h3>' + esc(t('game.req')) + '</h3><p class="req">' + esc(L(g.requirements)) + '</p>' : '') +
          '<h3>' + esc(t('game.links')) + '</h3><ul class="links">' + links.join('') + '</ul></aside>' +
      '</div></section>' +

      (log.length ? '<section class="wrap section"><div class="two-col"><h2>' + esc(t('game.changelogTitle')) + '</h2><ol class="timeline">' +
        log.map(function (c) { return '<li><b>' + esc(c.version || '') + '</b><time datetime="' + esc(c.date || '') + '">' + esc(fmtDate(c.date)) + '</time><p>' + esc(L(c.text)) + '</p></li>'; }).join('') + '</ol></div></section>' : '') +

      '<section class="wrap section"><div class="cta-band"><div><h2>' + esc(g.status === 'live' ? t('game.supportBox') : t('game.betaBox')) + '</h2><p>' + esc(g.status === 'live' ? t('game.supportBoxText') : t('game.betaBoxText')) + '</p></div>' +
        '<div class="btn-row">' + (beta ? '<a class="btn btn-gold" href="' + esc(betaLink(g)) + '" target="_blank" rel="noopener">' + esc(t('game.beta')) + '</a>' : '') +
        '<a class="btn ' + (beta ? 'btn-ghost' : 'btn-gold') + '" href="iletisim.html#destek">' + esc(t('nav.support')) + '</a></div></div></section>';
    getBar(g);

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
  /** Telefonda: mağaza düğmeleri ekrandan çıkınca alttaki indirme çubuğu görünür (telefonun kendi mağazası). */
  var barIO = null;
  function getBar(g) {
    var old = $('.get-bar'); if (old) old.remove(); if (barIO) barIO.disconnect(); document.body.classList.remove('has-get-bar');
    var apple = isApple(), url = safeUrl(apple ? g.appStoreUrl : g.playUrl), get = $('#get');
    if (g.status !== 'live' || !url || !get || !('IntersectionObserver' in window) || !(apple || /Android/i.test(navigator.userAgent))) return;
    var b = document.createElement('div'); b.className = 'get-bar';
    b.innerHTML = imgTag(g.icon, '', ' width="46" height="46"') + '<b>' + esc(L(g.name)) + '</b><a class="btn btn-dark btn-sm" href="' + esc(url) + '" target="_blank" rel="noopener">' + (apple ? IC.ios + 'App Store' : IC.play + 'Google Play') + '</a>';
    document.body.appendChild(b); document.body.classList.add('has-get-bar');
    barIO = new IntersectionObserver(function (es) { b.classList.toggle('on', !es[0].isIntersecting && es[0].boundingClientRect.top < 0); }); barIO.observe(get);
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

  function renderAll(quiet) {
    var y = window.scrollY;
    applyStatic(); renderHeader(); renderFooter(); renderHome(); renderLists(); renderGame(); renderLegacy();
    $all('[data-icon3d]').forEach(function (el) { el.innerHTML = icon3d(el.getAttribute('data-icon3d')); });
    if (quiet) window.scrollTo(0, y);
    $all('[data-world]').forEach(setupEkran); $all('[data-world]:not([data-wait])').forEach(setupWorld); resolveMedia(document);
  }
  document.addEventListener('DOMContentLoaded', function () {
    loadRemote(); renderAll();
    /* Tarayıcının geri tuşuyla dönünce açık kalan menüyü kapat */
    window.addEventListener('pageshow', function () { document.body.style.overflow = ''; });
  });
})();
