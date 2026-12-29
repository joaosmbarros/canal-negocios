---
name: fluxo-curto
description: "O autor achou o processo longo demais; o fluxo tem três conversas de trabalho e dois testes em chat comum"
metadata:
  type: feedback
---

Em 27/12/2026 o autor achou o processo "MUITO longo" e aprovou uma versão reduzida. Vale para o episódio 003 em diante e substitui o que outras notas digam sobre rodar cada avaliação em conversa nova.

**Fluxo:** (1) pesquisa e três teses; portão da tese em chat comum; (2) conta, arquitetura e roteiro na mesma conversa, com a rubrica em subagente; leitor leigo em chat comum; (3) narração e vídeo. Prompts em `.claude/prompts-por-etapa.md`.

**Why:** a rubrica da arquitetura repetia itens da rubrica completa, e quase todos os itens da completa são de conferência.

**How to apply:** não acrescentar etapa, laudo ou aprovação sem tirar outra. Deixar prontos os arquivos `teste-tese.md` e `teste-leigo.md`, para o autor só colar. O 003 é o primeiro teste: etapa que não mudar nada nele é candidata a sair. Ligado a [[roteiro-inteiro-antes-de-narrar]] e [[ep003-blablacar]].

**Leitor leigo, uma rodada (28/12/2026):** no ep. 003 o leitor leigo voltou umas 7 vezes, e o autor achou improdutivo ("o Claude sempre vai encontrar uma lacuna"). Escolheu: roda uma vez; só trava por pergunta do vídeo errada, reconto sem a ideia central ou termo/conta essencial não entendido; o resto é sugestão para ele decidir; no máximo uma rodada de correção, sem repetir o teste. Regras em `.claude/evals/leitor-leigo.md`, item 17 da rubrica e passo 8 da skill roteiro-longo.
