---
name: roteiro-longo
description: Planeja a arquitetura e escreve o roteiro de um vídeo longo (8 a 12 min) em capítulos, otimizado para voz sintética em português brasileiro e com marcações de tela. Use depois da pesquisa e da viabilidade.
---
Leia `.claude/linha-editorial.md`, `references/referencia-roteiro.md` e `references/diretrizes-estilo.md` antes de planejar ou escrever qualquer capítulo. Use como únicas fontes de fatos e números o `episodios/<id>/pesquisa.md` e a conta do episódio (`matriz.md` no Modo A, `resultado.json` no Modo B). Abaixo, "a conta" é esse arquivo.

## Antes do Passo 1
A tese precisa ter passado no portão `.claude/evals/portao-tese.md` e sido escolhida pelo autor. Sem isso, entregue `episodios/<id>/teste-tese.md` para ele colar em um chat comum e espere. Não rode o portão nesta conversa. Resolva as ressalvas do laudo antes da arquitetura.

Se a conta do episódio ainda não existir, faça-a agora com a skill `viabilidade`. Os números e a conclusão proposta entram na arquitetura, em uma aprovação só.

## Fluxo obrigatório em 2 passos (não pule o Passo 1)

### Passo 1 — Arquitetura (`roteiros/<id>-arquitetura.md`)
Antes de escrever uma linha de narração, entregue ao autor apenas a planta do vídeo, em cerca de uma página, com os números principais e a conclusão proposta, e **espere aprovação**:
1. **Tese com tensão (1 frase):** qual crença popular os fatos derrubam, ou quais dois interesses não cabem juntos, e qual mecanismo explica isso.
2. **Ponte do gancho (1 frase):** explique como a cena inicial leva causalmente à pergunta do vídeo. Se for possível apagar a primeira frase sem quebrar o sentido da segunda, troque a cena.
3. **Alvo de duração e volume:** padrão de **8 a 12 min** (1.200 a 1.700 palavras faladas, ~7.500 a 10.500 caracteres sem linhas `#`). Só faça formato menor se o autor pedir explicitamente.
4. **Mapa dos capítulos:** para cada bloco, indique a **função narrativa**, a **pergunta/objeção que abre ou responde**, qual **dado da conta ou caso do `pesquisa.md`** sustenta o trecho, se algo é `[simulação]`, a meta de palavras e quantos valores serão falados (teto de 9 em um capítulo e 25 no vídeo). Diga também qual dos formatos de `referencia-roteiro.md` o vídeo segue.
5. **Contraditório (mínimo 2):** perguntas que um cético faria de verdade ("mas e se...?"), incluindo o melhor argumento a favor do modelo (*steelman*).
6. **Blocos opcionais omitidos:** se deixar de fora caso histórico, metáfora ou vilão sistêmico, diga o motivo em 1 linha.

### Passo 2 — Roteiro final (`roteiros/<id>-<n>-<capitulo>.txt`)
Só rode após aprovação do Passo 1. Grave um arquivo por capítulo. Linhas começando com `#` não são narradas (`# TELA:`, `# Fonte:`, `# matriz.md:`, `# resultado.json:`).

## Regras de estrutura e conteúdo
- **Zero saudação ou apresentação de canal:** os primeiros 15–20 s abrem em uma cena concreta com alguém dentro, em uma situação que o espectador reconhece como sua ou em uma marca que ele conhece e que mudou de situação, em frase corrida. Número entra depois, para servir à pergunta; contraste numérico não abre vídeo.
- **Unidade de análise visível:** ancore o raciocínio em uma unidade concreta (1 pedido, 1 ciclo, 1 loja, 1 contrato) antes de escalar para médias, setor ou total das empresas. No Modo A, a comparação entre empresas vem depois de uma unidade que explique o mecanismo.
- **Fidelidade e transparência:** caso real só com fonte (link e data) presente no `pesquisa.md`. O que estiver marcado `[atribuir]` diz na fala de quem é a informação ("segundo o fundador", "a empresa diz"). Sem dado real, trate explicitamente como simulação na fala e em `# TELA:`. Nunca invente caso, contrato ou número.
- **Patrocínio / pausa de planilha:** nunca segure a planilha por 30–60 s no meio do roteiro. Se houver patrocinador, posicione imediatamente *antes* da resposta mais surpreendente. A planilha entra apenas como menção rápida (até 5 s) no capítulo final, com o link na descrição e sem tom imperativo.
- **Aviso legal fora da locução:** frases como "não é recomendação personalizada" vão **apenas** em `# TELA:`. Na fala, no máximo uma ressalva natural e breve ("esses números mudam de cidade pra cidade").
- **Fechamento em fato apurado:** termine com um fato do episódio que inverta a premissa inicial, mostre o problema que ainda falta resolver ou abra o do próximo vídeo. Não especule sobre o futuro das empresas nem use tom de conclusão escolar.

## Regras de voz natural e síntese de áudio (vídeo inteiro)
- **Escreva para o ouvido, não para o olho:** a regra de fluidez vale do primeiro ao último capítulo, não só na abertura.
- **Corte o *staccato*:** evite frases isoladas de 1 a 3 palavras para forçar drama ("Errado.", "Você.", "Verdade.", "Quase nada."). No máximo 2 ou 3 no vídeo inteiro. Ligue ideias da mesma respiração com conjunções e orações subordinadas naturais ("mas", "porque", "então", "o que", "enquanto"), sem usar travessão, dois-pontos ou "só que" como muleta recorrente.
- **Orçamento de números:** até 25 valores falados no vídeo e 9 no capítulo mais carregado; os outros ficam perto de 3 ou 4. O que passar disso vai para a tela ou sai. Anos não contam.
- **Números legíveis em áudio:** evite empilhar 3 ou mais números novos em uma frase curta, mas prefira períodos integrados com orações subordinadas a picar o texto em fragmentos. Sempre que ajudar, ancore o valor em uma referência concreta.
- **Tom de conversa, não de telejornal:** escreva como uma pessoa conta a história a um amigo, não como um apresentador lendo o jornal da noite. Use "pra", "pro", "aí", "a gente", "tem" (no lugar de "há"), "o BlaBlaCar" em vez de "a empresa" sempre que der, e frases que soam ditas em voz alta. Fuja de palavras e moldes de manchete ("apenas", "em vigor", "no meio do caminho", "fica a dúvida de", "este vídeo tenta responder"). Exemplo do autor: em vez de "Fica a dúvida de como eles ganham dinheiro apenas conectando motoristas e caroneiros", escreva "Mas eu sempre fiquei com a dúvida de como o BlaBlaCar fazia pra ganhar dinheiro" (primeira pessoa só se for verdade) ou "Você também já se perguntou como eles ganham dinheiro?". Informal não é desleixado: sem gíria, sem erro de propósito e sem "né?" a cada frase. Teste final: leia em voz alta; se soar como locução de jornal, reescreva. Substitua jargão financeiro ou corporativo ("receita mensal recorrente", "churn", "capex", "G&A") pelo efeito prático em linguagem comum (ex.: "garantir a receita por mais tempo"). Evite imperativos de apostila ("Digamos que", "Repare que", "Some as duas coisas", "Alguém pode dizer que"), dois-pontos catafórico ("conhece o roteiro:", "a resposta é simples:"), pivôs de efeito ("mas a verdade é..."), regra de três ou anáfora decorativa ("sem X, sem Y e sem Z"), sumário do que virá ou anúncio de método ("vou fazer essa conta", "separando dado de estimativa"; dizer a pergunta do vídeo e antecipar um fato que vem logo é permitido) e clichês de IA.
- **Varie as entradas das objeções:** proibido repetir molde fixo de FAQ (pergunta seca -> resposta seca -> ressalva).
- **Não narre o gráfico:** evite "dessa barra" ou "como mostra a tabela". O áudio precisa fazer sentido mesmo sem olhar para a tela.

## Passe final obrigatório antes de entregar
Releia apenas o texto falado (ignorando linhas `#`) e confira:
1. Não há mais de 3 frases isoladas de 1–3 palavras no roteiro todo.
2. Nenhum número diverge da conta ou do `pesquisa.md`.
3. Todas as lacunas/estimativas estão marcadas como hipótese ou simulação.
4. A abertura passa no teste de exclusão (apagar a primeira frase quebra a ligação com a segunda) e o texto cumpre `references/diretrizes-estilo.md` (sem jargão evitável, sumário do que virá, dois-pontos catafórico ou antítese de efeito).
5. Rode `node scripts/contar-roteiro.mjs roteiros/<id>-*.txt` e informe ao autor palavras, caracteres e valores por capítulo e no total. Se o orçamento de números falhar, corte antes de entregar.
6. Rode a rubrica (`.claude/evals/prompt.md`) no roteiro inteiro, em um subagente que recebe só os arquivos indicados nela. O item 17 fica pendente. Corrija os `FAIL` de frase, número ou fonte e rode de novo uma vez. `FAIL` de tese ou estrutura (itens 1, 7, 9, 11, 19 e 20) vai para o autor antes de reescrever.
7. Grave `episodios/<id>/teste-leigo.md`, pronto para colar: a "Instrução para o leitor" de `.claude/evals/leitor-leigo.md` e o texto falado (`contar-roteiro.mjs --texto`), sem critério, tese ou contexto. Entregue ao autor o roteiro, o laudo da rubrica e esse arquivo, e espere o laudo do leitor leigo. Não rode o leitor leigo nesta conversa.
8. Com o laudo do leitor leigo, aplique o critério e feche o item 17. O leitor leigo roda uma vez só: só trava por pergunta errada, reconto sem a ideia central ou termo/conta essencial não entendido; o resto vai ao autor como sugestão. Corrija o que travou numa rodada e não repita o leitor leigo. Se o roteiro mudar além de frases soltas, rode só a rubrica de novo. Nada é narrado antes de o autor aprovar o roteiro inteiro.
9. Com o roteiro aprovado, sugira gerar **primeiro apenas a abertura** (`npm run narrar -- <id>-1-abertura`) para ouvir o ritmo.