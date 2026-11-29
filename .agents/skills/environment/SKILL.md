---
name: environment
description: Identifica o checkout Cooperchip e orienta a execução local da solução .NET 10, dos assets do MVC e das verificações de Git.
---

# Ambiente do Cooperchip Personal

## Identidade

Execute as consultas a partir do checkout da missão.

```powershell
git rev-parse --show-toplevel
git remote get-url origin
git branch --show-current
git rev-parse HEAD
git --no-optional-locks status --short --branch --untracked-files=all
git diff --cached --name-status
```

O `origin` esperado é `https://github.com/carlosItDeveloper/cooperchip.com.br.git`. A branch de trabalho é `newfeature` e a principal é `main`. Se o repositório divergir, interrompa a operação e informe o destino encontrado. Consulte o estado remoto pelo plugin GitHub quando necessário. Siga o [protocolo de Git](../../WORKSPACE_EXECUTOR_PROTOCOL.md) para revisão e publicação nominal autorizada.

Publicar em `newfeature` autoriza somente essa branch. Para promover a `release` ou `main`, confirme com Carlos a origem, o destino e o intervalo aprovados. Na branch de destino, use exclusivamente `git merge --ff-only <SHA-aprovado>`. Se os históricos divergirem, interrompa a promoção e apresente a divergência a Carlos.

## SDK, frontend e execução

O [global.json](../../../src/global.json) define a base `10.0.404`, `latestFeature` e SDK estável da linha 10.0. O repositório se chama `cooperchip.com.br` e o prefixo dos projetos na solução é `Copechip.com.br`.

Em uma missão que autorize execução, comece na raiz Git. Para conferir o SDK e os projetos:

```powershell
Set-Location src
dotnet --version
dotnet sln Copechip.com.br.slnx list
```

A partir de `src/`, prepare os assets e compile:

```powershell
Push-Location Copechip.com.br.Web
try {
    npm ci
    if ($LASTEXITCODE) { throw "Falha ao restaurar as dependências do frontend." }
    npm run build
    if ($LASTEXITCODE) { throw "Falha ao gerar os assets." }
} finally {
    Pop-Location
}
dotnet build Copechip.com.br.slnx
```

Para compilar apenas o Web, use `dotnet build Copechip.com.br.Web/Copechip.com.br.Web.csproj` a partir de `src/`. Para iniciar o MVC em uma execução autorizada, use `dotnet run --project Copechip.com.br.Web` no mesmo diretório. Confirme o perfil e a porta no checkout em uso. O [README do Web](../../../src/Copechip.com.br.Web/README.md) explica a geração do CSS e dos arquivos de distribuição.

## Validação e dados

- Escolha a verificação de acordo com a mudança. Para documentos, confira links, caminhos, exemplos, UTF-8 e o diff. Para JavaScript, `node --check` verifica sintaxe. Para o MVC, compile e exercite a rota afetada quando autorizado.
- `tests/` está reservado a testes futuros. Atualize esta skill quando a solução ganhar seu primeiro projeto de testes.
- A solução atual reúne Domain, Infrastructure e Web. Comandos EF Core devem ser documentados quando houver um contexto real, projeto de migrations e host de inicialização definidos. Antes de alterar banco, confirme ambiente, alvo e autorização.
- Proteja secrets, tokens e configurações locais.
- Use `artifacts/` na raiz do checkout para testes isolados e backups provisórios. Ao concluir o trabalho, descarte os arquivos que você criou assim que deixarem de ser necessários. Se um backup ainda servir para recuperação ou uma evidência estiver em revisão, preserve o arquivo e indique quando poderá ser descartado. Limite a limpeza aos caminhos da própria tarefa.
