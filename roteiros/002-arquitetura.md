# 002 — Arquitetura, Modo A (`modelo`) — 24/12/2026

Episódio: `episodios/002-academia-vazia/`. Decisão do autor em 24/12/2026: **o episódio é Modo A**. A tese "Smart Fit vs CDB" e "quantos alunos para empatar com o CDB" saiu inteira (título, gancho, corpo e fechamento). O CDI aparece só como custo do dinheiro (BCB série 4389, 13,65% a.a., 18/12/2026), nunca como comparação de retorno. Versão anterior guardada em `roteiros/_antigo-modo-b/`.

Fontes lidas: `matriz.md` (seções 1 a 7) e `pesquisa.md` (seção 6). `resultado.json`, `cenarios/`, `premissas.json` e `planilha.csv` seguem na pasta do episódio, **mas nenhum número deles entra mais no roteiro** (eram a conta do CDB).

## 1. Auditoria dos números citados na minha resposta anterior

Base: tudo recalculado a partir de números registrados em `matriz.md`. Os PDFs (DFP Smart Fit 2025, DF Selfit 2025) foram lidos na conversa e **não estão no repositório**; o que o repositório prova é o que a matriz registra.

| Métrica | Arquivo | Ano-base | Numerador | Denominador | Resultado | Situação |
|---|---|---|---|---|---|---|
| Selfit, lucro líquido | matriz.md, 3.1 | **2025** | R$ 7,2 mi | R$ 386,1 mi (receita líquida) | **1,9%** | Confirmado, mas é de 2025 e eu omiti o ano na resposta. Em 2024 foi prejuízo de R$ 14,1 mi (÷ 287,5 = −4,9%); em 2023, −R$ 9,2 mi (÷ 203,3 = −4,5%). Sua leitura de prejuízo em 2021–2024 está certa; 2025 é o primeiro lucro da série |
| Selfit, "99,3%" | matriz.md, seção 5 e 3.3 | **2025** | juros da dívida R$ 58,3 mi + juros de arrendamento R$ 29,9 mi = R$ 88,2 mi | EBIT R$ 88,8 mi | **99,3%** | Confirmado como **juros brutos ÷ EBIT de 2025**. **Não é** fatia da dívida indexada ao CDI: nos arquivos, a dívida atrelada ao CDI é 100% (Nota 22), e não há "99,3%" desse tipo em nenhum arquivo |
| Selfit, juros em 2024 | matriz.md, 3.1 | 2024 | resultado financeiro líquido R$ 45,9 mi | EBIT R$ 32,2 mi | **142,4%** | Confirmado (seu cálculo está certo). **Base diferente** do 99,3% (líquido, não bruto). Os "juros de dívida de R$ 30,8 mi" de 2024 **não constam de nenhum arquivo**: fora |
| Selfit, dívida líquida ÷ proxy pós-aluguel | matriz.md, 3.1 | 2025 / 2024 / 2023 | R$ 277,7 mi / 175,0 / 104,7 | R$ 123,6 mi / 55,8 / 48,1 | **2,2x / 3,1x / 2,2x** | Confirmado. O 2,2x vale para **2025 e para 2023**; 2024 é 3,1x. Conta própria. O roteiro usa só 2025 e 2024, cada um com o ano |
| Smart Fit, juros ÷ resultado operacional | matriz.md, 3.3 e 5 | 2025 | R$ 781,2 mi (dívida) + R$ 540,1 mi (arrendamento) = R$ 1.321,3 mi | R$ 1.697,8 mi | **77,8%** | Confirmado (mesma base de juros brutos do 99,3%, mesmo ano). 2024 na matriz: 81,4% |
| Smart Fit, dívida líquida ÷ proxy pós-aluguel | matriz.md, 3.3 | 2025 | R$ 3.875,2 mi (7.477,2 − 3.602,0) | R$ 2.238,2 mi | **1,7x** | Confirmado (2024: 2.838,6 ÷ 1.644,6 = 1,7x) |

**Registro sobre o "99,3%" (sem misturar anos):**
- **2025, Selfit:** 99,3% = juros brutos (dívida R$ 58,3 mi + arrendamento R$ 29,9 mi) ÷ EBIT de R$ 88,8 mi. A matriz registra 100% da dívida de 2025 atrelada ao CDI (Nota 22).
- **2024, Selfit:** a nota de 2024 sobre "~99,3% CDI" refere-se à **composição da dívida em 31/12/2024** (R$ 339,6 mi de R$ 341,85 mi = 99,3%), **não à linha de juros**. Dado do autor; a DF 2024 não foi relida por mim e essa composição não está na matriz.

**Descartado:** "série 2021–2024". A matriz já tem a **DF 2025 da Selfit** (PwC, 27/03/2026, enviada pelo autor), então o ano mais recente é 2025. O roteiro usa 2025 e, quando precisa de contraste, 2024 em frase separada, com o ano à vista. Nunca 2023 junto de 2024.

**Escolha de base no roteiro:** o 77,8% e o 99,3% são juros **brutos** e só existem na matriz para 2025. Para mostrar 2024 e 2025 na Selfit eu preciso do **resultado financeiro líquido**, a única linha nos dois anos. Por isso o roteiro usa **juros líquidos ÷ resultado operacional** nas duas redes: Smart Fit 953,4 ÷ 1.697,8 = **56,2%** (2024: 767,3 ÷ 1.263,6 = 60,7%); Selfit 74,6 ÷ 88,8 = **84,0%** (2024: 142,4%). Uma só base, sem 99,3% e 77,8% misturados na fala. O 99,3% e o 77,8% seguem válidos na matriz.

### Checagem de comparabilidade do resultado operacional (EBIT), 2024 e 2025

Conferido nas DREs consolidadas dos PDFs (DFP Smart Fit, p. 5; DF Selfit, DRE) em 24/12/2026. A `matriz.md` só registra o EBIT, sem esta abertura.

| Item (R$ mi, consolidado) | Smart Fit 2025 | Smart Fit 2024 | Selfit 2025 | Selfit 2024 |
|---|---|---|---|---|
| Resultado operacional antes do financeiro | 1.697,8 | 1.263,6 | 88,8 | 32,2 |
| Equivalência patrimonial dentro do EBIT | −16,1 | −23,9 | não há (consolidado) | não há |
| Outros resultados operacionais líquidos | +5,0 | +0,8 | +0,4 | **−18,9** |
| Resultado financeiro líquido | −953,4 | −767,3 | −74,6 | −45,9 |

- **Mesma base:** nas duas, o EBIT é contábil, depois da depreciação (inclui a do direito de uso) e **antes** de qualquer juro. Os juros de arrendamento ficam no resultado financeiro das duas (Smart Fit R$ 540,1 mi; Selfit R$ 29,9 mi). Pós-IFRS 16 nos dois lados.
- **Equivalência patrimonial:** só aparece na Smart Fit (−R$ 16,1 mi em 2025 e −R$ 23,9 mi em 2024, que é 0,9% e 1,9% do EBIT). Sem ela, a razão juros líquidos ÷ EBIT da Smart Fit seria de 55,6% (2025) e 59,6% (2024), contra 56,2% e 60,7%. **Imaterial.**
- **Item pontual de um lado só:** as outras despesas líquidas de R$ 18,9 mi da Selfit em 2024. **Distorce:** sem elas o EBIT de 2024 seria de R$ 51,1 mi, e a razão cai de **142,4% para 89,8%** (conta própria). Na Selfit, 2025 não tem ajuste equivalente (+R$ 0,4 mi). Os R$ 15,4 mi detalhados na Nota 18 (2024) vêm da DF 2024, via autor. **Tratamento:** ressalva dita no cap. 5 (fala e TELA).
- Outras linhas da Smart Fit (R$ 5,0 mi e R$ 0,8 mi) são pequenas. A DFP também mostra "Outros resultados operacionais" separados da equivalência, sem item pontual relevante.

## 2. Título, gancho e fechamento (a escolha é sua)

| | Título | Observação |
|---|---|---|
| **A (recomendo, decidido em 24/12/2026)** | Academia low-cost: a margem é parecida, o que muda é o tamanho e o custo da dívida | Smart Fit e Selfit carregam a dívida na própria holding; o que separa os lucros é tamanho e custo da dívida, não quem a carrega |
| B (alternativa) | Academia low-cost: margem parecida, lucro diferente — e quem carrega a conta | Mantida como segunda opção |
| C | Duas academias, mesma margem, lucros de 8,8% e 1,9% | Mais direto; números de 2025, contas próprias na margem |

Thumb sugerida (fundo #161616, texto #F2F1EE, sem ícone): "47,7%" e "47,6%" em cinza claro, e embaixo "8,8%" e "1,9%" (verde e vermelho só aqui), legenda "antes dos juros / lucro líquido, 2025".

**Gancho (cap. 1):** duas redes com plano de entrada a partir de R$ 99,90, mesma margem antes do aluguel e dos juros (cerca de 48%, conta minha) e lucro líquido de 8,8% e 1,9%. Sem saudação. Promessa: quem carrega a obra, o que o juro faz com margem parecida, quanto dá pra ver de fora.

**Fechamento (cap. 6), reescrito e aprovado pelo autor em 24/12/2026 (a conclusão é dele, regra 7):** troca o quadro de transparência por "será que a Selfit aguenta essa briga?": 2026 das duas redes (Selfit: 33 aberturas até março, debênture de R$ 142,5 mi em fevereiro, meta de 250 a 300; Smart Fit: capex de quase R$ 2 bi até setembro, mais de 330 aberturas, mais de R$ 3 bi em caixa), crescimento relativo (+37% contra +16%), obra da Selfit perto de R$ 200 mi contra R$ 220 mi disponíveis (conta própria) e payback de cerca de 3 anos (afirmação da empresa). Fecha com "Margem parecida não é conta parecida." Sem CDB, renda fixa, release da Smart Fit como argumento, R$ 150 mi ou BofA. Texto no passado e com "2026" explícito, porque o vídeo vai ao ar em 2027. Os dados estão em `matriz.md` 3.5 e `pesquisa.md` 6.6. A frase antiga sobre "duas dessas quatro redes sem balanço" saiu da fala; Gaviões e Engenharia do Corpo seguem só na abertura e no cap. 2.

## 3. Tese e mecanismo

Tese: na mesma conta feita igual nas duas DFs auditadas de 2025, Smart Fit e Selfit têm margem parecida antes do aluguel e dos juros (47,7% e 47,6%; depois do aluguel, 30,9% e 32,0%, contas próprias). O que as separa vem depois: juros líquidos consomem 56% do resultado operacional de uma e 84% da outra, e a alavancagem é 1,7x contra 2,2x. Parte da diferença no lucro líquido vem também do imposto (alíquota efetiva de ~14% na Smart Fit; R$ 7,0 mi sobre R$ 14,2 mi na Selfit).

Quem carrega o risco: Smart Fit e Selfit, nas próprias (cerca de 80% das unidades nas duas); o franqueado, na Gaviões (segundo a rede); credores, na Engenharia do Corpo (composição desconhecida). Sem vilão.

## 4. Mapa dos capítulos (1.515 palavras faladas, 8.474 caracteres sem as linhas `#`; contagem de 24/12/2026)

Todos os capítulos têm áudio gerado e aprovados pelo autor, exceto o 6, gerado e aguardando a escuta.

| # | Arquivo | Função | Palavras | Caracteres |
|---|---|---|---|---|
| 1 | `002-1-abertura.txt` | gancho: mesma margem, lucros diferentes | 144 | 769 |
| 2 | `002-2-quem-carrega-o-que.txt` | capital, obra, aluguel e dívida nas 4 redes | 257 | 1.488 |
| 3 | `002-3-margem-de-que.txt` | o que é margem (exemplo de 100 reais) e a conta igual nas duas DFs | 299 | 1.720 |
| 4 | `002-4-depois-dos-juros.txt` | o que são juros, juros ÷ resultado operacional, dívida em anos e meses, imposto | 401 | 2.216 |
| 5 | `002-5-selfit-de-perto.txt` | Selfit 2025 e 2024 em poucos números, caixa, o que a DF não mostra | 169 | 948 |
| 6 | `002-6-fechamento.txt` | 2026: Selfit × Smart Fit, "será que a Selfit aguenta essa briga?", conclusão | 245 | 1.333 |

Cerca de 10 a 11 min de fala, dentro de 8 a 12 min.

## 5. Regras da matriz respeitadas

- **Bases não comparáveis:** dito no cap. 3 (fala e TELA): EBITDA contábil da Selfit é conta própria, pós-IFRS 16; o EBITDA ajustado da Smart Fit (31,7%) é da empresa, com ajustes dela; não são a mesma medida.
- **CDI:** só cap. 4, como custo do dinheiro ("o CDI é o mesmo pras duas; o que muda é o que cada uma paga por cima").
- **Fora da narrativa factual:** "R$ 150 mi" de EBITDA da Selfit, "R$ 448 mi" (o roteiro usa a **líquida** de R$ 386,1 mi) e o mandato do BofA. Também fora: margem de 35% por unidade, R$ 400 mil por mês, EBITDA de R$ 250 mi, "115 mil alunos em 65 lojas", 2.500 a 3.000 alunos (meta, não média), ticket estimado.
- **Transparência (seção 6 da matriz):** Smart Fit aberta com resultado trimestral e DFP; Selfit fechada com DFs auditadas anuais **até 2025**, sem métrica por unidade e sem 2026; Gaviões por reportagem e release; Engenharia do Corpo por ato judicial. Nada de "fontes anônimas" como descrição da Selfit.
- **Engenharia do Corpo:** só citada na abertura e no cap. 2; o cap. 6 antigo (transparência nas 4 redes) saiu. Removidos "29 empresas do grupo", "2.500 alunos por unidade" (conta minha) e a ligação juros-recuperação judicial. A fala diz que a composição da dívida não é pública.
- **Aviso padrão:** cap. 1 e cap. 6 (TELA). Sem promessa de lucro; sem recomendação de ativo. Narração apresentada como voz de IA.

## 6. Marcas de fonte e tipo por afirmação

AUD: DFP 2025 Smart Fit; release 4T25 (11/03/2026). AUD-CF: DF 2025 Selfit (PwC). IMP: InfoMoney 04/09/2024, Seu Dinheiro 03/08/2026, NeoFeed 16/10/2025, Jornal do Comércio 07 e 09/12/2026. COM: release da Gaviões (16/03/2026). Preço de tabela: sites, 22 e 24/12/2026. Contas próprias (marcadas na tela): EBITDA contábil, proxy pós-aluguel, juros líquidos ÷ resultado operacional, dívida líquida ÷ proxy, aluguel de ~18%.

## 7. Pendências para você

1. **Narração:** os seis capítulos têm áudio em `public/narracao/` (tomadas anteriores em `_tomadas-anteriores/`). Falta o autor ouvir e aprovar o cap. 6 (tomada 2, texto no passado).
2. **Narração antiga:** a abertura com CDB foi **movida, não apagada**, para `public/narracao/_antigo-modo-b/`.
7. **Montagem (vídeo ainda não montado):** a legenda usa o texto falado; criar um mapa de exibição em `src/componentes/Legenda.tsx` que volte "Esmárt/Ismárt/Ismart Fit(i)" para "Smart Fit". Dados de 2026 do cap. 6 podem envelhecer antes de 2027: reconferir meta e contagem de unidades da Selfit na data de publicação.
3. **Selfit fechada desde fev/2023 (nota de fonte, só aqui):** dado do autor, notas da DF 2022; não conferi na CVM. Na fala aparece só "é fechada", sem data.
4. **"Voltou ao lucro em 2025, depois de fechar 2024 no prejuízo":** ambos conferidos na DF 2025 (lucro de R$ 7,2 mi; prejuízo de R$ 14,1 mi no comparativo). A série 2021–2023 não é mais usada.
5. **Gaviões:** contagem de unidades ("100" × "mais de 80") sem resolução; fora do roteiro. COF não localizada.
6. **Planilha:** o roteiro antigo remetia a uma planilha do CDB. Esta versão não menciona planilha.
