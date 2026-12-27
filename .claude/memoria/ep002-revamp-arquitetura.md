---
name: ep002-revamp-arquitetura
description: "Episódio 002 (academia) reprovado pelo autor em 26/12/2026; em espera desde 27/12/2026, áudio atual não é final"
metadata:
  type: project
---

Em 26/12/2026 o autor ouviu o cap. 6 do episódio 002 e disse que o conteúdo, no geral, não atende às expectativas dele nem aos canais de referência (Modern MBA e PolyMatter, citados em `.claude/skills/roteiro-longo/references/referencia-roteiro.md`). Decidiu refazer a arquitetura do episódio numa sessão nova.

Diagnóstico que apresentei e o autor não contestou:
- tese fraca ("margem parecida, lucro diferente por causa dos juros" é observação de balanço);
- o mecanismo original da pauta ("a academia que fica mais lucrativa quando ninguém aparece": aluno que paga e não vai, capacidade vendida acima do espaço) se perdeu na troca para o Modo A;
- abertura em números, sem cena concreta;
- capítulos em ordem de livro (margem → juros → caixa), sem escada de objeções, steelman nem analogia;
- 4 redes prometidas, só 2 trabalhadas;
- cap. 6 especulativo (release, fala do fundador, conta própria).

Opções em aberto: **A** (recomendada) refazer em volta do mecanismo da academia vazia, com Smart Fit e Selfit como casos e juros como objeção; **B** manter a tese e reescrever com a mecânica das referências. O autor ainda não escolheu e ainda não respondeu quais outros canais/vídeos usa de referência nem o que mais incomodou.

Desde o commit 02a3f39 (CLAUDE.md, regras 5 e 8), a narração padrão é a voz clonada do autor (`ELEVENLABS_VOICE_ID`, sem `--voz=GUI`), a primeira pessoa só vale para o que o autor fez de fato, e nenhum episódio pode repetir o roteiro de outro mudando só os números. O áudio de 002 foi gravado com a voz GUI.

Os 6 capítulos de 002 já têm áudio (cerca de 17.800 créditos gastos); os dados de `matriz.md` e `pesquisa.md` seguem válidos. Ligado a [[roteiro-inteiro-antes-de-narrar]] e [[creditos-so-com-ordem-explicita]].

**Atualização de 27/12/2026:** o autor deixou o vídeo em espera e usou o roteiro reprovado para melhorar as skills e a rubrica (caso de teste em `.claude/evals/casos/002-reprovado/`). O que mais o incomodou foi a tese fraca, a falta de engajamento e o jeito de apresentação de dados contábeis. Existe uma proposta nova, ainda não aprovada, em `roteiros/002-arquitetura-v3.md`: a venda da Selfit que não se concretizou.
