/* Destek ve hesap silme formları: oyuncunun e-posta uygulamasında hazır mesaj açar. Sunucuya veri gönderilmez. */
(function () {
  'use strict';
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'tr'; }
  function syncOptions() {
    document.querySelectorAll('form.req select').forEach(function (s) {
      var l = lang(), cur = s.options[s.selectedIndex];
      if (cur && cur.getAttribute('data-lang-only') && cur.getAttribute('data-lang-only') !== l) {
        for (var i = 0; i < s.options.length; i++) if (s.options[i].getAttribute('data-lang-only') === l) { s.selectedIndex = i; break; }
      }
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    syncOptions();
    new MutationObserver(syncOptions).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    document.querySelectorAll('form.req').forEach(function (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var l = lang(), lines = [];
        form.querySelectorAll('[name]').forEach(function (el) {
          if (el.type === 'checkbox') return;
          var label = el.closest('label').querySelector('span[data-lang-only="' + l + '"]');
          var value = el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : el.value;
          lines.push((label ? label.textContent : el.name) + ': ' + (value || '-'));
        });
        location.href = 'mailto:' + window.SITE.email + '?subject=' + encodeURIComponent(form.getAttribute('data-subject-' + l)) + '&body=' + encodeURIComponent(lines.join('\n'));
      });
    });
  });
})();
