// Pengendali tombol Gameboy (klik, sentuh, dan keyboard) + background music untuk semua halaman.
window.GB = window.GB || {};

(function () {
  function fire(name) {
    if (typeof GB[name] === 'function') GB[name]();
  }

  document.querySelectorAll('[data-key]').forEach(function (el) {
    el.addEventListener('click', function () { fire(el.dataset.key); });
  });

  var map = {
    ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
    z: 'b', Z: 'b', x: 'a', X: 'a', Enter: 'start', Escape: 'b', Backspace: 'b'
  };

  document.addEventListener('keydown', function (e) {
    var k = map[e.key];
    if (!k) return;
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName) && e.key !== 'Enter') return;
    if (k === 'up' || k === 'down' || k === 'left' || k === 'right') e.preventDefault();
    fire(k);
  });

  // default tombol B = kembali ke home (halaman lain boleh menimpa)
  if (!GB.b && !document.body.classList.contains('home')) {
    GB.b = function () { location.href = 'index.html'; };
  }

  // ---------- Background music ----------
  var src = window.GIFT && GIFT.bgm;
  if (!src || document.body.hasAttribute('data-nobgm')) return;

  var bgm = new Audio(src);
  bgm.loop = true;
  bgm.volume = 0.4;
  window.GB_BGM = bgm;

  try {
    var t = parseFloat(sessionStorage.getItem('bgmTime') || '0');
    if (t > 0) bgm.currentTime = t;
  } catch (e) {}

  function tryPlay() {
    if (sessionStorage.getItem('bgmOff') === '1') return;
    var p = bgm.play();
    if (p && p.catch) p.catch(function () {});
  }
  tryPlay();

  // browser memblokir autoplay sampai ada interaksi pertama
  function onFirst() {
    tryPlay();
    document.removeEventListener('click', onFirst);
    document.removeEventListener('keydown', onFirst);
    document.removeEventListener('touchstart', onFirst);
  }
  document.addEventListener('click', onFirst);
  document.addEventListener('keydown', onFirst);
  document.addEventListener('touchstart', onFirst);

  window.addEventListener('pagehide', function () {
    try { sessionStorage.setItem('bgmTime', String(bgm.currentTime)); } catch (e) {}
  });
})();
