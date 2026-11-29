/* Kampüs Kafası — açık / koyu mod. <head> içinde, style.css'ten hemen sonra yüklenir (ilk boyamada yanıp sönmeyi önler).
   Tercih tarayıcıda saklanır. Varsayılan: koyu (mevcut görünüm). Sistem temasını izlemek için aşağıdaki
   "t = 'dark'" satırını: t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark' yapın. */
(function () {
  var KEY = 'kk-theme', root = document.documentElement, t = null;
  try { t = localStorage.getItem(KEY); } catch (e) {}
  if (t !== 'light' && t !== 'dark') t = 'light';

  function apply(mode) {
    root.setAttribute('data-theme', mode);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', mode === 'light' ? '#f3f8fb' : '#07090b');
    var b = document.getElementById('theme-toggle');
    if (b) {
      b.setAttribute('aria-pressed', mode === 'light');
      b.setAttribute('aria-label', mode === 'light' ? 'Koyu moda geç' : 'Açık moda geç');
    }
  }
  apply(t);

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-theme'));
    var b = document.getElementById('theme-toggle');
    if (!b) return;
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.classList.add('theme-anim');               // geçiş sadece değişim sırasında yumuşar
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      setTimeout(function () { root.classList.remove('theme-anim'); }, 400);
    });
  });
})();