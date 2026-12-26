// Açık/koyu tema ve sabit sayfaların menüsü. Sayfa çizilmeden önce çalışmalı, <head> içinde yüklenir.
(function () {
  var kok = document.documentElement;
  var sistem = window.matchMedia('(prefers-color-scheme: dark)');
  function kayitli() {
    try { var t = localStorage.getItem('tema'); return t === 'koyu' || t === 'acik' ? t : null; } catch (e) { return null; }
  }
  function uygula(t) {
    kok.setAttribute('data-tema', t);
    kok.style.colorScheme = t === 'koyu' ? 'dark' : 'light';
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'koyu' ? '#0A1230' : '#ffffff');
    window.dispatchEvent(new Event('temadegisti'));
  }
  uygula(kayitli() || (sistem.matches ? 'koyu' : 'acik'));
  if (sistem.addEventListener) sistem.addEventListener('change', function (e) { if (!kayitli()) uygula(e.matches ? 'koyu' : 'acik'); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (e.target.closest('[data-tema-dugme]')) {
      var yeni = kok.getAttribute('data-tema') === 'koyu' ? 'acik' : 'koyu';
      try { localStorage.setItem('tema', yeni); } catch (h) {}
      uygula(yeni);
    }
    var menu = e.target.closest('[data-menu-dugme]');
    if (menu) {
      var acik = menu.closest('.ust').classList.toggle('ust--acik');
      menu.setAttribute('aria-expanded', acik);
      menu.textContent = acik ? 'Kapat' : 'Menü';
    }
  });
})();
