# Protocolo dos executores

## Escopo e fontes

A decisão expressa de Carlos define o escopo da missão. Comece pelo [AGENTS.md](../AGENTS.md) e use o [Attention Index](ATTENTION_INDEX.md) para localizar as regras aplicáveis. Um relatório, handoff ou histórico fornece contexto. Confirme fatos técnicos no checkout e fatos publicados pelo plugin GitHub no repositório oficial.

Em modo somente leitura, limite a atividade a consultas. Build, testes, instalação, inicialização da aplicação, escrita de relatório em disco e operações de escrita Git dependem do escopo autorizado. Entregue o relatório no chat quando esse for o destino solicitado.

Em modo Read-Write, declare os arquivos ou a área a alterar, a finalidade e como verificar o resultado. Antes de editar, confira alterações já presentes. Se houver escrita concorrente no mesmo arquivo, divergência de autoridade ou risco de perda, interrompa a parte afetada, identifique o caminho e consulte Carlos. Um arquivo modificado por si só comprova uma diferença local, não a sua autoria.

## Git e publicação

1. Confira raiz, remoto, branch, upstream, HEAD, índice e arquivos pendentes. Preserve trabalho paralelo. Não troque de branch, crie worktree ou altere o remoto para contornar divergência.
2. Só faça stage e commit com autorização para o commit. Selecione caminhos nominais. Confira `git diff --check`, `git diff --cached --name-status` e `git diff --cached --check`. Revise o conteúdo preparado.
3. Push, merge e criação de branch exigem autorização expressa. Para um push autorizado, confira o destino e todos os commits que sairiam. Publique somente o intervalo aprovado e confirme o SHA remoto e a divergência após o envio.
4. Preserve o trabalho rastreado e não rastreado. Evite `git add .` e `git add -A`. Descarte, reset, clean, stash, rebase, amend, force-push e remoção de locks exigem análise do caso e autorização própria. Investigue o processo proprietário antes de tocar em um lock.

### Promoções para `release` e `main`

A autorização para publicar em `newfeature` termina nessa branch. Cada promoção exige aprovação expressa de Carlos para a origem, o destino e o intervalo de commits.

1. Confira as referências remotas atuais e os commits do intervalo. Verifique se a ponta do destino é ancestral do SHA de origem aprovado com `git merge-base --is-ancestor <SHA-destino> <SHA-origem-aprovado>`. Se a verificação falhar, declare STOP e informe a Carlos as referências e o motivo.
2. Com a branch local de destino na mesma revisão do destino remoto conferido, execute `git merge --ff-only <SHA-origem-aprovado>`. Commit direto em `release` ou `main`, ou push que contorne essa promoção, exige STOP. Se o fast-forward falhar ou a base conferida mudar, interrompa a operação. Preserve os históricos e apresente a divergência a Carlos.
3. Quando o push estiver autorizado, publique somente a branch de destino e confira se o SHA remoto corresponde ao SHA aprovado.

## Ambiente e evidência

Use a [skill de ambiente](skills/environment/SKILL.md) para os comandos. Acesso a secrets, alteração de configuração sensível, migration, escrita em banco e deploy exigem autorização específica. Registre resultados sem expor valores sensíveis. Preserve processos iniciados por Carlos. Ao concluir um teste local autorizado, encerre apenas os processos que iniciou para ele.

Siga `.editorconfig` e `.gitattributes`. Identifique no retorno o que foi verificado, o que foi inferido e o que depende de decisão. Registre separadamente compilação, teste funcional, revisão visual humana, publicação Git e deploy, conforme os atos efetivamente realizados.
