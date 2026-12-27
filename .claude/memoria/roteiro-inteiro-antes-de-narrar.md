---
name: roteiro-inteiro-antes-de-narrar
description: Avaliar o roteiro inteiro com a rubrica (subagente separado) e aprovar com o autor antes de narrar qualquer capítulo
metadata:
  type: feedback
---

Não gravar capítulo por capítulo enquanto o roteiro ainda muda. Primeiro fechar o roteiro inteiro, rodar `.claude/evals/rubrica-roteiro.md` num subagente separado (quem escreveu não dá o veredito), mostrar ao autor e só então pedir o "pode gerar".

**Why:** no episódio 002 (dez/2026) fui remendando e narrando capítulo a capítulo sem avaliar o conjunto. Gastei cerca de 17.800 créditos e o autor reprovou o episódio inteiro (tese fraca, sem a mecânica das referências).

**How to apply:** na arquitetura, testar a tese contra a rubrica (itens 1, 7, 9 e 11) antes de escrever os capítulos; nenhuma narração antes de o roteiro completo passar na rubrica e ser aprovado. Ligado a [[creditos-so-com-ordem-explicita]], [[estilo-dos-roteiros]] e [[ep002-revamp-arquitetura]].
