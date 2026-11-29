# Cooperchip Personal

Solução .NET 10 do repositório `carlosItDeveloper/cooperchip.com.br`. O projeto Web usa ASP.NET Core MVC e Razor. As duas bibliotecas reservam espaços distintos para o domínio e a infraestrutura. A branch de trabalho é `newfeature` e a principal é `main`.

## Executar localmente

Com o SDK indicado em [global.json](src/global.json) e Node.js com npm disponíveis, execute na raiz do checkout:

```powershell
Set-Location src/Copechip.com.br.Web
npm ci
npm run build
Set-Location ..
dotnet build Copechip.com.br.slnx
dotnet run --project Copechip.com.br.Web
```

No Visual Studio, abra a [solução](src/Copechip.com.br.slnx) e selecione `Copechip.com.br.Web` como projeto de inicialização. O [guia de assets do MVC](src/Copechip.com.br.Web/README.md) cobre Tailwind CSS, Tom Select e SweetAlert2.

## Documentação

### Home do Portal Cooperchip

A [view inicial](src/Copechip.com.br.Web/Views/Home/Index.cshtml) reúne as seções da Home na rota `/`. A navegação e o rodapé usam âncoras para que o visitante chegue a uma seção, a um serviço ou a um formulário na mesma página. As partial views compõem a interface em Razor com o design system Stitch Blue.

| Seção | O que o visitante encontra |
| --- | --- |
| Cabeçalho e abertura | Menus de serviços, Academy e conteúdo, busca na navegação do portal e apresentação de IA aplicada, arquitetura, cursos e mentoria .NET 10. |
| Cooperchip no YouTube | Cinco vídeos com seleção de aula, pausa do carrossel e reprodução na página. |
| Cooperchip Academy | Quatro trilhas de formação em .NET e C#, Angular e TypeScript, SDD e harness. |
| Perguntas frequentes | Sete perguntas e respostas em acordeão. |
| Contato | Formulários “Fale conosco” e “Parceria / Consultoria”. É possível preencher os campos. O envio aguarda a definição dos canais oficiais. |
| Blog | Prévia estática de “Repository e Unit of Work em C#” e três temas editoriais. As páginas de leitura ficam para uma etapa posterior. |
| Rodapé | Convite para conversar sobre um projeto, atalhos para as seções e os formulários, direitos reservados e retorno ao topo. No celular, os grupos de links aparecem em coluna. |

O [estado da sessão](.agents/SESSION_STATE.md) registra as verificações e os aceites visuais em desktop e mobile.

### Referências do projeto

- [AGENTS.md](AGENTS.md) é a entrada de trabalho para agentes.
- [Stitch Blue](docs/sdd/stitch-blue/README.md) reúne os contratos e as observações sobre o design system.
- [Changelog](docs/CHANGELOG.md) registra mudanças do projeto.
- [Branch de referência no GitHub](https://github.com/carlosItDeveloper/cooperchip.com.br/tree/newfeature) e [Project Cooperchip Personal no ChatGPT](https://chatgpt.com/g/g-p-6a4b4d21a4c081919f3ca639ada86cb3/project) são as referências de código e de deliberação, respectivamente.
