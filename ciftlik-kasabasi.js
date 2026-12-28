(function () {
  var b = document.getElementById('lang'), get = document.getElementById('get'), play = document.body.dataset.play;
  if (get && play) { get.href = play; get.removeAttribute('aria-disabled'); var s = get.firstElementChild; s.dataset.tr = "Google Play'den indir"; s.dataset.en = 'Get it on Google Play'; }
  function use(l) {
    document.documentElement.lang = l;
    document.querySelectorAll('[data-tr]').forEach(function (e) { e.textContent = e.dataset[l]; });
    document.querySelectorAll('[data-doc]').forEach(function (e) { e.hidden = e.dataset.doc !== l; });
    b.textContent = l === 'tr' ? 'EN' : 'TR'; b.setAttribute('aria-label', l === 'tr' ? 'English' : 'Türkçe');
    try { localStorage.setItem('ck-lang', l); } catch (e) {}
  }
  var saved; try { saved = localStorage.getItem('ck-lang'); } catch (e) {}
  use(new URLSearchParams(location.search).get('dil') || saved || (/^tr/i.test(navigator.language) ? 'tr' : 'en'));
  b.addEventListener('click', function () { use(document.documentElement.lang === 'tr' ? 'en' : 'tr'); });
})();
