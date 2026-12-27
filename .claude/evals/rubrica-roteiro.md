# Rubrica binária de eval — Roteiro (Negócios Reais)

## Como executar (obrigatório)
- Rode sempre em **sessão limpa ou subagente separado** — quem escreveu o roteiro não pode dar o veredito.
- Leia apenas: os arquivos avaliados (`roteiros/<id>-*.txt` ou `arquitetura.md`), `episodios/<id>/pesquisa.md` e a conta do episódio (`episodios/<id>/matriz.md` no Modo A, `episodios/<id>/resultado.json` no Modo B).
- Na `arquitetura.md`, avalie apenas os itens 1, 7, 9 e 11, usando a ponte do gancho, a cadeia de objeções e o mapa dos capítulos. Os demais recebem `N/A`.
- Cada item recebe apenas **`PASS`** ou **`FAIL`** (sem "parcial" nem nota de 0 a 10).
- Todo `PASS` ou `FAIL` precisa vir acompanhado de **trecho literal** ou **contagem exata** que prove o resultado.
- **Critério de liberação para narração:** zero `FAIL` nos itens marcados com **[CRÍTICO]** e no máximo 1 `FAIL` nos demais.

---

## Bloco A — Tese e evidência
1. **[CRÍTICO] Tese anti-óbvia:** desmonta uma crença popular com mecanismo econômico ou sistema de incentivos (e não apenas um lembrete básico de contabilidade/finanças pessoais, como "lembre de descontar seu salário")?
2. **Unidade de análise concreta:** ancora as contas em 1 unidade específica (pedido, ciclo, aluno/mês, loja, contrato) antes de escalar para médias setoriais ou totais das empresas? *(Vale nos dois modos.)*
3. **[CRÍTICO] Casos reais nomeados:** apresenta pelo menos 2 marcas/empresas reais com período, número e fonte presente no `pesquisa.md`? *(Se não houver casos reais no dossiê, só passa se o autor aprovou explicitamente usar simulação.)*
4. **[CRÍTICO] Origem clara nos pilares:** o que derruba a tese se estiver errado tem fonte com link e data e segunda busca registrada no `pesquisa.md`, e toda informação marcada `[atribuir]` (ou `[fonte interessada]`, nos dossiês antigos) diz na fala de quem ela é? *(Fonte secundária não reprova.)*
5. **Steelman presente:** traz o melhor argumento real a favor do modelo de negócio (com evidência), sem tom de crítica rasa?
6. **[CRÍTICO] Transparência de hipótese/recorte:** todo item marcado como `estimativa`, `conta minha`, `busca`, `lacuna` ou listado em `simulacoes` está explicitamente avisado como hipótese ou simulação?

## Bloco B — Estrutura e retenção
7. **[CRÍTICO] Abertura com ponte lógica:** além de não ter saudação, leia as 3 primeiras frases em sequência e aplique o **teste de exclusão**: se apagar a primeira frase, a segunda perde sentido ou conexão causal? Se a cena inicial puder ser removida sem quebrar a entrada da pergunta do vídeo, marque `FAIL` e cite as duas frases. Marque `FAIL` também se a abertura for um contraste de números, sem cena nem situação do espectador.
8. **Volume dentro da faixa:** contando apenas o texto narrado (sem linhas `#`), o total está entre **1.200 e 1.700 palavras** (alvo de 8–12 min)? *(Se o autor pediu formato curto/piloto, registre `N/A` com justificativa.)*
9. **Objeções variadas:** existem pelo menos 3 objeções reais ("mas e se...?") respondidas com dado ou caso, sem repetir o mesmo molde pergunta seca → resposta seca → ressalva?
10. **Sem pausa morta de planilha:** não existe instrução para segurar planilha/tabela por 30 s ou mais no meio do vídeo (planilha só como menção rápida no fim, até ~5 s)?
11. **Fechamento em fato apurado:** termina com um fato presente no dossiê que inverte a premissa inicial ou puxa o problema concreto do próximo vídeo, sem previsão sobre o futuro das empresas nem tom de conclusão escolar?

## Bloco C — Voz natural e áudio sintético (ignorar linhas `#`)
12. **[CRÍTICO] Limite de *staccato*:** conte todas as frases isoladas de 1 a 3 palavras no roteiro inteiro (ex.: "Errado.", "Você.", "Verdade.", "Quase nada."). O total é **<= 3**?
13. **Zero leitura literal da tela:** não há expressões que dependem da imagem para fazer sentido ("dessa barra", "nessa tabela", "aqui do lado")?
14. **[CRÍTICO] Aviso legal fora da fala:** frases jurídicas ("não é recomendação personalizada", "nada aqui é recomendação") aparecem **apenas** em linhas `# TELA:`, nunca na locução?
15. **[CRÍTICO] Limpeza estilística (`diretrizes-estilo.md`):** leia o texto procurando *padrões estruturais*, não só palavras soltas. Marque `FAIL` se houver **2 ou mais ocorrências somadas** de: (a) pivô adversativo de impacto ("só que a conta que importa é...", "mas a verdade é..."), (b) dois-pontos catafórico para criar revelação ("conhece o roteiro: ...", "o problema é um só: ..."), (c) regra de três ou anáfora decorativa ("sem X, sem Y e sem Z"), (d) anúncio do plano do vídeo ("vou fazer essa conta", "vou mostrar", "separando dado de estimativa"), (e) antíteses/paralelismos artificiais ("não é sobre X, é sobre Y", "não apenas X, mas também Y"), (f) gerúndio conclusivo genérico ou pergunta retórica decorativa, além de clichês de IA ("vamos mergulhar", "o segredo é", "e é aí que entra"). Cite literalmente cada ocorrência encontrada.
16. **[CRÍTICO] Números consistentes e legíveis em áudio:** confira se todo valor narrado bate com a conta do episódio ou com o `pesquisa.md`. Só marque `FAIL` por excesso de números se uma única frase exigir memorizar 3 ou mais valores quantitativos novos ao mesmo tempo (datas de referência como "em 2025" e razões naturais não obrigam a picar a frase em fragmentos).