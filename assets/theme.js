(function () {
  const KEY = 'sb_theme';
  const BTN_ID = 'theme-toggle-btn';
  const html = document.documentElement;

  // V0: botão de texto (☾/☀), id theme-toggle-btn.
  // V1: qualquer botão com [data-theme-toggle]. Os ícones de lua e sol vivem no
  // próprio HTML (classes .so-dia/.so-noite em assets/v1.css), então este script
  // só troca estado e rótulos, nunca o conteúdo do botão.
  const LABELS = {
    v0: { dark: ['Ativar modo claro', 'Enable light mode'], light: ['Ativar modo escuro', 'Enable dark mode'] },
    v1: { dark: ['Mudar para o modo dia', 'Switch to day mode'], light: ['Mudar para o modo noite', 'Switch to night mode'] }
  };

  function lang() {
    let l = 'pt';
    try { l = localStorage.getItem('ss_lang') || 'pt'; } catch (e) {}
    return l === 'en' ? 1 : 0;
  }

  function rotular(btn, isDark, tipo) {
    const par = LABELS[tipo][isDark ? 'dark' : 'light'];
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    btn.setAttribute('data-label-pt', par[0]);
    btn.setAttribute('data-label-en', par[1]);
    btn.setAttribute('aria-label', par[lang()]);
    if (tipo === 'v1') btn.setAttribute('title', par[lang()]);
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    html.classList.toggle('dark-mode', isDark);
    html.classList.toggle('light-mode', !isDark);
    const btn = document.getElementById(BTN_ID);
    if (btn && !btn.hasAttribute('data-theme-toggle')) {
      btn.textContent = isDark ? '☀' : '☾';
      rotular(btn, isDark, 'v0');
    }
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) { rotular(b, isDark, 'v1'); });
  }

  function toggle() {
    const next = html.classList.contains('dark-mode') ? 'light' : 'dark';
    try { localStorage.setItem(KEY, next); } catch (e) {}
    applyTheme(next);
  }

  // Aplica o tema salvo antes do primeiro desenho, para não piscar.
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  html.classList.toggle('dark-mode', saved === 'dark');
  html.classList.toggle('light-mode', saved !== 'dark');

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(saved === 'dark' ? 'dark' : 'light');
    const btn = document.getElementById(BTN_ID);
    if (btn && !btn.hasAttribute('data-theme-toggle')) btn.addEventListener('click', toggle);
    document.addEventListener('click', function (ev) {
      const alvo = ev.target.closest ? ev.target.closest('[data-theme-toggle]') : null;
      if (alvo) toggle();
      if (ev.target.closest && ev.target.closest('.lang-btn')) {
        setTimeout(function () { applyTheme(html.classList.contains('dark-mode') ? 'dark' : 'light'); }, 0);
      }
    });
  });
})();
