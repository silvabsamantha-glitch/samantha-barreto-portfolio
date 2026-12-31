/* V1 · Navegação: cabeçalho que só usa menu para o que não cabe, barra lateral
   de seções e botão de voltar ao topo. PRESERVAR.md § V1.4.

   Isolado: não altera shared.js. Precisa ser carregado ANTES de shared.js, para que
   os links clonados no menu e as abas da barra lateral já existam quando o
   applyLang() de shared.js traduzir a página.

   Marcação esperada (ver estilo-v1.html):
   - header.v1-topo com nav.v1-topo-nav > ul > li > a, botão .v1-menu-btn,
     botão .v1-calmo-topo e painel #v1-menu (.v1-menu-links e .v1-menu-pref).
     li[data-so-largo]: link que some abaixo de 600px.
     a[data-href-cel]: link que troca de destino abaixo de 600px.
   - section[data-rail][data-rail-pt][data-rail-en]: seções que entram na barra lateral,
     na ordem da página. A cor vem de --s-<valor de data-rail>.
   - button.v1-topo-volta: voltar ao topo, com circle.anel no SVG. */
(function () {
  var html = document.documentElement;
  var CEL = 600;

  function idioma() {
    var l = 'pt';
    try { l = localStorage.getItem('ss_lang') || 'pt'; } catch (e) {}
    return l === 'en' ? 'en' : 'pt';
  }
  function calmo() { return html.classList.contains('calmo'); }

  /* Rótulos bilíngues: qualquer elemento com data-label-pt/en recebe o aria-label
     (e o title, se tiver data-com-title) no idioma atual. shared.js muda html[lang]
     ao trocar o idioma; observamos isso em vez de mexer nele. */
  function sincronizarRotulos() {
    var l = idioma();
    var els = document.querySelectorAll('[data-label-pt]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var txt = el.getAttribute('data-label-' + l) || el.getAttribute('data-label-pt');
      el.setAttribute('aria-label', txt);
      if (el.hasAttribute('data-com-title')) el.setAttribute('title', txt);
    }
  }

  /* ── Cabeçalho ─────────────────────────────────────────────── */
  function iniciarTopo() {
    var topo = document.querySelector('.v1-topo');
    if (!topo) return;
    var linha = topo.querySelector('.v1-topo-in');
    var lista = topo.querySelector('.v1-topo-nav ul');
    var btnMenu = topo.querySelector('.v1-menu-btn');
    var calmoTopo = topo.querySelector('.v1-calmo-topo');
    var painel = document.getElementById('v1-menu');
    if (!lista || !btnMenu || !painel) return;
    var listaMenu = painel.querySelector('.v1-menu-links ul');
    var navMenu = painel.querySelector('.v1-menu-links');
    var pref = painel.querySelector('.v1-menu-pref');

    var itensTopo = Array.prototype.slice.call(lista.children);
    // O menu recebe uma cópia de cada link, na mesma ordem.
    var itensMenu = itensTopo.map(function (li) {
      var copia = li.cloneNode(true);
      copia.removeAttribute('data-so-largo');
      listaMenu.appendChild(copia);
      return copia;
    });
    itensTopo.forEach(function (li, i) {
      var a = li.querySelector('a');
      if (a) a.setAttribute('data-href-largo', a.getAttribute('href'));
      var b = itensMenu[i].querySelector('a');
      if (b) b.setAttribute('data-href-largo', b.getAttribute('href'));
    });

    function cabe() {
      return lista.scrollWidth <= lista.clientWidth + 1 && linha.scrollWidth <= linha.clientWidth + 1;
    }

    function arrumar() {
      var cel = window.innerWidth < CEL;
      var disponiveis = [];
      itensTopo.forEach(function (li, i) {
        var some = cel && li.hasAttribute('data-so-largo');
        [li, itensMenu[i]].forEach(function (x) {
          var a = x.querySelector('a');
          if (a) a.setAttribute('href', cel && a.getAttribute('data-href-cel') ? a.getAttribute('data-href-cel') : a.getAttribute('data-href-largo'));
        });
        if (!some) disponiveis.push(i);
        li.hidden = some;
        itensMenu[i].hidden = true;
      });
      btnMenu.hidden = true;
      if (calmoTopo) calmoTopo.hidden = false;
      pref.hidden = true;

      if (!cabe()) {
        // Primeiro sai o "Menos movimento"; depois os links, do último para o primeiro.
        if (calmoTopo) calmoTopo.hidden = true;
        pref.hidden = false;
        btnMenu.hidden = false;
        var n = disponiveis.length;
        while (n > 0 && !cabe()) {
          n--;
          var idx = disponiveis[n];
          itensTopo[idx].hidden = true;
          itensMenu[idx].hidden = false;
        }
      }
      var temLinksNoMenu = itensMenu.some(function (x) { return !x.hidden; });
      navMenu.hidden = !temLinksNoMenu;
      var todosNoMenu = itensTopo.every(function (x) { return x.hidden; });
      navMenu.setAttribute('aria-label', todosNoMenu ? (idioma() === 'en' ? 'Main navigation' : 'Navegação principal') : (idioma() === 'en' ? 'More sections' : 'Mais seções'));
      if (btnMenu.hidden) fechar(false);
    }

    function abrir() {
      painel.hidden = false;
      btnMenu.setAttribute('aria-expanded', 'true');
      btnMenu.setAttribute('data-label-pt', 'Fechar menu');
      btnMenu.setAttribute('data-label-en', 'Close menu');
      sincronizarRotulos();
      var primeiro = painel.querySelector('a:not([hidden]), button');
      var visiveis = painel.querySelectorAll('li:not([hidden]) a, li:not([hidden]) button');
      if (visiveis.length) visiveis[0].focus();
      else if (primeiro) primeiro.focus();
    }
    function fechar(devolverFoco) {
      if (painel.hidden) return;
      painel.hidden = true;
      btnMenu.setAttribute('aria-expanded', 'false');
      btnMenu.setAttribute('data-label-pt', 'Abrir menu');
      btnMenu.setAttribute('data-label-en', 'Open menu');
      sincronizarRotulos();
      if (devolverFoco) btnMenu.focus();
    }

    btnMenu.addEventListener('click', function () { painel.hidden ? abrir() : fechar(true); });
    painel.addEventListener('click', function (ev) { if (ev.target.closest('a')) fechar(false); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !painel.hidden) fechar(true); });
    document.addEventListener('click', function (ev) {
      if (!painel.hidden && !painel.contains(ev.target) && !btnMenu.contains(ev.target)) fechar(false);
    });

    var espera;
    window.addEventListener('resize', function () { clearTimeout(espera); espera = setTimeout(arrumar, 60); });
    // Fontes e troca de idioma mudam a largura dos links: mede de novo.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(arrumar);
    new MutationObserver(function () { setTimeout(arrumar, 0); }).observe(html, { attributes: true, attributeFilter: ['lang'] });
    arrumar();
  }

  /* ── Barra lateral ─────────────────────────────────────────── */
  function iniciarRail() {
    var secoes = Array.prototype.slice.call(document.querySelectorAll('section[data-rail]'));
    if (!secoes.length) return;
    var nav = document.createElement('nav');
    nav.className = 'v1-rail';
    nav.setAttribute('data-label-pt', 'Seções da página');
    nav.setAttribute('data-label-en', 'Page sections');
    nav.setAttribute('aria-label', 'Seções da página');
    var ol = document.createElement('ol');
    var links = secoes.map(function (s) {
      var id = s.id;
      var pt = s.getAttribute('data-rail-pt'), en = s.getAttribute('data-rail-en') || pt;
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + id;
      var oculto = document.createElement('span');
      oculto.className = 'sr-only';
      oculto.setAttribute('data-pt', pt); oculto.setAttribute('data-en', en); oculto.textContent = pt;
      var aba = document.createElement('span');
      aba.className = 'aba' + (s.getAttribute('data-rail') === 'cases' ? ' clara' : '');
      aba.setAttribute('aria-hidden', 'true');
      aba.style.setProperty('--cor', 'var(--s-' + s.getAttribute('data-rail') + ')');
      var nome = document.createElement('span');
      nome.setAttribute('data-pt', pt); nome.setAttribute('data-en', en); nome.textContent = pt;
      aba.appendChild(nome);
      a.appendChild(oculto); a.appendChild(aba);
      li.appendChild(a); ol.appendChild(li);
      return a;
    });
    nav.appendChild(ol);
    document.body.appendChild(nav);

    function marcarAtual() {
      var atual = 0;
      for (var i = 0; i < secoes.length; i++) {
        if (secoes[i].getBoundingClientRect().top < window.innerHeight * 0.4) atual = i;
      }
      links.forEach(function (a, i) {
        if (i === atual) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', marcarAtual, { passive: true });
    marcarAtual();
  }

  /* ── Voltar ao topo ────────────────────────────────────────── */
  function iniciarVolta() {
    var btn = document.querySelector('.v1-topo-volta');
    if (!btn) return;
    var anel = btn.querySelector('.anel');
    var total = 150.8;
    function atualizar() {
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var prog = Math.min(1, window.scrollY / max);
      btn.classList.toggle('visivel', window.scrollY > window.innerHeight * 0.9);
      if (anel) anel.setAttribute('stroke-dashoffset', (total * (1 - prog)).toFixed(1));
    }
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: calmo() ? 'auto' : 'smooth' });
      var h1 = document.querySelector('h1');
      if (h1) { h1.setAttribute('tabindex', '-1'); try { h1.focus({ preventScroll: true }); } catch (e) { h1.focus(); } }
    });
    window.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar);
    atualizar();
  }

  document.addEventListener('DOMContentLoaded', function () {
    iniciarTopo();
    iniciarRail();
    iniciarVolta();
    sincronizarRotulos();
    new MutationObserver(sincronizarRotulos).observe(html, { attributes: true, attributeFilter: ['lang'] });
  });
})();
