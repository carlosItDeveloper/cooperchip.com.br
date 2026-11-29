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

- [AGENTS.md](AGENTS.md) é a entrada de trabalho para agentes.
- [Stitch Blue](docs/sdd/stitch-blue/README.md) reúne os contratos e as observações sobre o design system.
- [Changelog](docs/CHANGELOG.md) registra mudanças do projeto.
- [Branch de referência no GitHub](https://github.com/carlosItDeveloper/cooperchip.com.br/tree/newfeature) e [Project Cooperchip Personal no ChatGPT](https://chatgpt.com/g/g-p-6a4b4d21a4c081919f3ca639ada86cb3/project) são as referências de código e de deliberação, respectivamente.
