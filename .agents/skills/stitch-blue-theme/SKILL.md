---
name: stitch-blue-theme
description: Aplica e revisa o design system Stitch Blue em interfaces com superfícies escuras, acentos azul e ciano, componentes acessíveis e comportamento interativo reutilizável.
---

# Aplicar o Stitch Blue

Consulte a [casa Stitch Blue](../../../docs/sdd/stitch-blue/README.md), a [Constitution](../../../docs/sdd/stitch-blue/constitution.md) e o CSS e o JS indicados na casa. Confira ao menos um consumidor real quando existir. Procure uma primitiva adequada antes de introduzir uma classe ou comportamento compartilhado.

## Linguagem visual

| Papel | Aplicação |
| --- | --- |
| Fundo e superfície | Fundo profundo `#0f172a`, cartões em `#1e293b`, bordas discretas. Reserve transparência e blur para superfícies onde o conteúdo continue legível. |
| Hierarquia | Texto principal `#f8fafc`, secundário `#94a3b8`. Dê mais destaque ao valor que ao rótulo. |
| Ação e estado | Azul `#3b82f6` para ação principal ou seleção. Ciano para informação, verde para sucesso, âmbar para atenção e vermelho para perigo. Expresse também o significado por texto, forma ou ícone. |
| Acentos suaves | `--stitch-accent-amber-soft`, `--stitch-accent-terracotta` e `--stitch-accent-sky` dão destaque a texto e navegação em superfície escura. |

## Componentes e estados

- **Cards e indicadores.** Agrupe uma responsabilidade por superfície. Use `.stitch-accent-card` com uma variante como `accent-info` para a borda lateral. `.stitch-kpi-grid` e `.stitch-kpi-card` agrupam indicadores. Mantenha números legíveis, rótulos breves e apenas uma moldura por indicador. Em gráficos, confira contraste de eixos, legendas e tooltips.
- **Ações e ícones.** Dê prioridade visual à ação principal. Preserve foco visível e nomes acessíveis em botões de ícone. `.stitch-icon` resolve alinhamento e tamanho. Use SVG acessível ou uma família de ícones efetivamente disponível. Tooltips complementam o nome do controle. No menu de ações de tabela, confira abertura por teclado e retorno de foco.
- **Formulários e mensagens.** Use `.stitch-input`, `.stitch-select` e `.stitch-form-hint` para controles e orientação. Preserve labels, mensagens de validação e `aria-invalid`. O contrato de fechamento encontrado em JS é `[data-stitch-alert-close]` dentro de `.stitch-summary`. Para diálogos SweetAlert2, use `customClass: { popup: 'stitch-swal-popup' }` no diálogo que receberá o tema.
- **Tabelas.** `.stitch-table-toolbar-start` agrupa tamanho da página, filtros e chip de filtro ativo. `.stitch-table-toolbar-end` agrupa a busca. A preferência de tamanho da página é separada dos filtros. Use `aria-sort` e controles focáveis para ordenação. Ao expandir uma linha, mostre os campos ocultos pela largura disponível. Preserve a ação principal na linha e o vínculo entre controle e detalhe.
- **Paginação.** `window.StitchTable.renderPagination` recebe contêiner, estado e callback. Com uma página de dados, o contrato mantém o pager com a página atual identificada e os controles indisponíveis desabilitados. Com zero resultados, mostra-se o estado vazio. Ative a tabela com `data-stitch-table`. O padrão é dez registros por página. Use `data-stitch-page-size` para escolher outro tamanho e `data-stitch-sortable="false"` para colunas de ações. Os cenários verificados estão no [Discovery](../../../docs/sdd/stitch-blue/DISCOVERY.md).
- **Abas.** Use `.stitch-tabs-nav` e `.stitch-tab-item`. Indique seleção com sublinhado azul, contraste e estado acessível. Sincronize `aria-selected`, painel visível e foco nas abas interativas. Reserve controles segmentados para opções ou filtros.
- **Drawer.** O controle `data-stitch-drawer-target` identifica o painel a abrir. Use nome de diálogo, botão de fechamento acessível e foco inicial apropriado. Confira Tab, Shift+Tab, Escape e retorno ao acionador, inclusive com um diálogo sobreposto.
- **Listagens e detalhes.** Badges semânticos combinam texto com cor e borda. Miniaturas quadradas podem usar recorte circular com `object-fit: cover`. Para cartões de contexto, breadcrumb, validação e tabela responsiva, consulte a [referência de CRUD](references/crud-views.md).
- **Composição.** Atalhos devem apontar para ações reais. Em páginas densas, dê espaço a títulos e controles conforme a largura disponível. Um painel lateral pode agrupar contexto e ações secundárias. Sidebars, mega menus, calendários e dashboards são opções dependentes da necessidade da tela.

## Exemplo de feedback local

Este markup corresponde à convenção de fechamento do JS disponível. O consumidor escolhe a mensagem e a semântica de anúncio apropriada.

```html
<div class="stitch-summary stitch-summary--success" role="status">
    <span class="stitch-summary-message">Alterações salvas.</span>
    <button type="button" class="stitch-summary-close"
            data-stitch-alert-close aria-label="Fechar mensagem">×</button>
</div>
```

## Evolução

A tela mantém dados, endpoints, autorização, prioridades de colunas e ações. Promova ao tema apenas a apresentação ou o comportamento que possa ser reutilizado. Registre candidatos no Discovery com o consumidor, a evidência e o motivo. Uma mudança de contrato exige deliberação. Ao validar adoção, confira desktop, mobile, navegação por teclado e o aspecto que recebeu aceite humano.
