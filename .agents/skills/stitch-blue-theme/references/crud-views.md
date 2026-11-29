# Formulários, detalhes e listagens

## Estrutura

Em largura estreita, disponha o contexto antes do formulário ou da listagem. Quando o conteúdo justificar duas colunas, uma composição possível é `grid grid-cols-1 xl:grid-cols-12 gap-6`, com quatro colunas para contexto e oito para o conteúdo principal. Confirme a leitura e a ordem de foco após a mudança de largura.

O breadcrumb deve representar o caminho real e identificar a página atual. Use `.stitch-record-heading` e `.stitch-record-heading-value` para diferenciar rótulo e valor no cabeçalho. Use `.stitch-form-hint` quando houver instrução que ajude o usuário a preencher o campo.

## Formulários Razor

Associe cada label ao controle. Preserve a vinculação do MVC e a apresentação de erros por campo e no resumo. Para selects simples e compactos, use `.stitch-select` e `.stitch-select--compact`. Avalie um seletor com busca quando o volume de opções justificar. Valide foco, leitura do erro, contraste e envio por teclado.

Extraia uma Partial View quando o mesmo markup for reaproveitado ou quando isso tornar a responsabilidade da view mais clara. Considere um ViewComponent quando o trecho precisar de composição independente, cálculo, consulta ou injeção de dependência.

## Listagens

Use tabela semântica com cabeçalhos identificáveis. Mantenha busca, filtros ativos e tamanho de página distinguíveis. A funcionalidade define os dados e as prioridades de coluna. `.stitch-child-toggle` indica expansão com `aria-expanded`. Uma linha de detalhe reúne os campos que deixaram de caber na linha principal.

Antes de adotar o comportamento compartilhado, confira seleção, ordenação, paginação e navegação por teclado. Cubra uma lista vazia, um filtro que zera resultados e uma página parcial. Para o contrato do pager e os pontos ainda em revisão, consulte a [Constitution](../../../../docs/sdd/stitch-blue/constitution.md) e o [Discovery](../../../../docs/sdd/stitch-blue/DISCOVERY.md).
