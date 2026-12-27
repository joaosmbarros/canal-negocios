---
name: creditos-so-com-ordem-explicita
description: "Narração gasta créditos pagos; só gerar com \"pode gerar\" explícito e texto fechado, uma geração por ordem"
metadata:
  type: feedback
---

Só gerar narração (ElevenLabs) quando o autor disser explicitamente para gerar aquele capítulo, com o texto já fechado. Não regerar por conta própria depois de ajustes de texto, nem tratar resposta a outra pergunta como autorização.

**Why:** em 24/12/2026, no episódio 002, gerei de novo o capítulo 2 (1.442 créditos) com um texto intermediário sem ordem explícita; o autor mandou a versão final enquanto rodava e reclamou de gasto à toa. Regra 6 do CLAUDE.md.

**How to apply:** depois de ajustes, mostrar o texto final e perguntar/aguardar "pode gerar". Esperar o autor terminar de pedir mudanças. Guardar a tomada anterior em `public/narracao/_tomadas-anteriores/` antes de `--forcar`. Antes, usar `--seco` para a contagem. Ligado a [[estilo-dos-roteiros]].
