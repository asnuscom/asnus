// Araç sayfalarındaki Tailwind sınıflarını asnus tasarımına ve koyu temaya bağlar. Renk değerleri: /assets/css/arac.css
(function () {
  function v(ad) { return 'rgb(var(--' + ad + ') / <alpha-value>)'; }
  function aile(ad, tur, tonlar) {
    var o = {};
    tonlar.forEach(function (t) { o[t] = v(ad + '-' + tur + t); });
    return o;
  }
  // Benzer renkler tek ailede toplanır; yalnızca anlam taşıyan üç renk kalır (olumlu, dikkat, uyarı).
  var es = { brand: 'mavi', blue: 'mavi', indigo: 'mavi', bank: 'mavi', emerald: 'yesil', amber: 'sari', yellow: 'sari', orange: 'sari', rose: 'kirmizi', red: 'kirmizi', pink: 'kirmizi', slate: 'gri', stone: 'gri', purple: 'mavi', violet: 'mavi' };
  var zemin = { white: v('yuzey-c') }, yazi = {}, cizgi = {};
  Object.keys(es).forEach(function (k) {
    zemin[k] = aile(es[k], 'z', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]);
    yazi[k] = aile(es[k], 'y', [200, 300, 400, 500, 600, 700, 800, 900, 950]);
    cizgi[k] = aile(es[k], 'c', [100, 200, 300, 400, 500, 600, 700, 800, 900]);
  });
  tailwind.config = {
    theme: { extend: {
      fontFamily: { sans: ['Outfit', 'system-ui', 'sans-serif'], mono: ['Outfit', 'system-ui', 'sans-serif'] },
      fontSize: { xs: ['0.875rem', '1.45'], sm: ['0.97rem', '1.5'], base: ['1.06rem', '1.5'] },
      borderRadius: { lg: '6px', xl: '8px', '2xl': '10px', '3xl': '12px' },
      boxShadow: { sm: 'none', DEFAULT: 'none', md: 'none', lg: 'none', xl: 'none', inner: 'none' },
      backgroundColor: zemin, textColor: yazi, borderColor: cizgi, divideColor: cizgi, gradientColorStops: zemin
    } }
  };
  function grafik() {
    if (!window.Chart) return;
    var s = getComputedStyle(document.documentElement), metin = s.getPropertyValue('--soluk').trim(), iz = s.getPropertyValue('--cizgi').trim();
    Chart.defaults.color = metin; Chart.defaults.borderColor = iz; Chart.defaults.font.family = 'Outfit, sans-serif'; Chart.defaults.font.size = 13;
    Object.keys(Chart.instances || {}).forEach(function (i) { Chart.instances[i].update(); });
  }
  grafik();
  window.addEventListener('temadegisti', grafik);
})();
