# PRESERVAR.md: inventário do que existe e não pode regredir

O portfólio passou por um **redesign em 2027** (conceito "Caderno de bordo", estudado
no Claude Design entre novembro e dezembro de 2026). Este documento tem duas versões:

- **V1, atual:** o portfólio depois do redesign. É a referência para qualquer trabalho novo.
- **V0, histórico:** o portfólio até a v5. Fica no fim do documento, sem alterações.

Qualquer feature nova se adapta à V1, nunca o contrário. Um item só sai da V1 em um
novo redesign aprovado pela Samantha, e nesse caso a V1 vira histórico.

> Status de implementação: a V1 está sendo construída no branch
> `samantha-barreto-portfolio-v6`. Cada item marcado **[a implementar]** passa para
> **[no ar]** quando a etapa correspondente for aprovada.

---

# V1: redesign 2027 (atual)

## V1.1 O que mudou em relação à V0

| Item da V0 | Situação na V1 |
|------------|----------------|
| Sistema bilíngue (`shared.js`, `data-pt`/`data-en`) | **Mantido**, sem nenhuma alteração |
| Skip link, `.sr-only`, foco visível, `aria-*`, `alt` bilíngue | **Mantido** e ampliado para AAA |
| `prefers-reduced-motion` | **Mantido**, somado ao botão "Menos movimento" |
| Tema claro/escuro por toggle manual, sem `prefers-color-scheme` | **Mantido**, com os modos "dia" e "noite" |
| Paleta azul-petróleo e verde-petróleo (§ V0.5) | **Substituída** pela paleta noite e dia (§ V1.2) |
| Tipografia Spectral + Hanken Grotesk + Caveat | **Substituída** por Young Serif + Fraunces (§ V1.3) |
| Nav com `.nav-center` e menu hambúrguer abaixo de 900px | **Substituído** pelo cabeçalho que só usa menu para o que não cabe (§ V1.4) |
| Botão "Voltar ao topo" (§ V0.1.5) | **Substituído** pelo selo com anel de progresso (§ V1.4) |
| Scroll reveal `.fade` | **Mantido** nas páginas internas; na home convive com a faixa de cor |
| Contador animado (§ V0.1.4) | **Mantido** onde houver números em destaque |
| Carrossel "Na prática" (§ V0.1.7) | **Substituído** pelo Processo com rolagem e pela seção "Na prática" com antes e depois |
| Chips do hero (§ V0.1.8) | **Substituídos** pelo cartão da Aurora com opções de rota |
| Badge "live" piscando (§ V0.1.6) | **Substituído** por selo de status fixo, sem piscar |
| Páginas de case em `/cases/`, acervo em `cases/index.html` | **Mantidas**, com as mesmas URLs |
| Ocultar iframes e imagens animadas até 1024px com `.desktop-note` | **Mantido** |
| Breakpoints 480/600/768/900 | **Mantidos** como obrigatórios, mais 1024px (§ V1.6) |

## V1.2 Paleta e tokens [em revisão]

Dois modos, trocados só pelo botão do cabeçalho. O site abre no **modo dia**.

| Token | Modo noite | Modo dia | Uso |
|-------|-----------|----------|-----|
| `bg` | #121A2B | #F2EDE4 | Fundo da página |
| `ink` | #F1EBDD | #1B1730 | Texto principal |
| `sec` | #C9C3B6 | #3F3A54 | Texto secundário |
| `acento` | #8EE3C8 | #4E2A75 | Destaques de texto |
| `linha` | #E2BE63 | #8A6A1C | Ícones e traços. **No modo dia, nunca em texto** (4,33:1) |
| `botao` / `botaoTxt` | #E2BE63 / #121A2B | #4E2A75 / #F2EDE4 | Botão principal |
| `papel` | #F4EEE1 | #FFFDF8 | Cartões (cases, freelas, depoimentos, Aurora) |
| `inkPapel` | #2A2622 | #2A2622 | Texto sobre papel |
| `secPapel` | #4F4840 | #4F4840 | Texto secundário sobre papel |
| `acentoPapel` | #0A5240 | #0A5240 | Destaque sobre papel |

Cores das listras e da barra lateral, uma por seção, na ordem da página:
#2E8B8B, #6BAF5A, #E2B33C, #E07A2E, #C2412D, #7FB8A4, #D9739A, #9B82D6, #4C7BD9, #46A6C9, #E2BE63.
Texto nas abas da barra lateral: #0E1320, exceto na aba vermelha (#C2412D), que usa branco.

Cantos orgânicos dos cartões: `border-radius: 38px 18px 42px 16px / 28px 36px 22px 40px`.

## V1.3 Tipografia [em revisão]

- **Títulos:** Young Serif (Google Fonts, OFL). É provisória: será trocada pela fonte
  própria da Samantha, feita a partir da letra dela.
- **Texto:** Fraunces com `'SOFT' 50, 'WONK' 0`, peso 350, 20px no corpo.
- Títulos de seção: `clamp(40px, 5vw, 64px)`. Nome no hero: `clamp(52px, 11vw, 140px)`.

## V1.4 Navegação e controles [em revisão]

- **Cabeçalho:** nome à esquerda, seções no centro, controles à direita. As seções
  ficam visíveis enquanto couberem. Só o que não cabe vai para o menu, e quando
  tudo cabe não existe menu.
- **Links do cabeçalho:** Sobre, Cases, Freelas, Processo, Notas, Contato
  (no celular, Processo sai e Notas abre o Substack).
- **Controles:** Menos movimento (ondas/retas), modo noite e dia (lua/sol), pílula
  PT|EN com bandeiras redondas (Brasil e Estados Unidos). Todos com 44px, `aria-pressed`
  e `aria-label`. A pílula é um `role="group"` chamado "Idioma do site".
- **Menu:** painel com a faixa de 5 cores no topo, links em Young Serif 28px, fecha com Esc.
- **Ícones:** sempre do conjunto de traço aprovado no Design System
  (viewBox 32, traço 1,6, pontas arredondadas, cor `linha`).
- **Barra lateral (telas a partir de 1000px):** abas coloridas por seção. No hover ou foco,
  a aba abre como marcador de página com o nome dentro da cor. O nome também existe
  sempre em texto oculto para leitor de tela.
- **Voltar ao topo:** círculo de 56px em `papel`, com anel de progresso laranja,
  seta do conjunto de ícones e estrela #C2412D. Aparece depois de 90% da primeira tela.
  Com "Menos movimento", a volta é instantânea.
- **Faixa que viaja:** listra de cores que acompanha a rolagem e pousa ao lado de cada
  título, alternando os lados. Também no celular. Fica sempre fora da área de texto.

## V1.5 Home [em revisão]

Ordem a partir de 600px: Início, Trajetória, Princípios, Sobre, Cases, Freelas, Processo,
Na prática, Depoimentos, Notas, Contato.

- **Início:** nome, subtítulo, planeta, foto saindo da polaroid, disco de vinil, Aurora.
- **Cases:** 4 cases âncora (05, 06, 01, 10) e link para o acervo completo.
- **Freelas:** 4 cartões com faixa de 3 cores da paleta do cliente, tipo de serviço,
  tipo de negócio (sem nome), período, título, descrição, 2 números e selo de status.
  Abertura sobre a Aurevo.
- **Processo:** cartão fixo com 4 etapas; a rolagem só avança quando o cartão inteiro
  está visível. Abaixo de 900px, sem posição fixa.
- **Notas:** cards do Substack no modelo vitrine (nunca o post completo).

**Home essencial abaixo de 600px** (decisão de design, ver regra 11 do `CLAUDE.md`):
Início, Cases, Freelas, Sobre (resumo), 1 depoimento com "Ler mais depoimentos" e Contato.
Cartões mostram título e 1 número; descrições e tags ficam para as páginas internas.

### Pendências das páginas internas antes do merge na `main`
- Notas: o aviso de "sem notas" (`interface.json` › notas › empty) ainda começa com "[SA: preencher]".
- Case 06: a página ainda diz "Em piloto"; o card da home e o acervo já dizem que as skills foram liberadas.

### Pendências da home antes do merge na `main`
- Ferramentas: os discos mostram "[logo]" no lugar do logo de cada ferramenta.
- "Ler mais depoimentos" (celular) aponta para `sobre.html#depoimentos`, que nasce na etapa 6.
- Notas: os cards só aparecem com a Netlify Function no ar; sem posts, aparece o aviso de espera.

## V1.6 Breakpoints

| Largura | O que muda |
|---------|-----------|
| 480px | Nome do cabeçalho vira "Samantha"; botões em largura total |
| 600px | Abaixo daqui, home essencial |
| 768px | Alvos de toque dos cases e da navegação entre cases |
| 900px | Processo sem posição fixa; grids em 1 coluna |
| 1000px | A partir daqui, barra lateral visível |
| 1024px | Até aqui, iframes e imagens animadas viram `.desktop-note` |

## V1.7 Acessibilidade (além da V0)

- Contraste AAA em todo texto: 7:1, ou 4,5:1 para texto a partir de 24px.
- Pares medidos: noite `ink/bg` 14,6:1, `sec/bg` 9,9:1, `acento/bg` 11,6:1;
  dia `ink/bg` 14,9:1, `sec/bg` 9,3:1, `acento/bg` 9,4:1; papel `inkPapel` 13:1,
  `secPapel` 7,8:1, `acentoPapel` 7,9:1.
- Abas da barra lateral (texto de 24px): todas acima de 4,5:1.
- Nada invade nada: faixas, planetas e enfeites nunca ficam sobre texto.


## V1.8 Arquivos da V1

- `assets/v1.css`: tokens noite e dia, tipografia, papel, botões, ícones, foco, "Menos movimento".
  Carregado só pelas páginas já migradas (elas levam a classe `v1` no `<html>`).
- `assets/movimento.js`: botão "Menos movimento" (`[data-calmo-toggle]`), chave `sb_calmo`,
  classe `html.calmo`. Sem escolha gravada, segue `prefers-reduced-motion`.
- `assets/theme.js`: continua controlando o tema (chave `sb_theme`). Agora também atende
  botões V1 com `[data-theme-toggle]`, cujos ícones de lua e sol ficam no HTML
  (`.so-dia` / `.so-noite`). O botão V0 (`#theme-toggle-btn`, ☾/☀) segue funcionando igual.
- `assets/v1-nav.js`: cabeçalho (mede o espaço real e manda para o menu só o que não cabe:
  primeiro o "Menos movimento", depois os links do último para o primeiro), menu com Esc e
  clique fora, barra lateral gerada a partir de `section[data-rail]`, voltar ao topo com anel
  de progresso e rótulos bilíngues via `data-label-pt`/`data-label-en`. Carregar **antes** de `shared.js`.
- Até 360px, a pílula PT|EN esconde as bandeiras e mantém o texto, para o cabeçalho caber.
- `assets/shared.css` e `assets/shared.js`: intocados. As páginas V0 seguem neles até serem refeitas.
- `assets/v1-home.css` e `assets/v1-home.js`: seções da home e comportamentos (cartas de tarô; nas
  próximas partes, processo, antes e depois e a faixa que viaja).
- `assets/v1-aurora.js`: Aurora em cartão de papel no hero. Lê `assets/conversa.json` (mesma fonte da
  Aurora V0) e a chave nova `v1` de cada idioma para os textos de interface. A digitação é só visual;
  o leitor de tela recebe a resposta inteira de uma vez.
- `assets/images/foto-hero.jpg`: recorte de `assets/foto.jpg` em 4:5, sem o logo da empresa ao fundo.
- `index.html` (V1): mantém todos os `data-field` do Decap que continuam existindo (SEO, hero.greet,
  timeline, interface.nav, rodapé). `index.hero.roles` deixou de aparecer: os chips foram substituídos
  pela Aurora. `interface.nav.freelas` é novo.
- `assets/v1-sobre.css`: página Sobre V1 (experiência sem ligar case a empresa, habilidades, fora do
  trabalho, formação, certificados, causas, todos os depoimentos em `#depoimentos`).
- `assets/v1-case.css`: "pele" V1 das 10 páginas de case, do acervo e de Notas. A estrutura e o conteúdo
  da V0 (com os campos do Decap) continuam; os tokens da V0 apontam para a paleta V1. As navs dessas
  páginas voltam ao fluxo normal (a V0 fixava todo `<nav>`). `menu.js` não é mais carregado nas páginas V1.
- Bloco `<style>` "V1: ajustes de contraste AAA" no `<head>` de alguns cases, do acervo e de Notas: cores
  fixas da V0 escurecidas até 7:1, geradas por checagem automática. Mantém a variação de cor de cada tom.
- Decap (`admin/config.yml`), campos novos na Home: **Cartas de tarô** (`index.tarot`, 3 itens) e
  **Freelas** (`index.freelas`: rótulo, título, abertura e 4 cartões). No menu: `interface.nav.freelas`.
  As métricas dos cards 06 e 10 usam o campo Métricas que os cases já tinham. Sem esses campos no
  `config.yml`, o Decap apagaria o conteúdo ao salvar a Home: não remover.
- `estilo-v1.html`: página interna de validação da base visual. **Sai antes do merge na `main`.**


---

# V0: estado antes do redesign (histórico, até dezembro de 2026)

Tudo abaixo descreve o portfólio até a v5. Fica como referência: o que estiver marcado como "mantido" na V1 continua valendo; o resto foi substituído.

Documento de auditoria do estado atual do portfólio antes da evolução 2026.
Qualquer feature nova deve se adaptar ao que está descrito aqui — nunca o contrário.

---

## V0.1. Animações

### V0.1.1 Scroll reveal ("fade")
- Classe: `.fade` (definida em [assets/shared.css:251-256](assets/shared.css))
- Estado inicial: `opacity: 0; transform: translateY(20px)`
- Estado visível: `.fade.visible` → `opacity: 1; transform: none`
- Transição: `0.65s var(--ease-out)` em `opacity` e `transform`
- Ativada via `IntersectionObserver` em `initFadeIn()` ([assets/shared.js](assets/shared.js))
  - threshold `0.08`, rootMargin `0px 0px -32px 0px`
  - suporta `data-delay` (ms) por elemento para escalonar entradas
- Usada em praticamente todas as seções de `index.html` e `sobre.html`

### V0.1.2 Hover / transições de interface
- `.btn-primary:hover` → muda cor de fundo, `translateY(-2px)`, sombra ([assets/shared.css:213](assets/shared.css))
- `.btn-outline:hover`, `.btn-ghost:hover` → mudança de background/cor
- `.case-card:hover` → `translateY(-4px)` + `box-shadow: var(--shadow-md)` ([assets/shared.css:310-313](assets/shared.css))
- `.nav-center a:hover`, `footer a:hover`, `.back-link:hover` → mudança de cor (`color 0.2s`)
- `.carousel-btn:hover` → background translúcido
- `.back-to-top:hover` → `translateY(-2px)` + mudança de cor

### V0.1.3 Nav scroll state
- `initNav()` ([assets/shared.js](assets/shared.js)) escuta `scroll` e alterna classe `.scrolled` em `nav` quando `window.scrollY > 40`
- `.scrolled` aplica fundo branco translúcido + blur + sombra ([assets/shared.css:122-126](assets/shared.css))
- Variante `nav.nav-dark` para hero escuro: cores claras que invertem ao scrollar ([assets/shared.css:127-141](assets/shared.css))
- Em `index.html`, um `IntersectionObserver` adicional alterna `.nav-on-dark` em `#main-nav` com base na visibilidade do `.hero`

### V0.1.4 Contador animado
- `animateCounter()` / `initCounters()` ([assets/shared.js](assets/shared.js))
- Anima elementos `[data-target]` de 0 até o valor, com easing cúbico (`1600ms`), suporta `data-prefix` e `data-suffix`
- Disparado via `IntersectionObserver` (threshold `0.5`), uma única vez (`dataset.counted`)

### V0.1.5 Botão "Voltar ao topo"
- Criado dinamicamente em `initBackToTop()` ([assets/shared.js](assets/shared.js)), injetado no `<body>`
- Classe `.back-to-top`, fica `.visible` quando `window.scrollY > 300` ([assets/shared.css:462-474](assets/shared.css))
- Transições de `opacity`, `transform`, `visibility`, `background`

### V0.1.6 Badge "live" piscando
- `.badge-live-dot` com `animation: blink 1.6s ease-in-out infinite` ([assets/shared.css:293-299](assets/shared.css))

### V0.1.7 Slider/carrossel interativo "Na prática" (index.html)
- Localização: seção `#processo`, bloco `.process-carousel` (`index.html` por volta da linha 1200)
- Markup: `.carousel-eyebrow`, `.carousel-slides` > `.carousel-slide` (4 slides, ids `cs1`-`cs4`), `.carousel-controls` com `.carousel-dots` (`.cdot`) e `.carousel-btns` (`#cprev`/`#cnext`)
- CSS: `.carousel-slide { display: none }`, `.carousel-slide.active { display: block; animation: slideIn 0.35s ease }` ([assets/shared.css ou bloco `<style>` de index.html, linhas ~673-820])
- JS (inline em `index.html`, final do arquivo):
  - `goSlide(n)` — troca slide ativo, atualiza `.cdot` (incl. `aria-selected`) e habilita/desabilita `#cprev`/`#cnext`
  - `navSlide(d)` — navega `±1` slide com clamp
  - Navegação por teclado: `ArrowLeft`/`ArrowRight` quando o foco está dentro de `.process-carousel`
- Acessibilidade do carrossel: `role="region"` + `aria-label`, dots com `role="tab"`/`aria-selected`, `aria-controls` apontando para o id do slide, `aria-label="Slide X de 4"` nos números, textos `sr-only` descrevendo cada slide

### V0.1.8 "Chips" do hero (papéis/roles)
- Localização: `.hero-roles` em `index.html` (seção `.hero-left`)
- Markup: `<span class="hero-role">` (alguns com classe extra `hi`), cada um com `data-pt`/`data-en`
- Estilo visual de "chip"/pill — verificar regras `.hero-role` no bloco `<style>` de `index.html` antes de alterar
- Estes spans também participam do sistema bilíngue (data-pt/data-en)

---

## V0.2. Acessibilidade

- **Skip link**: `<a href="#hero" class="skip-link" data-pt="Pular para o conteúdo principal" data-en="Skip to main content">` — primeiro elemento do `<body>` em `index.html` (linha ~590). Estilo em [assets/shared.css:2-18](assets/shared.css): fica fora da tela (`top: -100%`) e aparece (`top: 0`) com `:focus`.
- **Hierarquia de headings**: `h1` único (`.hero-name`, "Samantha Barreto"), `h2` para títulos de seção (`.sec-title`, `.about-quote`, `.contact-title`), `h3` para títulos de cards de case (`.case-card-title`). Não pular níveis ao adicionar novas seções.
- **`aria-label`** em seções (`<section aria-label="...">`), no nav (`aria-label="Navegação principal"`), no carrossel (`role="region" aria-label="..."`), nos botões de navegação do carrossel e dots.
- **`aria-hidden="true"`** em ilustrações SVG decorativas (ex.: `.hero-illustration-bg`, ícone do `.back-to-top`).
- **`alt` texts**: imagens reais têm `alt` descritivo (ex.: `alt="Samantha Barreto, Content Designer"`); algumas usam `data-alt-pt`/`data-alt-en` para alt bilíngue.
- **`.sr-only`**: classe utilitária ([assets/shared.css:20-30](assets/shared.css)) para texto somente leitor de tela (usada nos dots do carrossel).
- **Foco visível**: `:focus-visible` global com `outline: 2px solid var(--green)` + `outline-offset` ([assets/shared.css:32-42](assets/shared.css)); reforçado em `a:focus-visible, button:focus-visible` e em `.back-to-top:focus-visible`.
- **`prefers-reduced-motion`**: media query global ([assets/shared.css:44-55](assets/shared.css)) zera durações de animação/transição e remove o transform/opacity do `.fade` quando o usuário pede menos movimento.
- **Touch targets**: `.lang-btn` e `.hero-lang .lang-btn` têm `min-height/min-width: 44px`; `.case-back`/`.cni` em telas pequenas também têm `min-height: 44px`.
- **Contraste**: paleta navy/green foi escolhida com contraste AA em mente (texto escuro sobre branco, texto claro sobre navy escuro). Qualquer cor nova deve ser checada contra `--navy`/`--white`/`--gray-light`.

---

## V0.3. Sistema bilíngue PT/EN

- Chave de armazenamento: `localStorage['ss_lang']` (`'pt'` ou `'en'`)
- Funções centrais em [assets/shared.js](assets/shared.js):
  - `getLang()` / `setLang(lang)` / `applyLang(lang)` / `initLang()`
- `applyLang(lang)` percorre o DOM e troca conteúdo via:
  - `[data-pt]` / `[data-en]` → `innerHTML` (texto principal, suporta HTML inline como `<em>`)
  - `[data-pt-placeholder]` / `[data-en-placeholder]` (com fallback `data-pt-placeholder`) → `placeholder`
  - `[data-alt-pt]` / `[data-alt-en]` → `alt` de imagens
  - `[data-lang-block]` → mostra/esconde blocos inteiros conforme idioma (`display: '' | 'none'`)
  - `iframe[data-src-pt]` / `data-src-en` → troca `src` de iframes
  - `img[data-src-pt]` / `data-src-en` → troca `src` de imagens
  - Faz `postMessage({type:'setLang', lang})` para todos os `<iframe>` (fallback)
- Botões `.lang-btn[data-lang="pt"|"en"]`: recebem `.active` e `aria-pressed` conforme idioma atual; clique chama `setLang()`
- `document.documentElement.lang` e `[data-lang]` são atualizados (`pt-BR` ou `en`)
- `initLang()` é chamado no `DOMContentLoaded`, junto com `initCounters`, `initFadeIn`, `initNav`, `initBackToTop`
- **Todo texto visível novo precisa de `data-pt` + `data-en`** seguindo este padrão. Nenhum novo sistema de tradução deve ser criado — `shared.js` é o único responsável pela troca de idioma.

---

## V0.4. Breakpoints e responsividade

Definidos em [assets/shared.css](assets/shared.css) (seção "Responsivo"), além de regras pontuais no `<style>` de `index.html`/`sobre.html`/cases:

- **`max-width: 900px`**
  - `.hero` vira coluna única (`grid-template-columns: 1fr`, `grid-template-rows: auto auto`), `.hero-left` reordenado (`order: 2`)
  - `nav`: padding reduzido, `.nav-center` escondido (menu central some)
  - `.sec` padding reduzido para `4rem 2rem`
  - `.about-sec`, `.cases-grid`, `.case-featured`, `.process-layout` colapsam para 1 coluna
  - `.hero-stats` vira grid `1fr 1fr`
  - `.contact-sec` padding ajustado
  - `footer` vira coluna, centralizado

- **`max-width: 600px`**
  - `.sec` padding `3rem 1.25rem`
  - `.sec-title` reduz para `1.75rem`, `.hero-name` para `2.8rem`
  - `.cases-header` vira coluna
  - `.case-card-body` padding reduzido
  - `.about-left`/`.about-right` padding reduzido
  - `.contact-title` reduz para `2rem`, `.contact-links` vira coluna centralizada
  - `nav` padding `1rem 1.25rem`

- **`max-width: 480px`**
  - `.hero-cta` vira coluna, botões ocupam largura total
  - `.skill-row` vira 1 coluna
  - `.case-card-metrics` permite quebra de linha

- **`max-width: 768px`** (cases)
  - `.case-back`, `.cni` com `min-height: 44px` (touch target em mobile)

> Ao adicionar layouts novos, reaproveitar esses breakpoints (900/600/480/768) em vez de criar novos valores arbitrários, salvo necessidade real comprovada.

---

## V0.5. Paleta de cores e tokens

Tokens definidos em `:root` em [assets/shared.css:64-88](assets/shared.css):

```css
--navy:       #1A1A2E;   /* azul-petróleo escuro — fundo do hero, footer, texto principal */
--navy-mid:   #16213E;   /* azul-petróleo médio — fundo do hero */
--navy-soft:  #1E2A45;   /* azul-petróleo suave — variações de fundo escuro */
--green:      #0F6E56;   /* verde petróleo/cobre-esverdeado — cor de destaque/ação primária */
--green-2:    #1A9B76;   /* verde mais claro — hover de destaque */
--green-mist: #E1F5EE;   /* fundo claro para tags */
--gray:       #5C5C6E;
--gray-light: #F5F5F7;
--gray-line:  rgba(26,26,46,0.08);
--white:      #FFFFFF;

--font-display: 'Fraunces', Georgia, serif;
--font-body:    'DM Sans', sans-serif;

--r-sm: 8px; --r-md: 14px; --r-lg: 20px; --r-full: 9999px;
--shadow-sm / --shadow-md
--ease-out: cubic-bezier(0.22, 1, 0.36, 1)
```

Tags auxiliares usam cores fora dos tokens centrais (definidas inline em `shared.css`):
- `.tag-amber` → `#FAEEDA` / `#854F0B`
- `.tag-blue` → `#E6F1FB` / `#185FA5`
- `.badge-live` (pilot) → tons de âmbar `#854F0B` / `#C4820A`

**Observação resolvida**: a paleta do site é **azul-petróleo** (família `--navy`/`--navy-mid`/`--navy-soft`) e **verde-petróleo** (família `--green`/`--green-2`, #0F6E56). Onde materiais de referência ou instruções mencionarem "cobre", isso se refere a `--green`/`--green-2` (#0F6E56), a cor de destaque/ação primária do site. Nenhuma cor "cobre" literal nova será introduzida; a paleta permanece exatamente como está.

---

## V0.6. Outras estruturas relevantes

- `cases/case-01.html` a `case-07.html`: páginas de case individuais, cada uma com seu próprio hero (`.hero-lang` para toggle de idioma sobre fundo escuro) e navegação `.case-back`/`.cni`
- `sobre.html`: página "Sobre", com `.about-sec`, `.about-left`/`.about-right`, `.sobre-cta`
- Footer compartilhado em todas as páginas, com links e copyright
