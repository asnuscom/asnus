// Yazılardaki YouTube/Vimeo videolarını ekrana uyarlar. Menü artık src/components/Header.js içinde.
window.onGatsbyRouteUpdate = function () {
  if (typeof reframe === 'function') {
    reframe('iframe[src*="youtube.com"], iframe[src*="vimeo.com"]');
  }
};
