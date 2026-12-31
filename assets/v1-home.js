/* V1 · Comportamentos da home. Isolado: não altera shared.js.
   Carregar antes de shared.js (os elementos criados aqui recebem a tradução
   no applyLang inicial).
   - Cartas de tarô
   - Processo: cartão fixo que avança as etapas com a rolagem (a partir de 900px)
   - Na prática: alternar entre antes e depois
   - Notas: últimos textos do Substack (modelo vitrine, nunca o post completo)
   - Faixa que viaja: listra de 5 cores que pousa ao lado de cada título
   - Céu: grão de papel e pontinhos de estrela ao fundo */
(function () {
  var html = document.documentElement;
  function idioma() {
    var l = 'pt';
    try { l = localStorage.getItem('ss_lang') || 'pt'; } catch (e) {}
    return l === 'en' ? 'en' : 'pt';
  }
  function calmo() { return html.classList.contains('calmo'); }
  function aoTrocarIdioma(fn) {
    new MutationObserver(fn).observe(html, { attributes: true, attributeFilter: ['lang'] });
  }

  /* ── Cartas de tarô ─────────────────────────────────────────── */
  // O texto da curiosidade vem do verso da carta (campo index.tarot.N.texto do Decap).
  function rotularCarta(b) {
    var l = idioma();
    var nome = b.getAttribute('data-carta-' + l);
    var virada = b.getAttribute('aria-pressed') === 'true';
    var verso = b.querySelector('.verso .texto');
    var texto = verso ? (verso.getAttribute('data-' + l) || verso.textContent) : '';
    var rotulo = l === 'en'
      ? 'Card ' + nome + (virada ? ': ' + texto : ', flip to read the fun fact')
      : 'Carta ' + nome + (virada ? ': ' + texto : ', virar para ler a curiosidade');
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
    aoTrocarIdioma(function () { cartas.forEach(rotularCarta); });
  }

  /* ── Processo ───────────────────────────────────────────────── */
  function iniciarProcesso() {
    var sec = document.getElementById('processo');
    if (!sec) return;
    var fixo = sec.querySelector('.v1-processo-fixo');
    var botoes = Array.prototype.slice.call(sec.querySelectorAll('.v1-etapa'));
    var conteudos = Array.prototype.slice.call(sec.querySelectorAll('.v1-etapa-conteudo'));
    var num = sec.querySelector('.v1-etapa-cartao .num');
    var feito = sec.querySelector('.trilho-feito');
    var ant = sec.querySelector('.seta-ant'), prox = sec.querySelector('.seta-prox');
    var atual = 0;
    var porRolagem = false;

    function mostrar(i) {
      atual = Math.max(0, Math.min(botoes.length - 1, i));
      botoes.forEach(function (b, j) {
        if (j === atual) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
        b.classList.toggle('feita', j <= atual);
      });
      conteudos.forEach(function (c, j) { c.hidden = j !== atual; });
      num.textContent = '0' + (atual + 1);
      feito.style.width = 'calc(' + (atual / 3 * 75).toFixed(2) + '% + 16px)';
      ant.disabled = atual === 0;
      prox.disabled = atual === botoes.length - 1;
    }

    // Botão leva a rolagem até a etapa (a partir de 900px), para a rolagem não desfazer a escolha.
    function irPara(i) {
      if (window.innerWidth >= 900) {
        var total = sec.offsetHeight - fixo.offsetHeight;
        var topo = sec.getBoundingClientRect().top + window.scrollY;
        porRolagem = true;
        window.scrollTo({ top: topo + total * (i + 0.5) / 4 - parseFloat(getComputedStyle(fixo).top || 0), behavior: calmo() ? 'auto' : 'smooth' });
        setTimeout(function () { porRolagem = false; }, calmo() ? 0 : 700);
      }
      mostrar(i);
    }
    botoes.forEach(function (b, j) { b.addEventListener('click', function () { irPara(j); }); });
    ant.addEventListener('click', function () { irPara(atual - 1); });
    prox.addEventListener('click', function () { irPara(atual + 1); });

    // O cartão só "prende" quando cabe inteiro na tela; se for mais alto, sobe o topo.
    function ajustarTopo() {
      if (window.innerWidth < 900) { fixo.style.top = ''; return; }
      var h = fixo.offsetHeight, vh = window.innerHeight;
      fixo.style.top = (h + 70 + 16 > vh ? Math.round(vh - h - 16) : 70) + 'px';
    }
    function aoRolar() {
      if (window.innerWidth < 900 || porRolagem) return;
      var r = sec.getBoundingClientRect();
      var topo = parseFloat(fixo.style.top) || 70;
      var andou = topo - r.top;
      var total = sec.offsetHeight - fixo.offsetHeight;
      if (total <= 0) return;
      var p = Math.max(0, Math.min(0.999, andou / total));
      var i = Math.floor(p * 4);
      if (i !== atual) mostrar(i);
    }
    window.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('resize', function () { ajustarTopo(); aoRolar(); });
    ajustarTopo();
    mostrar(0);
  }

  /* ── Na prática: antes e depois ─────────────────────────────── */
  function iniciarPratica() {
    var sec = document.getElementById('pratica');
    if (!sec) return;
    var radios = Array.prototype.slice.call(sec.querySelectorAll('.v1-alternar [role="radio"]'));
    var resultado = sec.querySelector('.v1-resultado');
    function escolher(versao, focar) {
      radios.forEach(function (r) {
        var sim = r.getAttribute('data-versao') === versao;
        r.setAttribute('aria-checked', sim ? 'true' : 'false');
        r.tabIndex = sim ? 0 : -1;
        if (sim && focar) r.focus();
      });
      sec.querySelectorAll('.v1-conversa [data-versao]').forEach(function (el) {
        el.hidden = el.getAttribute('data-versao') !== versao;
      });
      resultado.classList.toggle('depois', versao === 'depois');
      resultado.querySelectorAll('.valor').forEach(function (v) { v.textContent = v.getAttribute('data-' + versao); });
    }
    radios.forEach(function (r, i) {
      r.addEventListener('click', function () { escolher(r.getAttribute('data-versao'), false); });
      r.addEventListener('keydown', function (ev) {
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(ev.key) < 0) return;
        ev.preventDefault();
        var outro = radios[(i + 1) % radios.length];
        escolher(outro.getAttribute('data-versao'), true);
      });
    });
  }

  /* ── Notas do Substack ──────────────────────────────────────── */
  function iniciarNotas() {
    var lista = document.getElementById('v1-notas');
    if (!lista) return;
    var vazio = document.getElementById('v1-notas-vazio');
    var status = document.getElementById('v1-notas-status');
    var posts = [];
    function data(pub) {
      var d = new Date(pub);
      if (!pub || isNaN(d.getTime())) return '';
      try { return new Intl.DateTimeFormat(idioma() === 'en' ? 'en-US' : 'pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }).format(d); } catch (e) { return ''; }
    }
    function desenhar() {
      lista.innerHTML = '';
      posts.slice(0, 3).forEach(function (p) {
        var li = document.createElement('li');
        li.className = 'v1-papel v1-nota';
        var capa = document.createElement('div');
        capa.className = 'capa';
        if (p.image) { var img = document.createElement('img'); img.src = p.image; img.alt = ''; img.loading = 'lazy'; capa.appendChild(img); }
        var d = document.createElement('p'); d.className = 'data'; d.textContent = data(p.pubDate);
        var h = document.createElement('h3');
        var a = document.createElement('a'); a.href = p.link; a.target = '_blank'; a.rel = 'noopener'; a.textContent = p.title;
        a.setAttribute('lang', 'pt-BR');
        h.appendChild(a);
        var r = document.createElement('p'); r.className = 'resumo'; r.textContent = p.description || '';
        li.appendChild(capa); li.appendChild(d); li.appendChild(h); li.appendChild(r);
        lista.appendChild(li);
      });
    }
    function semPosts() {
      lista.hidden = true;
      vazio.hidden = false;
    }
    fetch('/.netlify/functions/substack-feed')
      .then(function (r) { return r.json(); })
      .then(function (dados) {
        if (!dados || dados.error || !Array.isArray(dados.posts) || !dados.posts.length) { semPosts(); return; }
        posts = dados.posts;
        desenhar();
        lista.hidden = false;
        status.textContent = idioma() === 'en' ? 'Latest notes loaded.' : 'Últimas notas carregadas.';
      })
      .catch(semPosts);
    aoTrocarIdioma(function () { if (posts.length) desenhar(); });
  }

  /* ── Céu: pontinhos de estrela ──────────────────────────────── */
  function iniciarCeu() {
    var ceu = document.createElement('div');
    ceu.className = 'v1-pontos';
    ceu.setAttribute('aria-hidden', 'true');
    var semente = 5;
    function rnd() { semente = (semente * 9301 + 49297) % 233280; return semente / 233280; }
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 180; i++) {
      var s = document.createElement('span');
      var t = rnd() > 0.85 ? 3 : 2;
      s.style.left = (rnd() * 100).toFixed(2) + '%';
      s.style.top = (rnd() * 100).toFixed(2) + '%';
      s.style.width = s.style.height = t + 'px';
      s.style.setProperty('--o', (0.12 + rnd() * 0.5).toFixed(2));
      frag.appendChild(s);
    }
    ceu.appendChild(frag);
    document.body.insertBefore(ceu, document.body.firstChild);
  }

  /* ── Faixa que viaja ────────────────────────────────────────── */
  /* Cada seção tem um ponto de pouso ao lado do título, alternando os lados.
     Entre duas seções, a faixa sai por um lado e entra pelo outro, deitada.
     Com "Menos movimento", ela fica parada no pouso de cada seção. */
  function iniciarFaixa() {
    var raiz = document.querySelector('.v1-home');
    if (!raiz) return;
    var cores = ['#2E8B8B', '#6BAF5A', '#E2B33C', '#E07A2E', '#C2412D'];
    var faixa = document.createElement('div');
    faixa.className = 'v1-faixa';
    faixa.setAttribute('aria-hidden', 'true');
    var gotas = cores.map(function (c) { var s = document.createElement('span'); s.style.background = c; faixa.appendChild(s); return s; });
    raiz.appendChild(faixa);
    var ancoras = [];

    function medidas() {
      var vw = window.innerWidth, largo = vw >= 1000;
      return {
        fora: largo ? 92 : (vw < 600 ? 25 : 42),
        w: largo ? 44 : (vw < 600 ? 21 : 30),
        h: largo ? 34 : (vw < 600 ? 46 : 56),
        iniFora: largo ? 120 : (vw < 600 ? 25 : 42),
        iniW: largo ? 64 : (vw < 600 ? 21 : 30),
        iniH: largo ? 540 : 320,
        dy: vw < 600 ? -28 : 0,
        largo: largo, vw: vw
      };
    }

    function medir() {
      var m = medidas();
      var b = raiz.getBoundingClientRect();
      var secoes = Array.prototype.slice.call(raiz.querySelectorAll(':scope > section[data-rail]'))
        .filter(function (s) { return s.offsetParent !== null; });
      secoes.sort(function (a, c) { return a.getBoundingClientRect().top - c.getBoundingClientRect().top; });
      ancoras = secoes.map(function (s, i) {
        var r = s.getBoundingClientRect();
        var lado = i % 2 === 0 ? 'r' : 'l';
        if (s.id === 'inicio') {
          return { lado: 'r', x: r.right - b.left + m.iniFora - m.iniW, y: r.top - b.top + 70, w: m.iniW, h: m.iniH };
        }
        var h2 = s.querySelector('h2');
        var y = (h2 ? h2.getBoundingClientRect().top : r.top + 94) - b.top + m.dy;
        if (m.vw >= 600) y += 4;
        var x = lado === 'l' ? r.left - b.left - m.fora : r.right - b.left + m.fora - m.w;
        return { lado: lado, x: x, y: y, w: m.w, h: m.h };
      });
      return m;
    }

    var m = medir();
    function desenhar() {
      var A = ancoras;
      if (!A.length) return;
      var W = raiz.clientWidth;
      var linha = -raiz.getBoundingClientRect().top + window.innerHeight * 0.45;
      var i = 0;
      while (i < A.length - 1 && A[i + 1].y <= linha) i++;
      var a = A[i], z = A[Math.min(i + 1, A.length - 1)];
      var p = z === a ? 0 : (linha - a.y) / Math.max(1, z.y - a.y);
      p = Math.max(0, Math.min(1, p));
      var q = Math.max(0, Math.min(1, (p - 0.55) / 0.4));
      if (calmo()) q = 0;
      function L(u, v, k) { return u + (v - u) * k; }
      var sai = a.lado === 'r' ? 1 : -1;
      var larg = Math.min(280, W * 0.6), alt = W < 600 ? 30 : 46;
      var f;
      if (q <= 0) f = { x: a.x, y: a.y, w: a.w, h: a.h, o: 'v' };
      else if (q >= 1) f = { x: z.x, y: z.y, w: z.w, h: z.h, o: 'v' };
      else if (q < 0.5) {
        var k = Math.pow(q / 0.5, 1.5);
        var foraX = sai > 0 ? W + 60 : -larg - 60;
        f = { x: L(a.x, foraX, k), y: L(a.y, z.y, q), w: L(a.w, larg, Math.min(1, k * 1.6)), h: L(a.h, alt, Math.min(1, k * 1.6)), o: k > 0.12 ? 'h' : 'v' };
      } else {
        var t = (q - 0.5) / 0.5;
        var k2 = 1 - Math.pow(1 - t, 1.8);
        var entra = sai > 0 ? -larg - 60 : W + 60;
        var fim = Math.max(0, (k2 - 0.6) / 0.4);
        f = { x: L(entra, z.x, k2), y: L(a.y, z.y, q), w: L(larg, z.w, fim), h: L(alt, z.h, fim), o: k2 < 0.88 ? 'h' : 'v' };
      }
      // Enquanto atravessa a área de texto, a faixa fica quase transparente: nada invade nada.
      var esq = A.filter(function (n) { return n.lado === 'l'; }).map(function (n) { return n.x + n.w; });
      var dir = A.filter(function (n) { return n.lado === 'r'; }).map(function (n) { return n.x; });
      var bordaE = esq.length ? Math.min.apply(null, esq) + 16 : 0;
      var bordaD = dir.length ? Math.min.apply(null, dir) - 16 : W;
      var sobre = Math.max(0, Math.min(f.x + f.w, bordaD) - Math.max(f.x, bordaE));
      var op = q > 0 && q < 1 ? 1 - 0.88 * Math.min(1, sobre / 60) : 1;
      var horiz = f.o === 'h';
      var derrete = calmo() ? 0 : Math.sin(Math.PI * q);
      var grande = f.w > 56 && !horiz;
      faixa.style.transform = 'translate(' + f.x.toFixed(1) + 'px,' + f.y.toFixed(1) + 'px)';
      faixa.style.width = f.w.toFixed(1) + 'px';
      faixa.style.height = f.h.toFixed(1) + 'px';
      faixa.style.flexDirection = horiz ? 'column' : 'row';
      faixa.style.gap = !m.largo ? (horiz ? '3px' : '1.5px') : (grande ? '6px' : (horiz ? '4px' : '3px'));
      faixa.style.opacity = op.toFixed(2);
      gotas.forEach(function (g, j) {
        g.style.width = horiz ? (100 - Math.round(derrete * j * 13)) + '%' : 'auto';
        g.style.height = horiz ? 'auto' : '100%';
        g.style.alignSelf = horiz ? (sai > 0 ? 'flex-end' : 'flex-start') : 'flex-start';
        g.style.transform = horiz ? 'translateY(' + Math.round(derrete * Math.sin(j * 1.7) * 6) + 'px)' : 'none';
        g.style.borderRadius = derrete > 0.05 ? '999px' : '1px';
      });
    }
    var raf = 0;
    function agendar() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; desenhar(); }); }
    window.addEventListener('scroll', agendar, { passive: true });
    window.addEventListener('resize', function () { m = medir(); agendar(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { m = medir(); desenhar(); });
    window.addEventListener('load', function () { m = medir(); desenhar(); });
    aoTrocarIdioma(function () { setTimeout(function () { m = medir(); desenhar(); }, 0); });
    document.addEventListener('v1:calmo', agendar);
    desenhar();
  }

  document.addEventListener('DOMContentLoaded', function () {
    iniciarCeu();
    iniciarTarot();
    iniciarProcesso();
    iniciarPratica();
    iniciarNotas();
    iniciarFaixa();
  });
})();
