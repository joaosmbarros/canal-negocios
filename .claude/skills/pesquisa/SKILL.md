---
name: pesquisa
description: Pesquisa a história, os personagens, o mecanismo e os números de um negócio antes de calcular ou roteirizar. Use depois da pauta aprovada e antes da viabilidade.
---
Grave o dossiê em `episodios/<id>/pesquisa.md`. O objetivo é achar **uma história com gente, conflito e virada** e o mecanismo de negócio que a explica, no nível de estudo de caso (PolyMatter, Modern MBA). Comece pela história e só depois busque os números que ela pede. Pista de história anotada e não aberta impede fechar o dossiê.

## Regras de fonte e recorte
- **Contexto brasileiro por padrão:** não importe premissas americanas (ex.: moedas em lavanderia, FDD público como se fosse igual ao Brasil) nem traduza médias dos EUA como se valessem aqui.
- **Idiomas:** pesquise em português e inglês, mais o idioma do país de origem quando a empresa for estrangeira. Traduza com suas palavras e anote o idioma da fonte.
- **Fontes aceitas:** qualquer uma identificável, com link e data (notícia, entrevista, podcast, vídeo, relato de fundador ou franqueado, estimativa de mercado, site da empresa). Balanço, RI/CVM e documento oficial são opcionais: use quando ajudarem a história ou forem o jeito mais rápido de conferir.
- **Fonte fraca ou interessada:** marque `[atribuir]` e anote de quem é a informação (fundador, empresa, franqueadora, fornecedor, matéria patrocinada). O roteiro diz isso na fala.
- **Fato central:** é o número ou acontecimento que derruba a tese se estiver errado. Faça uma segunda busca e registre "conferido em: fonte, data". Balanço auditado e documento oficial dispensam essa etapa. Se as fontes divergirem, registre as duas versões e indique a mais cautelosa.
- **Fórum e rede social:** servem para achar pauta, dúvida e dor do público, não para provar número.
- **COF no Brasil:** não presuma que a Circular de Oferta de Franquia estará pública. Se não encontrar documento oficial verificável, use balanços/RI, reportagens com franqueados nomeados, dados da ABF ou processos públicos, e registre a ausência em Lacunas.
- **Zero invenção:** nunca invente caso, contrato ou número. Não achou, vai para Lacunas.

## Estrutura obrigatória do `pesquisa.md`

### 1. História e personagens
- **Quem:** pessoas e empresas, o que cada uma queria e o que tinha a perder.
- **Linha do tempo:** 5 a 8 acontecimentos com data, incluindo pelo menos uma virada (decisão, fracasso, venda, briga, mudança de rumo).
- **Cenas possíveis para a abertura:** 2 ou 3, com fonte.
- **O que o espectador já viveu:** a situação do dia a dia que liga o assunto a ele.

### 2. Casos reais nomeados (mínimo 2)
- 1 caso que sustentou ou escalou o modelo.
- 1 caso que sofreu, recuou, fechou unidades, entrou em conflito ou recuperação.
Para cada caso: marca/empresa, período, número concreto do resultado, link e data.

### 3. Mecanismo e regras de contrato
Liste pelo menos 3 regras concretas que definem quem fica com o risco e quem fica com a margem (ex.: fidelidade, multa de rescisão, compra obrigatória de insumo, prazo de repasse, subsídio de cupom, depreciação/troca de equipamento, diferença de tarifa comercial).

### 4. Tabela de premissas numéricas
Colunas: `Item | Valor ou faixa | Unidade/base | Cidade ou recorte | Fonte + link | Data | De quem é a informação (marque `[atribuir]` se for fraca ou interessada)`.
Inclua só os números que a história ou a conta do episódio usam. Quando houver conta de unidade, separe: investimento inicial, custo fixo mensal, custo variável **por unidade** (pedido, ciclo, aluno, contrato), taxas/comissões e impostos aplicáveis (com o anexo ou regra).

Contas derivadas: só divida dois totais (ex.: alunos ÷ unidades) se ambos tiverem exatamente o mesmo recorte (só próprias vs. rede total).

### 5. Steelman (o melhor argumento a favor)
Resuma, com evidência real, o argumento mais forte de quem defende ou opera bem aquele modelo — para evitar roteiro raso ou enviesado.

### 6. Três teses para o portão
Proponha 3 teses diferentes, no formato de `.claude/evals/portao-tese.md`. Pelo menos uma parte da história, e não dos números. Faça a "Conferência por quem pesquisou" e não diga qual tese você prefere.

Grave também `episodios/<id>/teste-tese.md`, pronto para o autor colar em um chat comum: a "Instrução para o avaliador" e as sete perguntas de `portao-tese.md`, seguidas das três teses em ordem sorteada, sem pesquisa nem contexto. Não rode o portão nesta conversa.

### 7. Lacunas e decisões para o autor
Liste tudo que não foi encontrado com fonte confiável (incluindo custo de saída, deságio de revenda ou ocupação real), propondo se deve ser buscado em outra base ou tratado explicitamente como simulação no cálculo.