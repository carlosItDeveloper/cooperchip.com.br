# Stitch Blue — Constitution

> **Estado:** contratos visuais em revisão de adoção no Cooperchip Personal
> **Escopo:** design system vivo, reutilizável e transversal

Esta Constitution reúne os princípios e contratos visuais propostos para adoção. Consulte o [Discovery](DISCOVERY.md) para conhecer as diferenças entre o contrato escrito e os assets locais. A direção visual das telas e o aceite de cada aplicação dependem de decisão do produto.

## Artigos

### C01 — Natureza

Stitch Blue é um design system reutilizável e vivo, não apenas um tema visual.

### C02 — Neutralidade do core

A skill Stitch Blue deve ser reutilizável entre projetos. CSS e JavaScript compartilhados devem buscar a mesma neutralidade sempre que tecnicamente possível. O core não depende semanticamente de feature ou projeto consumidor específico.

### C03 — Prova antes da promoção

Nenhuma primitive transversal deve ser criada apenas porque uma solução parece elegante. Promoção exige evidência suficiente e deliberação explícita.

### C03-A — Descoberta antes da criação / Reuse First

Antes de criar ou refinar uma primitive potencialmente reutilizável, o executor
deve descobrir e confrontar os contratos da casa Stitch Blue, da skill, do CSS,
do JavaScript e, quando conhecido, de ao menos um consumidor canônico vivo. Se
já existir primitive compartilhada adequada, ela deve ser reutilizada.

Uma divergência local só é aceitável quando a semântica realmente difere, o
core não cobre o caso ou a reutilização criaria acoplamento ou regressão. Ela
deve permanecer feature-owned, ser justificada e ser declarada no retorno. Não
é permitido copiar, renomear e duplicar uma primitive compartilhada.

### C04 — DRY sem abstração prematura

Repetição comprovada deve ser avaliada para promoção. Repetição insuficiente não autoriza abstração prematura.

### C05 — Ownership

Stitch Blue pode possuir apresentação e comportamento genérico. Não pode absorver regra de negócio, endpoint, semântica funcional ou estado particular de domínio.

### C06 — Separação dos artefatos

Constitution é norma; skill é orientação de aplicação; CSS é apresentação compartilhada; JS é comportamento genérico; feature é semântica particular.

### C07 — Consumer-zero

Nenhuma dependência deve ser removida com base apenas na impressão de que deixou de ser usada. Remoção exige consumer-zero comprovado e validação adequada.

### C08 — Neutralidade em relação a bibliotecas

A escolha de uma biblioteca considera sua responsabilidade, os consumidores, a acessibilidade e o custo de manutenção. A inclusão de uma dependência exige justificativa e aprovação no projeto consumidor.

### C09 — Semântica visual estável

Estados e tipos equivalentes devem usar linguagem visual consistente. Cor não é o único canal de significado.

### C10 — Acessibilidade e contraste

Estados importantes devem ser perceptíveis sem depender exclusivamente de hover. Controles interativos devem manter sinais acessíveis apropriados.

### C11 — Responsividade proporcional

Horizontal scroll não é solução universal. Child/detail rows podem ser usados quando adequados; a feature mantém a semântica de colunas e detalhes.

### C12 — Componentização proporcional

Partial View, ViewComponent e assets compartilhados devem ser escolhidos pela responsabilidade real, não por aparência arquitetural.

### C13 — Visual Reference não é pixel contract

Uma imagem em `visual-references/` documenta um aspecto visual aprovado. Ela não transforma todos os pixels capturados em obrigação universal.

### C14 — Discovery não é norma

Uma proposta no Discovery não vira regra Stitch Blue apenas por estar documentada. Novas regras dependem de deliberação e promoção constitucional.

### C15 — Adoção dos contratos existentes

Use os assets disponíveis como evidência de implementação. Registre divergências no Discovery e valide cada comportamento no consumidor antes de declarar sua adoção no Cooperchip.

### C16 — Emendas

A Constitution é estável, mas não imutável. Alterações exigem deliberação explícita e não podem ocorrer por conveniência de implementação. Uma mudança de regra consolidada deve ser tratada como **EMENDA CONSTITUCIONAL STITCH BLUE** e publicada de forma rastreável.

## Contratos consolidados — estado inicial

### Paginação Stitch Blue

A direção visual compartilhada é:

```text
Primeiro → Anterior → janela numérica → Próximo → Último
```

O contrato de apresentação está em [`stitch-blue-theme.css`](../../../src/Copechip.com.br.Web/wwwroot/css/stitch-blue-theme.css), o comportamento em `window.StitchTable.renderPagination` dentro de [`stitch-blue-theme.js`](../../../src/Copechip.com.br.Web/wwwroot/js/stitch-blue-theme.js), e a orientação de uso na [`skill`](../../../.agents/skills/stitch-blue-theme/SKILL.md). Estado, dados e callbacks permanecem feature-owned.

### Responsive Child Toggle

`.stitch-child-toggle` é uma primitive de apresentação. Stitch Blue possui forma, contraste e estado visual do controle; a feature possui row identity, colunas ocultas, conteúdo do child row e decisões responsivas. Child rows não devem repetir campos já visíveis na linha principal.

### Canonical Tabs

`.stitch-tabs-nav` e `.stitch-tab-item` definem a primitive canônica compartilhada de navegação em abas. O contrato exige ícone semântico à esquerda, texto claro de alto contraste e sublinhado de 3px em azul Stitch Blue na tab ativa (`.is-active` ou `[aria-selected="true"]`). Pílulas fechadas são reservadas para filtros e contextos analíticos específicos.

### Paginação e Pager R2

Com total de registros > 0, o pager permanece visível mesmo em página única (`Primeiro`, `Anterior`, `1`, `Próximo`, `Último`, com controles impossíveis desabilitados e `1` ativo). Quando o total é 0, utiliza-se empty state deliberado sem pager artificial.

### Consumer-zero

Consumer-zero comprovado é pré-condição operacional para remover dependências, assets, primitives ou compatibilidades. O princípio não autoriza uma remoção específica sem inventário, migração, recontagem e validação proporcionais.

### Controles de formulário e tabela

Controles de formulário podem usar `.stitch-select` e tabelas podem usar HTML semântico e utilitários Tailwind. Um consumidor consegue adotar essas primitivas sem carregar Bootstrap ou jQuery.

### Canonical Empty State

`.stitch-empty-state` define o padrão canônico para superfícies sem dados, utilizando container com borda pontilhada suave, ícone semântico em escala ampla, título nítido e descrição contextualizada. Ofereça uma ação no estado vazio apenas quando a pessoa puder executá-la nessa tela.
