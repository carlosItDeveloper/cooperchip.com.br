# Instruções para o Cooperchip Personal

Comece pelo [Attention Index](.agents/ATTENTION_INDEX.md). Ele aponta para as instruções de ambiente, o estado da sessão e os contratos do assunto em pauta.

## Workspace e autoridade

- Confirme a raiz com `git rev-parse --show-toplevel`. O remoto esperado é `carlosItDeveloper/cooperchip.com.br`. Trabalhe em `newfeature` quando a missão indicar a branch de trabalho. A branch principal é `main`.
- Consulte o GitHub pelo plugin para verificar o estado publicado. Confira localmente os arquivos em preparação e identifique a fonte de cada afirmação.
- A solução está em `src/Copechip.com.br.slnx`. Execute a CLI .NET a partir de `src/` ou de um descendente para usar `src/global.json`. A [skill de ambiente](.agents/skills/environment/SKILL.md) contém os comandos.
- A operação padrão é somente leitura. Escrever, comitar, publicar, fazer merge e criar branches exige autorização humana expressa para a operação. Um pedido de revisão antes do commit reserva essa decisão ao usuário. O [protocolo dos executores](.agents/WORKSPACE_EXECUTOR_PROTOCOL.md) detalha a execução e os limites de Git.
- Use o checkout designado para a missão. Preserve arquivos locais, inclusive os ainda fora do Git. Informe conflitos no mesmo arquivo antes de escrever.

## Trabalho técnico

Responda preferencialmente em português do Brasil. Antes de editar, leia as instruções e o código aplicáveis, apresente um plano curto e faça mudanças pequenas e revisáveis. Preserve os contratos e a nomenclatura do projeto. Explique remoções e mudanças amplas.

Em mudanças de arquitetura, domínio, financeiro, segurança, simuladores ou UI, explique o raciocínio e o impacto antes de aplicar. Destaque alterações em contratos públicos, entidades, DTOs, endpoints, schemas, autenticação e migrations. Justifique dependências novas e obtenha confirmação. O acesso a secrets, credenciais e configurações sensíveis requer permissão específica e proteção dos valores.

Para trabalho visual, consulte a [casa Stitch Blue](docs/sdd/stitch-blue/README.md). Em Razor MVC, avalie Partial Views para markup reutilizável e ViewComponents para composição com responsabilidade própria.

Valide a alteração na medida do seu impacto. No retorno, identifique arquivos alterados, decisões, verificações realizadas, limitações e pendências.
