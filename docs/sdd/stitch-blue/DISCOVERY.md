# Stitch Blue — Discovery

**Levantamento local de 28/11/2026.** A leitura do MVC identifica o ponto de adoção. Os testes isolados do tema estão registrados abaixo.

## Evidência disponível

O layout Razor atual não carrega os dois arquivos do tema. O pipeline npm gera os assets de Tailwind CSS, Tom Select e SweetAlert2 em `wwwroot/generated/`. O CSS e o JS do Stitch Blue estão em `wwwroot/css/` e `wwwroot/js/`. A página inicial já executada no Visual Studio precede a adoção visual do tema. Ver [layout](../../../src/Copechip.com.br.Web/Views/Shared/_Layout.cshtml), [guia dos assets](../../../src/Copechip.com.br.Web/README.md) e [mapa do tema](README.md).

## Verificações do Gate 2

O tema foi exercitado em uma página isolada no Chrome com larguras de 390 e 1280 pixels.

| Componente | Resultado observado |
| --- | --- |
| Tabela | A tabela marcada recebe os controles e a tabela comum conserva seu markup. A paginação usa dez registros por padrão, aceita tamanho por consumidor, mantém o pager com uma página de resultados e o oculta quando a busca zera a lista. |
| Ordenação e busca | Cabeçalhos ordenáveis têm botão nativo e indicam a direção com `aria-sort`. A coluna marcada com `data-stitch-sortable="false"` fica fora da ordenação. Limpar a busca restaura as linhas e o foco. |
| Alertas | Fechar a primeira de duas mensagens preserva a segunda. |
| Drawer | A abertura preserva o menu externo. Tab e Shift+Tab circulam entre os controles. Escape respeita o diálogo sobreposto e o fechamento do painel devolve o foco ao acionador. |
| SweetAlert2 | A classe de popup `stitch-swal-popup` aplica a superfície do tema ao diálogo escolhido. O diálogo comum conserva o estilo da biblioteca. |

A adoção em uma view real ainda precisa confirmar densidade, contraste, comportamento com dados do produto e aceite visual humano.

## Como promover um padrão

Comece por uma necessidade real da tela. Compare a implementação com o CSS, o JS e a [Constitution](constitution.md). Se já houver uma primitiva adequada, reutilize-a. Quando houver repetição, avalie a estabilidade da semântica, a acessibilidade, a responsividade e o custo de migração. Registre onde o padrão foi demonstrado e o que continua específico da funcionalidade.

Após decisão explícita, atualize o contrato, a skill e a implementação no escopo aprovado. Uma referência visual pode comprovar um aspecto específico da solução. A direção visual do produto, a escolha da primeira tela e o aceite em desktop e mobile seguem pendentes.

Mantenha aqui apenas perguntas em aberto ou evidências relevantes. Quando uma decisão for consolidada, encaminhe-a ao contrato correspondente e reduza a anotação.
