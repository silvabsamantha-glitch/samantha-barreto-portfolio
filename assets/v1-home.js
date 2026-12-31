/* V1 · Comportamentos da home: cartas de tarô (e, nas próximas partes, processo,
   antes e depois e a faixa que viaja). Isolado: não altera shared.js.
   Carregar antes de shared.js. */
(function () {
  var html = document.documentElement;
  function idioma() {
    var l = 'pt';
    try { l = localStorage.getItem('ss_lang') || 'pt'; } catch (e) {}
    return l === 'en' ? 'en' : 'pt';
  }

  /* ── Cartas de tarô ─────────────────────────────────────────── */
  function rotularCarta(b) {
    var l = idioma();
    var nome = b.getAttribute('data-carta-' + l);
    var virada = b.getAttribute('aria-pressed') === 'true';
    var rotulo = l === 'en'
      ? 'Card ' + nome + (virada ? ': ' + b.getAttribute('data-texto-en') : ', flip to read the fun fact')
      : 'Carta ' + nome + (virada ? ': ' + b.getAttribute('data-texto-pt') : ', virar para ler a curiosidade');
    b.setAttribute('aria-label', rotulo);
  }
  function iniciarTarot() {
    var cartas = document.querySelectorAll('.v1-carta');
    cartas.forEach(function (b) {
      b.addEventListener('click', function () {
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        rotularCarta(b);
      });
      rotularCarta(b);
    });
    new MutationObserver(function () { cartas.forEach(rotularCarta); })
      .observe(html, { attributes: true, attributeFilter: ['lang'] });
  }

  document.addEventListener('DOMContentLoaded', function () {
    iniciarTarot();
  });
})();
