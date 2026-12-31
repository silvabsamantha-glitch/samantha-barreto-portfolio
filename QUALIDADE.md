# QUALIDADE.md: padrão de qualidade inegociável do portfólio

Toda alteração, antes de gerar zip ou commitar, passa por este checklist completo.
Nenhuma entrega sai com item FALHOU. Corrija primeiro, entregue depois.

> Atualizado para o redesign de 2027 (V1). A régua é **WCAG 2.1 AAA onde for
> aplicável**, com AA como mínimo absoluto. Tokens e pares de cor vêm de
> `PRESERVAR.md` § V1.2.

---

## 1. WCAG 2.1 AAA: contraste de cores

Texto normal: mínimo **7:1**. Texto a partir de 24px (ou 19px em negrito): mínimo **4,5:1**.
Ícones, bordas de controles e estados de foco: mínimo **3:1**.

### Modo dia (padrão para todos os visitantes)
| Par | Mínimo | Medido | Verificar |
|-----|--------|--------|-----------|
| `ink` #1B1730 sobre `bg` #F2EDE4 | 7:1 | 14,9:1 | |
| `sec` #3F3A54 sobre `bg` | 7:1 | 9,3:1 | |
| `acento` #4E2A75 sobre `bg` | 7:1 | 9,4:1 | |
| `botaoTxt` #F2EDE4 sobre `botao` #4E2A75 | 7:1 | 9,4:1 | |
| `linha` #8A6A1C sobre `bg` | 3:1 (só ícone, nunca texto) | 4,3:1 | |
| `inkPapel` #2A2622 sobre `papel` #FFFDF8 | 7:1 | 14,8:1 | |
| `secPapel` #4F4840 sobre `papel` #FFFDF8 | 7:1 | 8,9:1 | |
| `acentoPapel` #0A5240 sobre `papel` #FFFDF8 | 7:1 | 9,0:1 | |

### Modo noite (toggle manual)
| Par | Mínimo | Medido | Verificar |
|-----|--------|--------|-----------|
| `ink` #F1EBDD sobre `bg` #121A2B | 7:1 | 14,6:1 | |
| `sec` #C9C3B6 sobre `bg` | 7:1 | 9,9:1 | |
| `acento` #8EE3C8 sobre `bg` | 7:1 | 11,6:1 | |
| `linha` #E2BE63 sobre `bg` | 7:1 | 9,8:1 | |
| `botaoTxt` #121A2B sobre `botao` #E2BE63 | 7:1 | 9,8:1 | |
| `inkPapel` #2A2622 sobre `papel` #F4EEE1 | 7:1 | 13,0:1 | |
| `secPapel` #4F4840 sobre `papel` #F4EEE1 | 7:1 | 7,8:1 | |
| `acentoPapel` #0A5240 sobre `papel` #F4EEE1 | 7:1 | 7,9:1 | |

### Abas da barra lateral (texto de 24px)
| Par | Mínimo | Verificar |
|-----|--------|-----------|
| #0E1320 sobre cada cor de seção | 4,5:1 | |
| #FFFFFF sobre #C2412D | 4,5:1 | |

### Regra especial: elementos com fundo fixo
Qualquer elemento com background hardcoded (hex literal, não token)
deve ter sua cor de texto também hardcoded, nunca um token semântico
que muda com o tema. Verificar todos os elementos com style inline.

---

## 2. WCAG 2.1 AAA: acessibilidade estrutural

### Navegação e foco
- [ ] Skip link presente como primeiro elemento do body em todas as páginas
- [ ] Todos os links e botões têm :focus-visible visível nos dois modos (contraste mínimo 3:1)
- [ ] Navegação completa por teclado (Tab, Enter, Espaço, Escape)
- [ ] Ordem de foco lógica e sequencial
- [ ] Touch targets mínimo 44x44px (pílula PT|EN, sol/lua, Menos movimento, menu, voltar ao topo, case-back, cni)
- [ ] Menu fecha com Esc e devolve o foco ao botão que o abriu
- [ ] Menu só aparece quando algum link não cabe no cabeçalho

### Semântica e hierarquia
- [ ] h1 único por página
- [ ] h2 para títulos de seção, h3 para subtítulos, sem pular níveis
- [ ] aria-label em todas as sections e regiões
- [ ] aria-label e aria-pressed nos botões de estado (lang-btn, theme-toggle)
- [ ] aria-current="page" no item de nav da página atual
- [ ] aria-hidden="true" em todos os elementos decorativos (SVGs, aurora, estrelas, marcadores §)
- [ ] alt descritivo em todas as imagens reais
- [ ] data-alt-pt / data-alt-en em imagens bilíngues
- [ ] Barra lateral: nome de cada seção em texto oculto e aria-current na seção atual
- [ ] Processo: etapa atual com aria-current="step"

### Leitores de tela
- [ ] Nenhuma informação transmitida só por cor (sempre tem texto, ícone ou forma)
- [ ] Emoji decorativo em aria-hidden="true"
- [ ] Texto sr-only onde necessário para contexto

---

## 3. Daltonismo: Independência de cor

Verificar que nenhuma informação depende exclusivamente de cor:

| Elemento | Indicador além da cor | Verificar |
|----------|----------------------|-----------|
| Toggle de tema lua/sol | Ícone + aria-label + aria-pressed | |
| Menos movimento | Ícone (ondas/retas) + aria-label + aria-pressed | |
| Abas da barra lateral | Nome da seção no hover/foco + texto oculto | |
| Selo de status (cases e freelas) | Texto do status | |
| Seletor PT/EN | Bandeira + texto | |
| Tags de case (.tag-amber, .tag-blue) | Texto descritivo | |
| Métricas dos cases | Valor numérico + label de texto | |
| Estados hover/focus | outline ou transform além de cor | |
| Links | underline ou indicador visual além de cor | |

Ferramenta para simulação visual:
- Chrome DevTools → Rendering → Emulate vision deficiencies
- Testar: Protanopia, Deuteranopia, Tritanopia, Achromatopsia

---

## 4. Sistema bilíngue PT/EN

- [ ] shared.js não foi alterado
- [ ] Todo texto visível novo tem data-pt e data-en
- [ ] Todo texto novo está no Decap: `scripts/mapear_textos.py` rodado, sem elemento com data-pt sem data-field
- [ ] Nenhum elemento com data-pt tem links ou botões dentro (a tradução apagaria)
- [ ] Nenhum elemento novo usa data-pt/data-en para fins não-tradução
  (ex: botão de tema deve usar data-label-pt/data-label-en)
- [ ] applyLang() não quebra com os novos elementos
- [ ] Títulos de página (title) têm versão bilíngue quando necessário
- [ ] alt de imagens bilíngues usa data-alt-pt/data-alt-en
- [ ] localStorage key correta: 'ss_lang' (não criar chave nova)

---

## 5. Tema claro/escuro

- [ ] theme.js não modifica shared.js
- [ ] Default é sempre modo claro (sem localStorage)
- [ ] localStorage key: 'sb_theme' (não confundir com 'ss_lang')
- [ ] html.light-mode e html.dark-mode têm tokens completos
- [ ] Nenhum @media (prefers-color-scheme) ativo (removido)
- [ ] Botão toggle tem aria-label atualizado dinamicamente por idioma
- [ ] O site abre no modo dia
- [ ] Ícones lua e sol do conjunto de traço aprovado, com dica "Mudar para o modo noite/dia"
- [ ] Elementos com fundo fixo (hero, nav, footer, .about-left) não participam do tema
- [ ] Elementos com fundo via token semântico participam corretamente
- [ ] Nenhum estilo inline (color/background) usa token semântico sobre fundo fixo

---

## 6. Animações e movimento

- [ ] prefers-reduced-motion cobre TODAS as animações:
  .fade, faixa que viaja, foto saindo da polaroid, disco de vinil, Aurora digitando,
  abas da barra lateral, voltar ao topo, cortina de transição, hover transforms
- [ ] Botão "Menos movimento" desliga as mesmas animações, mesmo sem a preferência do sistema
- [ ] Nenhum movimento passa por cima de texto
- [ ] Animações novas adicionadas ao bloco existente (não criar novo @media)
- [ ] Transições de interface não excedem 0.65s
- [ ] Processo navegável por teclado (botões anterior e próxima)

---

## 7. Responsividade

### Breakpoints obrigatórios (testar todos)
| Breakpoint | O que verificar |
|------------|----------------|
| 480px | nome do cabeçalho vira "Samantha", botões em largura total |
| 600px | abaixo daqui, home essencial (ver CLAUDE.md regra 11) |
| 768px | touch targets 44px nos cases, .case-back e .cni |
| 900px | Processo sem posição fixa, grids em 1 coluna |
| 1000px | barra lateral aparece a partir daqui |
| 1024px | até aqui, iframes e imagens animadas viram .desktop-note |

### Verificar em todos os breakpoints
- [ ] Nenhum elemento vaza horizontalmente (overflow-x)
- [ ] Texto legível sem zoom
- [ ] Botões clicáveis sem precisar de zoom
- [ ] Toggle de tema não quebra o nav em mobile
- [ ] PT/EN e theme-toggle lado a lado (não empilhados) em todos os arquivos
- [ ] Nada invade nada: faixa, planeta, disco e enfeites nunca ficam sobre texto

---

## 8. Encoding e integridade de arquivo

- [ ] Zero ocorrências de mojibake (Ã, ç, ã virados em caracteres estranhos)
- [ ] Python com UTF-8 explícito para qualquer edição em massa
- [ ] Nunca usar Perl para edição de arquivos HTML
- [ ] CSS sem erros de sintaxe (chaves balanceadas)
- [ ] @import do Google Fonts na linha 1 do shared.css

---

## 9. Entrega: Processo obrigatório

### Antes de gerar zip
1. Rodar todos os itens acima
2. Corrigir cada FALHOU antes de continuar
3. Documentar o que foi alterado e o que não foi

### Formato do zip
- Nome: `samantha-barreto-portfolio-vN.zip` (N incremental)
- Conteúdo: TODOS os arquivos do projeto (não só os alterados)
- Incluir obrigatoriamente: assets/, cases/, notas/, index.html,
  sobre.html, CNAME, CLAUDE.md, PRESERVAR.md, QUALIDADE.md
- Excluir: .git/, .DS_Store, .claude/

### Após upload no GitHub
- Verificar no browser: modo claro abre por padrão
- Verificar toggle de tema funcionando
- Verificar PT/EN funcionando
- Verificar notas/ acessível
- Verificar um case completo nos dois modos
- Salvar cópia do zip no Google Drive: pasta "portfólio", nome com versão

---

## 10. Prompt padrão de QA (copiar e colar no Claude Code)

```
Rodar QA completo conforme QUALIDADE.md antes de gerar zip.
Não alterar nada. Reportar cada item como PASSOU, FALHOU ou ATENÇÃO.

1. Calcular contraste dos pares de modo dia listados no QUALIDADE.md (régua AAA)
2. Calcular contraste dos pares de modo noite listados no QUALIDADE.md (régua AAA)
3. Verificar skip link, focus-visible, aria-*, hierarquia de headings
4. Verificar independência de cor em todos os elementos listados
5. Verificar sistema bilíngue: shared.js intocado, data-pt/data-en completos
6. Verificar theme.js: default claro, sem prefers-color-scheme, keys corretas
7. Verificar prefers-reduced-motion cobrindo todas as animações
8. Verificar responsividade nos breakpoints (480/600/768/900px, mais 1000 e 1024px)
9. Verificar encoding: zero mojibake, CSS válido, @import na linha 1

Para cada FALHOU: corrigir antes de continuar.
Somente após tudo PASSAR: gerar samantha-barreto-portfolio-vN.zip
com TODOS os arquivos do projeto, incluindo assets/, cases/, notas/,
index.html, sobre.html, CNAME, CLAUDE.md, PRESERVAR.md, QUALIDADE.md.
Excluir .git/, .DS_Store, .claude/
```

---

## 11. Contexto técnico do projeto

### Arquivos que nunca devem ser modificados sem autorização explícita
- `assets/shared.js`: único responsável pelo sistema bilíngue
- `assets/shared.css`: tokens e estilos globais (alterações afetam todo o site)

### Arquivos de tema
- `assets/theme.js`: gerencia dark/light mode, isolado de shared.js

### Estrutura de pastas
```
/
├── assets/
│   ├── shared.css
│   ├── shared.js
│   ├── theme.js
│   └── images/
├── cases/
│   └── case-01.html até case-10.html
├── notas/
│   ├── index.html
│   └── habilidade-contexto.html
├── index.html
├── sobre.html
├── CNAME
├── CLAUDE.md
├── PRESERVAR.md
├── QUALIDADE.md
└── README.md
```

### Tokens de cor: referência rápida
Ver `PRESERVAR.md` § V1.2 (paleta noite e dia). A paleta da V0 continua
documentada em `PRESERVAR.md` § V0.5, só como histórico.

### Regras de edição em massa
- Sempre Python com `open(f, encoding='utf-8')`
- Nunca Perl (corrompeu encoding em incidente anterior)
- Verificar mojibake após qualquer edição em massa

---

*Documento mantido por Samantha Barreto.*
*Atualizar sempre que uma nova feature ou padrão for adicionado ao portfólio.*
*Versão inicial: junho de 2026. Atualizado para o redesign V1: dezembro de 2026.*
