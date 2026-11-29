# Stitch Blue — Discovery

**Levantamento local de 28/11/2026.** As observações abaixo vêm da leitura estática do tema e do projeto MVC. Os critérios propostos orientam a próxima rodada de validação.

## Evidência disponível

O layout Razor atual não carrega os dois arquivos do tema. O pipeline npm gera os assets de Tailwind CSS, Tom Select e SweetAlert2 em `wwwroot/generated/`. O CSS e o JS do Stitch Blue estão em `wwwroot/css/` e `wwwroot/js/`. A página inicial já executada no Visual Studio precede a adoção visual do tema. Ver [layout](../../../src/Copechip.com.br.Web/Views/Shared/_Layout.cshtml), [guia dos assets](../../../src/Copechip.com.br.Web/README.md) e [mapa do tema](README.md).

| Assunto | Observado no checkout | Questão para o Gate 2 |
| --- | --- | --- |
| Paginação | O JS calcula pelo menos uma página e solicita a renderização do pager mesmo com zero linhas após um filtro. | Confrontar com o contrato de estado vazio. Verificar zero resultados, uma página e várias páginas. |
| Tamanho da página | O JS aceita `data-stitch-page-size`. Por padrão escolhe 10, com exceção de 5 para um ID particular de tabela. A preferência histórica por 5 ainda depende de decisão local. | Escolher o padrão e manter configuração declarativa por consumidor. Verificar que mudar o ID da tabela não muda sua paginação. |
| Alertas | O fechamento procura `.stitch-summary`. A orientação anterior também exemplificava a família `.stitch-alert`. | Exercitar duas mensagens na mesma página e comprovar que somente a mais próxima do botão é fechada. |
| Tabelas e acessibilidade | O JS cria a barra com rótulos diretos e deduz a possibilidade de ordenação pelo texto do cabeçalho. O contrato prevê regiões de controles, busca e estado de ordenação. | Conferir o markup gerado, o uso por teclado, os ícones disponíveis e a configuração das colunas. |
| Navegação e diálogos | Há regra de ordenação de um item específico da sidebar, aliases de consumidores em CSS, fechamento de dropdowns globais pelo drawer e regras globais de SweetAlert2. | Delimitar o alcance do tema. Verificar foco, Escape, sobreposição e a convivência com controles externos. |
| Badges e ícones | Há declarações repetidas de badges e markup que pressupõe uma fonte de ícones. | Conferir os valores efetivos na cascata e o resultado com os recursos disponíveis no Web. |

## Como promover um padrão

Comece por uma necessidade real da tela. Compare a implementação com o CSS, o JS e a [Constitution](constitution.md). Se já houver uma primitiva adequada, reutilize-a. Quando houver repetição, avalie a estabilidade da semântica, a acessibilidade, a responsividade e o custo de migração. Registre onde o padrão foi demonstrado e o que continua específico da funcionalidade.

Após decisão explícita, atualize o contrato, a skill e a implementação no escopo aprovado. Uma referência visual pode comprovar um aspecto específico da solução. A direção visual do produto, a escolha da primeira tela e o aceite em desktop e mobile seguem pendentes.

Mantenha aqui apenas perguntas em aberto ou evidências relevantes. Quando uma decisão for consolidada, encaminhe-a ao contrato correspondente e reduza a anotação.
