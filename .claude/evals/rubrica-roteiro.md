# Rubrica binária de eval — Roteiro (Negócios Reais)

## Como executar (obrigatório)
- Rode sempre em **sessão limpa ou subagente separado** — quem escreveu o roteiro não pode dar o veredito.
- Leia apenas: os arquivos avaliados (`roteiros/<id>-*.txt` ou `arquitetura.md`), `episodios/<id>/pesquisa.md` e a conta do episódio (`episodios/<id>/matriz.md` no Modo A, `episodios/<id>/resultado.json` no Modo B), `diretrizes-estilo.md` (item 15) e, para o Bloco D, o laudo do leitor leigo e a saída do contador.
- Na `arquitetura.md`, avalie apenas os itens 1, 7, 9, 11 e 19, usando a ponte do gancho, o contraditório e o mapa dos capítulos. Os demais recebem `N/A`.
- Cada item recebe apenas **`PASS`** ou **`FAIL`** (sem "parcial" nem nota de 0 a 10).
- Todo `PASS` ou `FAIL` precisa vir acompanhado de **trecho literal** ou **contagem exata** que prove o resultado.
- Antes da rubrica, rode `node scripts/contar-roteiro.mjs roteiros/<id>-*.txt` e o leitor leigo (`.claude/evals/leitor-leigo.md`). Os resultados entram como prova do Bloco D.
- **Critério de liberação para narração:** zero `FAIL` nos itens marcados com **[CRÍTICO]** e no máximo 1 `FAIL` nos demais.

---

## Bloco A — Tese e evidência
1. **[CRÍTICO] Tese com tensão:** o vídeo se apoia em uma destas bases, explicada por um mecanismo ou por incentivos? (a) uma crença popular que os fatos derrubam; ou (b) dois lados com interesses que não cabem juntos (ex.: o acionista ganha e o passageiro perde), ou uma ambição que esbarra em um obstáculo concreto. Lembrete de contabilidade ("juros reduzem o lucro", "desconte seu salário") e comparação de indicadores não contam. Cite o trecho em que a tensão aparece.
2. **Unidade de análise concreta:** ancora as contas em 1 unidade específica (pedido, ciclo, aluno/mês, loja, contrato) antes de escalar para médias setoriais ou totais das empresas? *(Vale nos dois modos. Use `N/A` se o vídeo não faz conta nenhuma.)*
3. **[CRÍTICO] Casos reais nomeados:** apresenta pelo menos 2 marcas/empresas reais com período, número e fonte presente no `pesquisa.md`? *(Se não houver casos reais no dossiê, só passa se o autor aprovou explicitamente usar simulação.)*
4. **[CRÍTICO] Origem clara nos pilares:** o que derruba a tese se estiver errado tem fonte com data e uma segunda busca registrada no `pesquisa.md` ("conferido em: ..."), e toda informação marcada `[atribuir]` (ou `[fonte interessada]`, nos dossiês antigos) diz na fala de quem ela é? *(Fonte secundária não reprova. Balanço auditado ou documento oficial dispensa a segunda busca, mesmo quando o arquivo foi enviado pelo autor.)*
5. **Steelman presente:** traz o melhor argumento real a favor do modelo de negócio (com evidência), sem tom de crítica rasa?
6. **[CRÍTICO] Transparência de hipótese/recorte:** todo item marcado como `estimativa`, `conta minha`, `busca`, `lacuna` ou listado em `simulacoes` está avisado? Hipótese, estimativa e simulação são avisadas na fala. Conta simples sobre número publicado pode ser avisada só em `# TELA:`. Se a conta deixa de fora algo que mudaria a conclusão, a fala diz.

## Bloco B — Estrutura e retenção
7. **[CRÍTICO] Abertura com ponte lógica:** além de não ter saudação, leia as 3 primeiras frases em sequência e aplique o **teste de exclusão**: se apagar a primeira frase, a segunda perde sentido ou conexão causal? Se a cena inicial puder ser removida sem quebrar a entrada da pergunta do vídeo, marque `FAIL` e cite as duas frases. Se a abertura for uma marca conhecida, troque o teste de exclusão por este: o fato novo que justifica o vídeo aparece nos primeiros 10% das palavras. Nos dois casos, marque `FAIL` se a abertura for um contraste de números, sem cena, sem situação do espectador e sem uma marca conhecida que mudou de situação.
8. **Volume dentro da faixa:** contando apenas o texto narrado (sem linhas `#`), o total está entre **1.200 e 1.700 palavras** (alvo de 8–12 min)? *(Se o autor pediu formato curto/piloto, registre `N/A` com justificativa.)*
9. **Contraditório:** há pelo menos 2 objeções ou versões em disputa ("mas e se...?", a defesa da empresa contra a do governo) respondidas com dado, caso ou a versão do outro lado, sem repetir o mesmo molde pergunta seca → resposta seca → ressalva? A objeção pode vir sem ponto de interrogação e não conta como pergunta retórica no item 15.
10. **Sem pausa morta de planilha:** não existe instrução para segurar planilha/tabela por 30 s ou mais no meio do vídeo (planilha só como menção rápida no fim, até ~5 s)?
11. **Fechamento em fato apurado:** termina com um fato presente no dossiê que inverte a premissa inicial ou deixa claro o problema que a empresa ainda precisa resolver, ou puxa o problema concreto do próximo vídeo, sem previsão sobre o futuro das empresas nem tom de conclusão escolar? A inversão vem do fato, e não de uma frase de efeito (que o item 15 reprova).

## Bloco C — Voz natural e áudio sintético (ignorar linhas `#`)
12. **[CRÍTICO] Limite de *staccato*:** conte todas as frases isoladas de 1 a 3 palavras no roteiro inteiro (ex.: "Errado.", "Você.", "Verdade.", "Quase nada."). O total é **<= 3**?
13. **Zero leitura literal da tela:** não há expressões que dependem da imagem para fazer sentido ("dessa barra", "nessa tabela", "aqui do lado")?
14. **[CRÍTICO] Aviso legal fora da fala:** frases jurídicas ("não é recomendação personalizada", "nada aqui é recomendação") aparecem **apenas** em linhas `# TELA:`, nunca na locução?
15. **[CRÍTICO] Vícios de texto de IA (`diretrizes-estilo.md`):** leia o texto procurando *padrões estruturais*, não só palavras soltas. Marque `FAIL` se houver **2 ou mais ocorrências somadas** de: (a) antítese ou paralelismo artificial ("não é sobre X, é sobre Y", "não é quem X, é quem Y", "não apenas X, mas também Y"), (b) dois-pontos para criar revelação ("o problema é um só: ..."), (c) regra de três ou anáfora decorativa ("sem X, sem Y e sem Z"), (d) gerúndio conclusivo genérico, (e) pergunta retórica respondida na hora só para dar efeito, (f) clichês ("vamos mergulhar", "o segredo é", "e é aí que entra", "mas a verdade é"). "O problema é que..." diante de um problema real não conta, nem expressão jornalística comum ("calcanhar de Aquiles"). Cite literalmente cada ocorrência.
16. **[CRÍTICO] Números consistentes e legíveis em áudio:** confira se todo valor narrado bate com a conta do episódio ou com o `pesquisa.md`. Só marque `FAIL` por excesso de números se uma única frase exigir memorizar 3 ou mais valores quantitativos novos ao mesmo tempo (uma faixa ou série do mesmo tipo, como três preços de um cardápio, conta como um valor; datas de referência como "em 2025" e razões naturais não obrigam a picar a frase em fragmentos).
21. **Anúncio e suspense honestos:** o texto pode dizer a pergunta do vídeo em até três frases depois do gancho e antecipar que um fato vai mudar a história, se o fato vier no mesmo trecho ou no seguinte. Marque `FAIL` se houver **2 ou mais ocorrências somadas** de: (a) sumário do que virá ("primeiro a margem, depois os juros", "quem carrega a obra, o que o juro faz, quanto dá pra ver"), (b) anúncio de método ("vou fazer essa conta", "separando dado de estimativa"), (c) suspense vazio ("e tem um detalhe", "você não vai acreditar", "o que separa vem depois"). Cite cada uma.

## Bloco D — Interesse
17. **[CRÍTICO] Leitor leigo:** o laudo do leitor leigo passa em todos os critérios de `.claude/evals/leitor-leigo.md`? Cite a pergunta, o ponto de saída e o reconto.
18. **[CRÍTICO] Orçamento de números:** `scripts/contar-roteiro.mjs` termina em `PASS` (até 9 valores falados em um capítulo e 25 no vídeo)? Informe os totais.
19. **[CRÍTICO] História, não relatório:** há uma pessoa ou empresa nomeada que quer ou arrisca algo, e pelo menos uma virada, isto é, um acontecimento depois do qual ela não pode mais fazer o que fazia ou pretendia? Cite as duas passagens. Trocar de um indicador para outro não conta como virada.
20. **Promessa e coerência:** tudo o que a abertura promete aparece no vídeo, a pergunta do começo é a que o fim responde, e nenhum capítulo contradiz outro? Cite o que faltar.
