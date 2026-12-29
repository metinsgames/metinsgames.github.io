/* Gizlilik metni her dilde ayrı dosyadadır: üst menüdeki TR/EN düğmesi öbür dosyayı açar. */
(function () {
  'use strict';
  var page = document.documentElement.lang === 'en' ? 'en' : 'tr';
  function go(l) { try { localStorage.setItem('mgs-lang', l); } catch (e) {} location.assign('barberboss-privacy/privacy_' + l + '.html'); }
  var q = new URLSearchParams(location.search).get('lang');
  if ((q === 'tr' || q === 'en') && q !== page) { go(q); return; }
  try { localStorage.setItem('mgs-lang', page); } catch (e) {}
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#site-header [data-lang]');
    if (b && b.getAttribute('data-lang') !== page) { e.stopPropagation(); go(b.getAttribute('data-lang')); }
  }, true);
})();
