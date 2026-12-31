# CLAUDE.md: regras inegociáveis para este projeto

Portfólio estático de Samantha Barreto, hospedado no Netlify com deploy automático
a partir da `main`. O redesign de 2027 (V1) acontece no branch
`samantha-barreto-portfolio-v6` e só vai para a `main` com aprovação da Samantha.

Leia antes de qualquer sessão de execução, nesta ordem:
1. Este arquivo (regras inegociáveis)
2. `PRESERVAR.md` (V1 é o estado atual; V0 é o histórico de antes do redesign)
3. `QUALIDADE.md` (checklist obrigatório antes de entregar)

## Regras inegociáveis

1. **Nunca remover ou degradar** animações, acessibilidade, responsividade ou o
   sistema bilíngue descritos na V1 do `PRESERVAR.md`. Em caso de conflito entre
   uma feature nova e algo existente, a feature nova se adapta, nunca o contrário.
   Exceção: um **redesign** aprovado pela Samantha pode substituir itens. Cada item
   substituído fica registrado no `PRESERVAR.md` como "substituído por", e a versão
   anterior continua documentada como histórico (V0, V1...).

2. **Nunca modificar `assets/shared.js`** nem criar um sistema de conteúdo paralelo
   (como antigos `textos.js`/`content.js`, que já quebraram tradução e navegação).
   `shared.js` é o único responsável pela troca de idioma via `data-pt`/`data-en`.
   Comportamentos novos (cabeçalho, faixa de cor, barra lateral, Aurora) vivem em
   scripts próprios e isolados, sem interferir em `shared.js` ou no fluxo de `applyLang`.

3. **Todo conteúdo novo precisa de versão PT e EN** via `data-pt`/`data-en` (ou
   `data-pt-placeholder`/`data-alt-pt` quando aplicável), seguindo exatamente o
   padrão descrito em `PRESERVAR.md` § V0.3. O inglês é localizado para os
   Estados Unidos, não traduzido palavra por palavra.
   **Todo texto também precisa estar no Decap.** Depois de criar ou mudar
   HTML, rode `python3 scripts/mapear_textos.py`: ele liga cada texto novo ao
   painel (listas `textos` de cada página e `comum` em `interface.json`) com
   um id fixo. Depois rode `python3 scripts/build_content.py`. Textos com
   links ou botões dentro ficam em um `<span>` próprio, para a tradução não
   apagar o que está dentro. A conversa da Aurora fica em `assets/conversa.json`,
   também editável no painel.

4. **Acessibilidade: WCAG 2.1 AAA onde for aplicável, AA como régua mínima.**
   Contraste de texto 7:1 (4,5:1 para texto grande), foco visível (`:focus-visible`),
   navegação completa por teclado, `aria-*` quando necessário, `alt` em imagens,
   hierarquia de headings coerente, alvos de toque de 44x44px. Vale para web e celular.

5. **Toda animação nova precisa respeitar `prefers-reduced-motion`** e o controle
   manual "Menos movimento" do cabeçalho. Movimento nunca invade o espaço de leitura.

6. **Texto narrativo nunca usa travessão.** Tom em primeira pessoa.

7. **Linguagem neutra de gênero por reescrita.** Nunca usar barras, parênteses,
   "x" ou "@" para neutralidade. Reescrever a frase até o gênero desaparecer.

8. **Empresas dos cases sempre ficcionalizadas**: "grande instituição financeira
   nacional", "grande instituição brasileira de pagamentos", "grande empresa
   financeira de investimentos nos Estados Unidos". A timeline de trajetória usa
   nomes reais. Projetos pessoais podem citar ferramentas reais.
   **Freelas não citam nomes de clientes**: o cartão mostra só o tipo de negócio
   e o serviço oferecido (ex.: "Confeitaria artesanal").

9. **O nome é sempre "Samantha Barreto".**

10. **Paleta: redesign muda, manutenção preserva.** Em um redesign aprovado, as
    cores podem e devem ser revistas. Fora de um redesign, toda alteração usa
    exatamente os tokens da paleta do design atual (hoje, a paleta V1 "noite e dia"
    descrita em `PRESERVAR.md` § V1.2). Nada de cor solta fora dos tokens.

11. **Home essencial no celular é decisão de design, não bug.** Abaixo de 600px a
    home mostra só Início, Cases, Freelas, Sobre (resumo), 1 depoimento e Contato.
    As outras seções continuam acessíveis pelas páginas internas. Não reverter.

12. **Textos autorais são da Samantha.** Sessões de execução não reescrevem textos
    narrativos. Placeholders ficam marcados entre colchetes e números sem fonte
    ficam como "a validar".
