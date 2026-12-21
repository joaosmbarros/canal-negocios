---
name: viabilidade
description: Calcula lucro, prazo de retorno, cenários e comparação com o CDB de um negócio e gera a planilha. Use depois da pesquisa, para qualquer conta que apareça no vídeo.
---
1. Crie `episodios/<id>/premissas.json` (modelo em `scripts/exemplo.json`) com os números da pesquisa. Percentuais em fração: 0.65 = 65%.
2. Rode `node .claude/skills/viabilidade/scripts/calcular.mjs episodios/<id>/premissas.json`.
3. Saem `resultado.json` (o vídeo lê daqui) e `planilha.csv` (abre no Excel ou Google Sheets em português, com fórmulas).

Os números da tela vêm sempre do `resultado.json`, nunca digitados à mão.
O modelo é simples: não considera impostos detalhados, valor de revenda dos equipamentos nem capital de giro. Se o negócio pedir, acrescente e avise.
