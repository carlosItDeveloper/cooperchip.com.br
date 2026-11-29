---
name: cooperchip-governance
description: Orienta a retomada e o encerramento de etapas no Cooperchip Personal, a preparação de handoffs e a escolha entre estado da sessão, changelog e nota de release.
---

# Governança do Cooperchip Personal

## Retomar uma missão

Leia o [estado da sessão](../../SESSION_STATE.md) para identificar o último resultado e a decisão que ficou pendente. Use o [Attention Index](../../ATTENTION_INDEX.md) para localizar o documento do assunto. Confira o checkout pela [skill de ambiente](../environment/SKILL.md). Para afirmar que algo foi publicado, confira a branch e o commit no repositório oficial.

Se a fotografia anterior divergir do Git ou dos arquivos locais, descreva a diferença e use a evidência atual. A mensagem de Carlos define a operação autorizada. Em uma missão somente leitura, entregue o checkpoint no chat. Para escrita ou publicação, siga o [protocolo dos executores](../../WORKSPACE_EXECUTOR_PROTOCOL.md).

## Escolher o registro

| O que precisa ser recuperado depois | Onde registrar, quando a missão permitir escrita |
| --- | --- |
| Estado atual de uma etapa | Atualize o [estado da sessão](../../SESSION_STATE.md) com o que foi concluído, o que existe apenas no checkout, a validação realizada e a próxima decisão. Substitua o retrato superado. |
| Mudança relevante para quem mantém o projeto | Resuma o efeito no [changelog](../../../docs/CHANGELOG.md). Diferencie trabalho em revisão de histórico publicado e vincule a nota correspondente quando houver. |
| Entrega que precisa ser comunicada em conjunto | Use uma [nota de release](../../../docs/release/notes/) para explicar o que mudou, quem é afetado, como a entrega foi validada e o que ainda depende de adoção. |
| Questão aberta que atravessa mais de uma frente | Use o [Pointer](../../POINTER_CHECKPOINT.md) enquanto a questão precisar de responsável ou destino. Quando houver decisão, encaminhe-a ao documento da frente. |

## Preparar um handoff

Indique a branch e o commit conferidos, o resultado da etapa e os arquivos locais que o próximo executor precisa preservar. Para cada validação relevante, registre o comando ou cenário, o resultado e onde foi observado. Atribua o aceite humano a quem o confirmou. Termine com a decisão pendente e a evidência que permitirá retomá-la.

Por exemplo, um teste isolado de um componente pode passar e a adoção em uma view Razor continuar pendente. Registre ambos os fatos. Assim, quem retomar a missão saberá qual verificação já foi feita e qual tela ainda precisa ser exercitada.
