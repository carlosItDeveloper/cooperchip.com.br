# Cooperchip Personal — Base MVC e Stitch Blue

28 de novembro de 2026 · Branch `newfeature` · Primeira nota do projeto

## Base publicada

O Cooperchip Personal tem uma solução .NET 10 com os projetos Domain, Infrastructure e Web MVC. O SDK é selecionado por `src/global.json`. O frontend dispõe de Tailwind CSS, Tom Select e SweetAlert2. O Gate 1 publicou as instruções do workspace, as skills e os contratos visuais do Stitch Blue. [Histórico do projeto](../../CHANGELOG.md)

## Gate 2 aprovado

- **Tabelas.** O atributo `data-stitch-table` ativa busca, ordenação e paginação. O tamanho inicial é de dez registros e pode ser definido por tabela com `data-stitch-page-size`. Uma página de resultados mantém o pager visível. Uma busca vazia de resultados mostra a mensagem configurada e oculta o pager.
- **Alertas e painéis laterais.** Cada botão fecha a mensagem à qual pertence. Ao abrir um drawer, o foco passa para o painel e os menus externos conservam seu estado. Escape respeita o diálogo SweetAlert2 sobreposto.
- **Estilos compartilhados.** Cards, badges, campos, abas e controles de tabela preservam a linguagem escura com acentos azuis. Para aplicar o tema a um SweetAlert2, use `customClass: { popup: 'stitch-swal-popup' }` na chamada do consumidor. [Guia do tema](../../sdd/stitch-blue/README.md)

- **Gráficos.** O build do MVC disponibiliza ApexCharts 8.9.2, Chart.js 4.6.2 e Apache ECharts 6.1.0 como arquivos locais. Cada view pode carregar a biblioteca que utiliza. Os testes no Chrome renderizaram barras com ApexCharts e Chart.js e uma linha em SVG com ECharts, sem jQuery ou Bootstrap. [Guia de assets do MVC](../../../src/Copechip.com.br.Web/README.md)
- **Governança.** O Attention Index encaminha para a skill de governança do Cooperchip. Ela orienta a retomada de etapas e o registro de decisões e evidências. [Attention Index](../../../.agents/ATTENTION_INDEX.md)

## Validação e adoção

A validação isolada no Chrome cobriu tabelas, alertas, foco do drawer e integração com SweetAlert2 em larguras de 390 e 1280 pixels. O layout MVC ainda não carrega o tema. A escolha da primeira tela e o aceite visual em desktop e mobile ficam para a etapa de adoção.
