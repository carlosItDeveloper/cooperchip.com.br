# Cooperchip Personal — Harmonização Stitch Blue da seção Cooperchip no YouTube

29 de novembro de 2026 · Branch `newfeature`

## O que mudou

A segunda seção da Home (`#youtube`, [partial `_YoutubeCarousel.cshtml`](../../../src/Copechip.com.br.Web/Views/Home/_YoutubeCarousel.cshtml) e [estilos `portal-youtube.css`](../../../src/Copechip.com.br.Web/wwwroot/css/portal-youtube.css)) foi harmonizada com o design system Stitch Blue para eliminar a sensação de blocos soltos e equilibrar a densidade visual entre as duas colunas:

- **Superfície unificada com borda lateral:** a seção agora vive dentro de um card-mãe único com `.stitch-accent-card` e borda esquerda refinada (`3px`) em `--stitch-accent-sky`, com divisória vertical sutil separando o conteúdo editorial do palco de vídeo.
- **Coluna esquerda informativa:** recebeu o badge de canal oficial (`@portalcooperchip`), subtítulo conciso, três destaques temáticos derivados dos cinco vídeos da vitrine (*Spec-Driven Development*, *.NET 10 & Arquitetura* e *IA no fluxo real*) utilizando `.stitch-icon` e o sprite `portal.svg`, além do botão principal em azul Stitch Blue (`#2563eb` / `#3b82f6`) e a contagem dinâmica de aulas em destaque.
- **Palco de vídeo embutido à direita:** `.video-deck` passou a oferecer respiro interno (padding ao redor da miniatura 16:9), linha única de metadados (`Vídeo X de 5` em chip discreto à esquerda e `Assistir no YouTube ↗` à direita), tipografia reduzida e mais equilibrada no título do vídeo e controles de carrossel alinhados à paleta Stitch Blue.
- **Contrato de comportamento preservado:** `portal-youtube.js`, `stitch-blue-theme.css` e `stitch-blue-theme.js` não precisaram ser alterados; os seletores, a navegação circular, a pausa/retomada e o player incorporado permanecem intactos.

## Validação e pendências

- **Referência visual:** Carlos aprovou a referência visual da proposta e solicitou apenas a redução da espessura da borda esquerda, aplicada em `3px`.
- **Compilação e sintaxe:** `dotnet build Copechip.com.br.Web/Copechip.com.br.Web.csproj --no-restore` concluído no SDK `10.0.404` com 0 avisos e 0 erros; `node --check src/Copechip.com.br.Web/wwwroot/js/portal-youtube.js` aprovado sem erros.
- **Pendente:** revisão visual humana da página renderizada em desktop e mobile via `Self-Hosting-Development` e decisão de publicação (`push`) em `origin/newfeature`.
