# 002 — Arquitetura (Passo 1; números atualizados em 24/12/2026)

Episódio: `episodios/002-academia-vazia/` (Caminho 3). Fontes lidas: `pesquisa.md` (atualizada em 24/12/2026), `resultado.json` e os três `cenarios/*/resultado.json`. Nenhum capítulo foi escrito.

> **Atualização de 24/12/2026 (aprovada com ajustes).** Título escolhido: opção B. Thumb curta: "1.683" e "2.371", legenda "média: 2.850". O IR do CDB passou a 15% (prazo acima de 720 dias): CDB de R$ 60.914,70/mês. Números novos do `resultado.json`: alunos pra empatar 1.683 (52%), 1.733 (50%), 1.870 (45%), 2.371 (proxy); sobra no proxy R$ 31.337 (R$ 3.380 com −15% de alunos); retorno 37,4 / 39,2 / 44,3 / 68,3 meses. **A tabela da seção 4 e o texto abaixo já foram atualizados para o IR de 15%.** Academias: 2.084 é a rede inteira em 16 países; 2.048 é só a marca Smart Fit (release 4T25, quadro "Evolução da rede").

## 1. Título e thumbnail (3 opções, nenhuma usa o ângulo antigo)

Regras da thumb: fundo #161616, texto #F2F1EE, sem ícone nem degradê, verde e vermelho só nos números.

| | Título | Thumbnail | Cuidado |
|---|---|---|---|
| **A** | Margem de 52%: a academia que ainda pode perder pro CDB | "52%" grande em cinza claro, ao lado "24,6%" em vermelho. Legenda: "depois da sede e da manutenção" | 24,6% é o proxy (31,7% − 7,1%), estimativa minha. Marcar "estimativa" |
| **B (recomendo)** | R$ 6,3 milhões numa academia: quantos alunos pra bater o CDB? | "1.683" em verde e "2.371" em vermelho, legenda "alunos pra empatar com o CDB. A média é 2.850" | Os dois números vêm do modelo. A pergunta do título é respondida com faixa, não com dado da empresa |
| **C** | Smart Fit tem 2.048 academias. Uma rede de 60 pediu recuperação judicial | "2.048 × 60" em cinza claro, sem verde nem vermelho | Não insinuar causa: a pesquisa não sabe a composição da dívida nem se a evasão pesou |

A recomendação é a B porque é a que o `resultado.json` responde de forma direta. A escolha é sua.

## 2. Tese anti-óbvia (1 frase)

Uma academia pode mostrar margem de unidade de 50% a 52% e ainda empatar com o CDB, porque essa margem é medida antes da sede e do capex: depois delas (proxy de 24,6%) a academia só passa do CDB com 2.371 alunos, e uma queda de cerca de 17% na base zera a sobra.

Mecanismo: escala e preço sustentam a conta (ticket +13% com base média +3% no Brasil, 4T25), só que o capex por unidade sobe (R$ 5,9 mi para R$ 6,3 mi) e a folga sobre o CDB é fina na visão depois da sede.

Quem fica com o risco: o aluno que sai cedo paga multa de 20% (Fit e Black); o dono do capital carrega R$ 6,3 mi e aluguel fixo. Não há vilão.

## 3. Alvo

8 a 12 min, 1.200 a 1.700 palavras faladas (meta: cerca de 1.500, ~9.000 caracteres sem linhas `#`). Seis capítulos.

## 4. Planta: margem bruta caixa x proxy EBITDA (o contraste central)

Números do cenário provável (2.850 alunos, ticket R$ 131,58, receita R$ 375.003/mês, CDB do capital de R$ 6,3 mi = R$ 60.915/mês). Todos os cenários são **[simulação]** sobre uma academia média.

| Visão | Margem usada | Alunos pra empatar com o CDB (`empatandoCdb`) | Sobra além do CDB/mês | Retorno simples | Sobra com −15% nos alunos |
|---|---|---|---|---|---|
| Bruta caixa, maduras 3T25 | 52% | 1.683 | R$ 107.462 | 37,4 meses | R$ 68.087 (48,8 meses) |
| Bruta caixa, maduras 3T26 | 50% | 1.733 | R$ 99.962 | 39,2 meses | R$ 61.712 (51,4 meses) |
| Estresse (hipótese do autor) | 45% | 1.870 | R$ 81.212 | 44,3 meses | R$ 45.774 (59,1 meses) |
| **Proxy EBITDA 31,7% − 7,1% de manutenção** | 24,6% | **2.371** (R$ 311.951/mês de receita) | **R$ 31.337** | **68,3 meses** | **R$ 3.380 (98,0 meses)** |

Leitura para o roteiro, tirada direto do JSON do proxy:
- 2.371 alunos é 83% da base média de 2.850. A academia precisa manter 4 em cada 5 alunos só pra empatar com o CDB.
- Com −15% (2.422 alunos) ainda passa do CDB, por R$ 3.380/mês. A sobra zera com queda de cerca de 17% (1 − 2.371 ÷ 2.850; conta minha em cima do JSON).
- Nos 52%, a mesma queda de 15% deixa R$ 68.087/mês de sobra. A diferença entre os dois mundos é só de onde se mede a margem.
- A bruta caixa é **antes** de vendas, G&A e sede; o EBITDA ajustado é **depois**. As duas são pré-IFRS 16 (já descontam o aluguel pago em caixa). Os 7,1% são o capex de manutenção sobre a receita das maduras.
- Efeito da queda de 15%: pessoal tratado como variável é otimista (a equipe não encolhe junto com a base). Dito na fala uma vez, e em `# TELA:`.

## 5. Mapa dos capítulos

### 1 — Abertura (meta: 190 palavras)
- **Função:** prender com cena cotidiana e já mostrar o contraste numérico. Sem saudação.
- **Abre:** "Quem já tentou cancelar academia sabe: tem que ir lá, assinar, e ainda paga mais 30 dias." Em seguida, 1 academia: R$ 375 mil por mês de receita, 52 de cada 100 reais sobrando na unidade, R$ 6,3 mi pra abrir.
- **Pergunta que deixa:** com margem dessas, por que a conta poderia empatar com um CDB?
- **Dados:** cancelamento presencial com aviso de 30 dias e possível cobrança do período (FAQ Smart Fit, lido em 22/12/2026); 52% e R$ 4,5 mi por unidade (3T25); capex R$ 6,3 mi (2025).
- **[simulação]:** a receita mensal de R$ 375 mil é R$ 4,5 mi ÷ 12, média anualizada.
- **TELA:** só o nome da unidade de análise ("1 academia Smart Fit, média") e o aviso legal curto. Aviso legal só aqui e no fechamento, nunca na fala.

### 2 — A conta da unidade (300)
- **Função:** montar a conta que parece máquina de dinheiro.
- **Responde:** "e a academia ganha do CDB?" Responde que sim, com folga.
- **Dados:** cenário provável de 52%: lucro de R$ 168.377/mês depois da manutenção, contra R$ 60.915 do CDB; sobra de R$ 107.462; 1.683 alunos já empatam, e a média é 2.850; retorno em 37 meses. Cascata de R$ 100 vai em `# TELA:` (52 sobram, 7 vão pra manutenção).
- **[simulação]:** ticket de **R$ 131,58** é estimativa (R$ 4,5 mi ÷ 2.850 ÷ 12) e mistura países, planos e TotalPass; o site mostra R$ 99,90 a R$ 159,90 de tabela. Dizer "cerca de R$ 130 por aluno". Os 2.850 alunos são conta minha (4.187 mil ÷ 1.471). Pessoal e consumo como variáveis (30% da receita) e ocupação rígida em 18% (estimativa minha sobre o grupo).
- **Limite:** sem maturação, IR/CSLL, juros de dívida e capital de giro (zerado por falta de dado). Dito ao fim do capítulo, em tom de conversa.

### 3 — Mas essa margem é de quê? (310)
- **Função:** virar a conta. Primeira objeção forte do cético.
- **Abre:** "52% é margem de unidade, não da empresa."
- **Dados:** bruta caixa = antes de vendas, G&A e sede; EBITDA ajustado do grupo 31,7% em 2025 (release 4T25, 11/03/2026); menos 7,1% de manutenção = proxy. `empatandoCdb` do proxy: **2.371 alunos** (R$ 311.951/mês), sobra de R$ 31.337 com a base média, retorno de 68 meses. Cruzar com 50% (1.733) e 45% (1.870) numa tabela em `# TELA:`.
- **[simulação]:** o proxy usa o EBITDA do grupo (inclui TotalPass, "Outras" e a sede) como aproximação de "unidade depois da sede"; não é dado de unidade. Dizer isso na fala.
- **Limite:** 3T26 com 50% usa a receita de 3T25 (R$ 4,5 mi); ver pendência na seção 8.

### 4 — Então por que a rede segura? (330)
- **Função:** *steelman* e mecanismos reais, e depois a ressalva que mantém a tensão.
- **Abre:** "Se a conta é essa, por que a Smart Fit abriu 275 academias próprias em 2025?"
- **Steelman (dados):** maturação previsível (vintage 2023 em 53%, 2024 em 54% no 4T25/3T26); capex de manutenção conhecido; economia de cerca de 20% nas obras novas (3T25); fidelidade de 12 meses com multa de 20% sobre o período restante nos planos Fit e Black (o Smart não tem); cancelamento presencial com 30 dias; TotalPass com 12% da receita das próprias no Brasil e 15% da frequência, **fora da base de alunos**; ticket +13% com base média +3% e receita +17% no Brasil no 4T25.
- **Ressalvas que mantêm a tensão:** capex de R$ 5,9 mi pra R$ 6,3 mi (cerca de +7%); base de fim de período no Brasil −2% sobre o 3T25 (rede inteira); churn das maduras "um pouco pior" em set/2025 (sem número); maduras no Brasil em 47% a 49% (dito no call, FRE não lido); bruta caixa de 52% para 50% no 3T26. O modelo trava o ticket em R$ 131,58: **não projeta aumento de preço**.
- **[simulação]:** a queda de 15% é hipótese do autor, não dado da empresa. Aqui entra a frase de que tratar pessoal como variável é otimista, e a queda de ~17% que zera a sobra no proxy.
- **Observação:** o capex da Smart Fit é financiado de outra forma que o dinheiro de uma pessoa. O CDB é a régua de quem tem R$ 6,3 mi parado, não a régua da empresa. Uma frase só.

### 5 — Quem não chegou lá (250)
- **Função:** o contraste de escala com um caso real que quebrou. Terceira objeção: "e quando dá errado?"
- **Dados:** Engenharia do Corpo: recuperação judicial protocolada em 03/12/2026, deferida em 04/12; R$ 190,9 mi de dívida, cerca de 60 unidades, 150 mil alunos ativos, 29 empresas do grupo, nem todas as unidades (Jornal do Comércio, 07 e 09/12/2026, só o início público). Contas minhas: cerca de 2.500 alunos por unidade (contra 2.850 da Smart Fit) e cerca de R$ 3,2 mi de dívida por unidade. Smart Fit: 2.048 unidades no 4T25, 80,7% próprias.
- **O que dizer:** alunos por unidade na mesma ordem de grandeza; o que muda é escala e juros. As causas citadas pela empresa ("pandemia, enchentes no RS e juros elevados") são versão dela. CDI de 13,65% a.a. (BCB, 18/12/2026) é o mesmo juro que levanta a régua do CDB e encarece dívida: ligação **interpretação minha**, marcada como tal.
- **Limite explícito:** **composição da dívida da Engenharia do Corpo (aluguel, banco ou fornecedor) está fora do trecho público**; não usar o caso como prova de que evasão quebra o modelo.
- **Nota lateral (Bluefit), cerca de 50 palavras:** em 2021, 10 de 83 unidades na Grande São Paulo fecharam numa disputa com o master franqueado; segundo a matéria, "o motivo não foi a queda no número de usuários" (TradeMap, 17/12/2021). Serve só pra mostrar que contrato também quebra unidade. Sem valores.

### 6 — Fechamento (120)
- **Função:** inverter a premissa. A pergunta não era "academia dá lucro?", era "quanta queda de alunos a conta aguenta antes de empatar com o CDB?".
- **Dados:** 17% de folga no proxy, 15% de queda como estresse, 37 a 68 meses de retorno simples nos cenários.
- **Planilha:** menção de até 5 s, link na descrição, sem tom imperativo.
- **Conclusão: do autor (regra 7).** Em 24/12/2026 o autor ditou a direção do fechamento: inverter a premissa com "mais de quatro em cada cinco alunos só pra empatar com a renda fixa" (2.371 ÷ 2.850 = 83%) e perguntar quem entra nesse jogo sem nascer gigante, com o dinheiro tão caro. A leitura dos juros segue marcada como leitura do autor em `# TELA:`; a ressalva (inflação esperada, risco fiscal e de crédito) impede cravar a causa da recuperação judicial.
- **TELA:** aviso padrão (valores variam por cidade e por unidade, não é recomendação personalizada nem promessa de lucro).

Soma das metas: 190 + 300 + 310 + 330 + 250 + 120 = **1.500 palavras**.

## 6. Cadeia de objeções (mínimo 3, entradas variadas)

1. "52% é margem de quê?" (cap. 3): responde com bruta caixa x EBITDA e o proxy.
2. "Se rende tão pouco assim, por que abrem 275 por ano?" (cap. 4, *steelman*): maturação, preço, TotalPass, multa e manutenção conhecida; a régua do CDB não é a da empresa.
3. "Queda de 15% não é exagero?" (cap. 4): é estresse, não previsão. Contexto: base de fim de período −2% e churn pior em set/2025, sem número. A sobra zera perto de 17%.
4. "E quem quebrou, quebrou por quê?" (cap. 5): não sabemos a dívida nem a evasão.
5. "E o preço que sobe?" (cap. 4): o modelo não projeta preço; é limite, não prova.

Varie a forma: pergunta aberta, afirmação do cético, dado que provoca a dúvida. Sem molde fixo de FAQ.

## 7. Onde cada `[simulação]` e limite entra

| Item | Capítulo | Como aparece |
|---|---|---|
| Ticket R$ 131,58 (estimativa) | 2 | fala: "cerca de R$ 130"; TELA: "estimativa" |
| 2.850 alunos por unidade (conta minha) | 1, 2 | fala: "cerca de 2.850" |
| Pessoal variável (otimista) | 2, 4 | fala curta + TELA |
| Ocupação rígida 18% (estimativa minha) | 2 | TELA |
| Queda de 15% (hipótese do autor) | 4 | fala e TELA |
| Sem maturação (cerca de 24 meses) | 2, 3 | fala curta no fim do cap. 2 |
| Sem IR/CSLL, sede rateada (exceto no proxy), juros de dívida, capital de giro | 2, 3 | fala curta + TELA |
| Capex R$ 6,3 mi sem ponto comercial nem pré-operacional | 1, 4 | TELA |
| Proxy EBITDA = aproximação do grupo | 3 | fala e TELA |
| Dívida da Engenharia do Corpo (composição fora do público) | 5 | fala e TELA |

## 8. Pendências que preciso que você decida ou saiba

1. **3T26 (50%) com receita do 3T25.** A release diz R$ 2,5 mi de lucro bruto a 50%, o que implica cerca de R$ 5,0 mi de receita por unidade, não R$ 4,5 mi. O cenário `madura-50-3t26` mantém R$ 4,5 mi. No roteiro eu trato os 50% só como sensibilidade de margem, não como foto do 3T26. Se preferir, recalculo o cenário.
2. **IR do CDB (resolvido em 24/12/2026).** O modelo passou a usar 15% (prazo acima de 720 dias): CDB de R$ 60.914,70/mês. Os números desta arquitetura já estão no IR de 15%.
3. **Maduras no Brasil (47% a 49%)** vem do call e o FRE não foi lido. Uso como ressalva, não como número principal.
4. **Textos antigos no `resultado.json`** (a frase "margem fecha em 52% de propósito" repetida nas variantes) não valem para as variantes. Não afeta o roteiro.
5. **Conclusão do capítulo 6:** direção ditada pelo autor em 24/12/2026 (ver cap. 6); segue sendo dele.
6. **Narração:** nada será gerado antes da sua aprovação do roteiro e do custo. Quando houver, primeiro só a abertura (`npm run narrar -- 002-1-abertura`).

## 9. Blocos opcionais omitidos (motivo em 1 linha)

- **Tese de frequência / "ninguém aparece":** sem dado primário atual (só 2021, de busca).
- **Aluguel por m² (FipeZAP):** índice de sala até 200 m², não serve pra academia.
- **Circular de Oferta de Franquia:** não achei documento público; a Smart Fit é 80,7% própria.
- **México e outros países, vintages em detalhe:** peso demais pra 8 a 12 min; vintage entra só no *steelman*.
- **Metáfora forçada:** a unidade concreta (1 academia) já ancora a conta.
- **Mediação de 2020-2021 (16 mil casos):** é de pandemia, não prova a regra de hoje; fica só como contexto se você quiser.

## 10. Fontes por trecho (link, data, tipo)

- Release 4T25, 11/03/2026, primária, lida: [PDF](https://api.mziq.com/mzfilemanager/v2/d/757d3905-6a2d-496a-bbb0-32ddd17de6a0/544a3617-557a-963c-e276-3ea9cc4f7243?origin=2). Capex, EBITDA 31,7%, ocupação, vintages, TotalPass, ticket.
- Release 3T26, 04/11/2026, primária, trechos: [Investidor10](https://investidor10.com.br/acoes/link_comunicado/SMFT3/51808). 50% e R$ 2,5 mi.
- Transcrição 3T25, 07/11/2025, primária, lida: [link](https://api.mziq.com/mzfilemanager/v2/d/757d3905-6a2d-496a-bbb0-32ddd17de6a0/9bc83822-4db2-9882-8c8a-803dff6d33f4?origin=1). 52%, R$ 4,5 mi, manutenção 7,1%, churn.
- Planos e FAQ Smart Fit, 22/12/2026, primária, lida: [planos](https://smartfit.com.br/planos). Termo de adesão não lido (404).
- Engenharia do Corpo: [JC, 07/12/2026](https://www.jornaldocomercio.com/economia/2026/12/1273108-rede-gaucha-de-academias-engenharia-do-corpo-entra-em-recuperacao-judicial.html) e [09/12/2026](https://www.jornaldocomercio.com/economia/2026/12/1273457-engenharia-do-corpo-veja-quais-unidades-da-rede-de-academias-estao-envolvidas-na-recuperacao-judicial.html), secundária, só o início.
- Bluefit: [TradeMap, 17/12/2021](https://trademap.com.br/noticias/news-2498448), secundária, lida.
- CDI 13,65% a.a.: BCB, série 4389, 18/12/2026.
