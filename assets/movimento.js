/* V1 · Botão "Menos movimento"
   Isolado: não lê nem altera shared.js. Grava a escolha em localStorage['sb_calmo']
   e liga a classe html.calmo, que desliga animações e transições (ver assets/v1.css).
   Sem escolha gravada, segue a preferência do sistema (prefers-reduced-motion).
   Botões: qualquer elemento com [data-calmo-toggle]. */
(function () {
  var KEY = 'sb_calmo';
  var html = document.documentElement;
  var LABELS = {
    on:  { pt: 'Menos movimento: ligado', en: 'Reduce motion: on' },
    off: { pt: 'Menos movimento: desligado', en: 'Reduce motion: off' }
  };

  function sistemaPedeCalma() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function estadoInicial() {
    var salvo = null;
    try { salvo = localStorage.getItem(KEY); } catch (e) {}
    if (salvo === '1') return true;
    if (salvo === '0') return false;
    return sistemaPedeCalma();
  }

  function idioma() {
    var l = 'pt';
    try { l = localStorage.getItem('ss_lang') || 'pt'; } catch (e) {}
    return l === 'en' ? 'en' : 'pt';
  }

  function atualizarBotoes(calmo) {
    var lab = calmo ? LABELS.on : LABELS.off;
    var botoes = document.querySelectorAll('[data-calmo-toggle]');
    for (var i = 0; i < botoes.length; i++) {
      var b = botoes[i];
      b.setAttribute('aria-pressed', calmo ? 'true' : 'false');
      b.setAttribute('data-label-pt', lab.pt);
      b.setAttribute('data-label-en', lab.en);
      b.setAttribute('aria-label', lab[idioma()]);
      b.setAttribute('title', lab[idioma()]);
    }
  }

  function aplicar(calmo) {
    html.classList.toggle('calmo', calmo);
    atualizarBotoes(calmo);
    try { document.dispatchEvent(new CustomEvent('v1:calmo', { detail: { calmo: calmo } })); } catch (e) {}
  }

  // Aplica a classe o quanto antes, para não piscar animação no carregamento.
  html.classList.toggle('calmo', estadoInicial());

  document.addEventListener('DOMContentLoaded', function () {
    aplicar(html.classList.contains('calmo'));
    document.addEventListener('click', function (ev) {
      var alvo = ev.target.closest ? ev.target.closest('[data-calmo-toggle]') : null;
      if (!alvo) return;
      var novo = !html.classList.contains('calmo');
      try { localStorage.setItem(KEY, novo ? '1' : '0'); } catch (e) {}
      aplicar(novo);
    });
    // Mantém o rótulo no idioma certo quando a pessoa troca PT/EN.
    document.addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('.lang-btn')) {
        setTimeout(function () { atualizarBotoes(html.classList.contains('calmo')); }, 0);
      }
    });
  });
})();
