/* V1 · Aurora no hero: cartão de papel com opções de rota.
   Lê assets/conversa.json (PT/EN, mesma fonte da Aurora V0) e usa a chave "v1"
   para os textos de interface. Isolado: não altera shared.js.

   Marcação esperada: #v1-aurora com
   - svg.aurora-rosto (role="img")
   - ul.aurora-opcoes (vazia; as opções são criadas aqui)
   - p.aurora-resposta (visual, aria-hidden) e p.aurora-anuncio (sr-only, aria-live):
     a digitação é só visual, o leitor de tela recebe a resposta inteira de uma vez
   - div.aurora-levar (aria-live) com .aurora-frase, .aurora-ir e .aurora-ficar */
(function () {
  var html = document.documentElement;
  var dados = null, escolha = null, timerDigitar = null, timerLevar = null;

  function idioma() {
    var l = 'pt';
    try { l = localStorage.getItem('ss_lang') || 'pt'; } catch (e) {}
    return l === 'en' ? 'en' : 'pt';
  }
  function calmo() { return html.classList.contains('calmo'); }
  function t() { return dados[idioma()]; }

  function alvoDoRamo(ramo) {
    var a = ramo && ramo.action;
    if (!a) return null;
    if (a.type === 'scroll') return a.target;
    if (a.then && a.then.type === 'scroll') return a.then.target;
    return null;
  }

  function iniciar(card) {
    var lista = card.querySelector('.aurora-opcoes');
    var resposta = card.querySelector('.aurora-resposta');
    var anuncio = card.querySelector('.aurora-anuncio');
    var levar = card.querySelector('.aurora-levar');
    var frase = levar.querySelector('.aurora-frase');
    var btnIr = levar.querySelector('.aurora-ir');
    var btnFicar = levar.querySelector('.aurora-ficar');
    var rosto = card.querySelector('.aurora-rosto');
    var titulo = card.querySelector('.aurora-titulo');

    function rotular() {
      var v = t().v1;
      titulo.textContent = v.titulo;
      lista.setAttribute('aria-label', v.opcoesRotulo);
      btnIr.textContent = v.levarAgora;
      btnFicar.textContent = v.ficar;
      rosto.setAttribute('aria-label', rosto.classList.contains('falando') ? v.avatarFalando : v.avatar);
    }

    function desenharOpcoes() {
      lista.innerHTML = '';
      t().rootQuickReplies.forEach(function (op) {
        var li = document.createElement('li');
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'aurora-opcao';
        b.setAttribute('aria-pressed', op.id === escolha ? 'true' : 'false');
        b.setAttribute('data-id', op.id);
        b.innerHTML = '<span class="caixa" aria-hidden="true"><svg viewBox="0 0 24 22" fill="none"><path d="M3 12c3 2 5 4 6 7 4-8 8-13 13-17"/></svg></span><span></span>';
        b.lastChild.textContent = op.label;
        b.addEventListener('click', function () { escolher(op.id); });
        li.appendChild(b);
        lista.appendChild(li);
      });
    }

    function falando(sim) {
      rosto.classList.toggle('falando', sim);
      rotular();
    }

    function irPara(alvo) {
      var el = document.querySelector(alvo);
      if (!el) return;
      var foco = el.querySelector('h2') || el;
      el.scrollIntoView({ behavior: calmo() ? 'auto' : 'smooth', block: 'start' });
      foco.setAttribute('tabindex', '-1');
      try { foco.focus({ preventScroll: true }); } catch (e) { foco.focus(); }
    }

    function mostrarLevar(id) {
      var ramo = t().branches[id];
      var alvo = alvoDoRamo(ramo);
      if (!alvo) { levar.hidden = true; return; }
      var destino = (t().v1.destinos || {})[id] || '';
      frase.textContent = t().v1.levar.replace('{destino}', destino);
      levar.hidden = false;
      clearTimeout(timerLevar);
      timerLevar = setTimeout(function () { irPara(alvo); }, 2600);
    }

    function escolher(id) {
      escolha = id;
      clearInterval(timerDigitar);
      clearTimeout(timerLevar);
      levar.hidden = true;
      lista.querySelectorAll('.aurora-opcao').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-id') === id ? 'true' : 'false');
      });
      var texto = t().branches[id].response;
      resposta.hidden = false;
      anuncio.textContent = texto;
      if (calmo()) {
        resposta.textContent = texto;
        mostrarLevar(id);
        return;
      }
      var n = 0;
      falando(true);
      resposta.textContent = '';
      timerDigitar = setInterval(function () {
        n = Math.min(n + 2, texto.length);
        resposta.textContent = texto.slice(0, n);
        if (n >= texto.length) {
          clearInterval(timerDigitar);
          falando(false);
          mostrarLevar(id);
        }
      }, 22);
    }

    btnIr.addEventListener('click', function () {
      clearTimeout(timerLevar);
      var alvo = alvoDoRamo(t().branches[escolha]);
      if (alvo) irPara(alvo);
    });
    btnFicar.addEventListener('click', function () {
      clearTimeout(timerLevar);
      levar.hidden = true;
    });

    // Troca de idioma: redesenha tudo no idioma novo, sem animar de novo.
    new MutationObserver(function () {
      clearInterval(timerDigitar);
      clearTimeout(timerLevar);
      falando(false);
      desenharOpcoes();
      rotular();
      if (escolha) {
        resposta.textContent = t().branches[escolha].response;
        anuncio.textContent = '';
        levar.hidden = true;
      }
    }).observe(html, { attributes: true, attributeFilter: ['lang'] });

    desenharOpcoes();
    rotular();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var card = document.getElementById('v1-aurora');
    if (!card) return;
    fetch('assets/conversa.json')
      .then(function (r) { return r.json(); })
      .then(function (d) { dados = d; iniciar(card); })
      .catch(function () { /* Sem a conversa, o cartão mostra só a saudação e os botões do hero. */ });
  });
})();
