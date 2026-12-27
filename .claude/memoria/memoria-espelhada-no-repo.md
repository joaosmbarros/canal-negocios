---
name: memoria-espelhada-no-repo
description: As notas de memória do projeto têm cópia em .claude/memoria/ no repositório; manter as duas em sincronia
metadata:
  type: feedback
---

As memórias deste projeto ficam espelhadas em `.claude/memoria/` (com README índice), commitadas no GitHub. O CLAUDE.md manda ler essa pasta.

**Why:** em 27/12/2026 o autor abriu uma sessão no Claude web, que não enxerga a memória local, e pediu para passar as notas para o GitHub.

**How to apply:** ao criar, mudar ou apagar uma memória, fazer o mesmo em `.claude/memoria/` (sem os campos `originSessionId`/`modified`) e no README de lá; commitar quando o autor pedir commit. Nunca pôr ali e-mail ou dado pessoal. Ligado a [[ep002-revamp-arquitetura]].
