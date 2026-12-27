---
name: viabilidade
description: Estrutura a conta de um episódio em dois modos — Modo A (`modelo`: matriz comparativa de redes/empresas, capital, governança e risco, com CDI apenas como contexto) ou Modo B (`investimento`: economia unitária, cascata de R$ 100, equilíbrio, saída e comparação com CDB via `calcular.mjs`). Use depois da pesquisa, para qualquer conta ou matriz que apareça no vídeo.
---

Antes de começar, defina o modo do episódio (registrado no topo de `pesquisa.md` ou na pauta):

- **Modo A — `modelo` (análise de setor, redes grandes ou modelos de negócio):** use quando o público não é o comprador típico daquele ativo (ex.: unidade de R$ 6,3 mi, redes de bolsa/fundo/franquias). **Não force comparação com CDB como tese, título ou abertura.** O CDI entra, se couber, apenas como custo macro do dinheiro (custo de oportunidade do capital e pressão sobre dívida).
- **Modo B — `investimento` (decisão de capital acessível / pequeno negócio):** use quando o foco é responder se vale investir um valor realista de pessoa física (ou microempresa) em vez de deixar no CDB.

---

## Modo A — `modelo` (comparativo de negócios)
1. Monte `episodios/<id>/matriz.md` (ou `comparativo.json`) apenas com fatos de `pesquisa.md`, comparando para cada player:
   - Estrutura de capital e controlador (bolsa, fundo, fundador, grupo familiar).
   - Modelo de expansão (% próprias × franquias × master/SPE) e **quem banca o capex da unidade, o aluguel e a dívida**.
   - Transparência pública (registro CVM/balanço auditado vs. imprensa vs. marketing/diretório).
   - Números unitários/financeiros *quando houver dado comparável*; se só um player abrir balanço, marque expressamente a assimetria em vez de preencher lacunas com estimativas frágeis.
   - Eventos de risco documentados (disputa societária/franquia, cláusulas abusivas, RJ, troca de controle).
2. **Cálculo de apoio (opcional):** rode `calcular.mjs` apenas se uma rede tiver dado suficiente, com origem anotada, para ilustrar um mecanismo específico (ex.: margem bruta da unidade × proxy EBITDA da empresa, ou impacto da queda de alunos). Se usar `calcular.mjs` como apoio, não trate o resultado vs. CDB como tema principal do vídeo.
3. Ao entregar ao autor, destaque em 3 linhas: (1) quem assume o capital/risco em cada modelo, (2) a assimetria de transparência (dado auditado × marketing/imprensa) e (3) quais lacunas impedem comparação numérica direta.

---

## Modo B — `investimento` (economia unitária vs. CDB)
1. Crie `episodios/<id>/premissas.json` seguindo `scripts/exemplo.json` com os números de `pesquisa.md`. Percentuais em fração (`0.08` = 8%).
   - Sempre que possível, modele a **unidade** (`pedido`, `ciclo`, `aluno/mês`, `contrato`) em `unidade` + `volumes`. Sem pró-labore do dono em análise corporativa, use `seuTrabalho: 0`.
   - Separe `capitalGiro`, `custosFixos` (detalhado em objeto) e `reservaManutencaoMensal` (depreciação/troca de equipamento).
   - **IR do CDB:** use a alíquota regressiva compatível com o horizonte de retorno do negócio (ex.: 15% acima de 720 dias), nunca uma alíquota fixa herdada de outro episódio.
   - Liste em `simulacoes` **apenas** o que saiu como `estimativa`, `conta minha` ou `lacuna` em `pesquisa.md` (não invente exclusões como "custos pré-operacionais" sem confirmação na fonte) e mantenha os valores de texto em `simulacoes` sincronizados com os campos numéricos.
   - Se incluir `saida`, informe explicitamente em `simulacoes` quando a taxa de recuperação for hipótese.
2. Rode `node .claude/skills/viabilidade/scripts/calcular.mjs episodios/<id>/premissas.json`.
3. Saem `resultado.json` (fonte única dos números na tela) e `planilha.csv` (Excel/Google Sheets em português, com fórmulas `;` e `SE()`).
4. Ao entregar ao autor, destaque em 3 linhas: (1) o ponto de equilíbrio vs. CDB em unidades e em ocupação, (2) a maior fatia da `cascataR100` e (3) quais números estão em `simulacoes`.

---

## Regras comuns (os dois modos)
- Todos os números da tela e do roteiro vêm do `resultado.json`, `matriz.md` ou `pesquisa.md`, nunca recalculados de cabeça.
- Se `margemPositiva` for `false` (Modo B), destaque: a cada venda adicional, o prejuízo aumenta.
- O modelo não inclui tributação detalhada de IR/CSLL no lucro real nem parcelamento/juros de financiamento; se o negócio exigir isso para a conclusão, acrescente no cálculo e documente.