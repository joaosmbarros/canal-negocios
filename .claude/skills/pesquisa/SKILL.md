---
name: pesquisa
description: Faz pesquisa primária de custos, taxas, contratos, mercado e casos reais de um negócio antes de calcular ou roteirizar. Use depois da pauta aprovada e antes da viabilidade.
---
Grave o dossiê em `episodios/<id>/pesquisa.md`. O objetivo é levantar **mecanismo real e números verificáveis** no nível de estudo de caso (PolyMatter, Modern MBA), não um resumo de blog.

## Regras de fonte e recorte
- **Contexto brasileiro por padrão:** não importe premissas americanas (ex.: moedas em lavanderia, FDD público como se fosse igual ao Brasil) nem traduza médias dos EUA como se valessem aqui. Para empresa aberta no Brasil, busque **release de resultados, FRE e DFP/ITR (notas explicativas)** antes da apresentação em PDF.
- **Prioridade de fonte:** (1) primária (RI/CVM de empresas abertas, página oficial de planos/taxas, concessionárias de água/energia, IBGE, Banco Central, legislação, documentos judiciais); (2) associação setorial ou pesquisa técnica (ABF, Sebrae, Fipe); (3) notícia com fonte nomeada. **Não encerre número central apoiado apenas em matéria que cita outra fonte** ("via portal X") — vá até o documento original ou marque a pendência.
- **Fonte interessada:** páginas de franqueadoras, fornecedores de máquinas, agências e matérias patrocinadas entram marcadas como `[fonte interessada]` e nunca sustentam sozinhas premissa de lucro, retorno ou ocupação.
- **COF no Brasil:** não presuma que a Circular de Oferta de Franquia estará pública. Se não encontrar documento oficial verificável, use balanços/RI, reportagens com franqueados nomeados, dados da ABF ou processos públicos, e registre a ausência em Lacunas.
- **Dupla checagem:** todo número que muda a conclusão (taxa, margem, custo fixo principal, preço médio) precisa de segunda fonte independente ou justificativa de por que só existe uma fonte oficial.
- **Zero invenção:** nunca invente caso, contrato ou número. Não achou, vai para Lacunas.

## Estrutura obrigatória do `pesquisa.md`

### 1. Tabela de premissas numéricas
Colunas: `Item | Valor ou faixa | Unidade/base | Cidade ou recorte | Fonte + link | Data | Tipo (primária / secundária / fonte interessada)`.
Deve separar claramente: investimento inicial, custo fixo mensal, custo variável **por unidade** (pedido, ciclo, aluno, contrato), taxas/comissões e impostos aplicáveis (com o anexo ou regra).

Contas derivadas: só divida dois totais (ex.: alunos ÷ unidades) se ambos tiverem exatamente o mesmo recorte (só próprias vs. rede total).

### 2. Mecanismo e regras de contrato
Liste pelo menos 3 regras concretas que definem quem fica com o risco e quem fica com a margem (ex.: fidelidade, multa de rescisão, compra obrigatória de insumo, prazo de repasse, subsídio de cupom, depreciação/troca de equipamento, diferença de tarifa comercial).

### 3. Casos reais nomeados (mínimo 2)
- 1 caso que sustentou ou escalou o modelo.
- 1 caso que sofreu, recuou, fechou unidades, entrou em conflito ou recuperação.
Para cada caso: marca/empresa, período, número concreto do resultado, link e data.

### 4. Steelman (o melhor argumento a favor)
Resuma, com evidência real, o argumento mais forte de quem defende ou opera bem aquele modelo — para evitar roteiro raso ou enviesado.

### 5. Lacunas e decisões para o autor
Liste tudo que não foi encontrado com fonte confiável (incluindo custo de saída, deságio de revenda ou ocupação real), propondo se deve ser buscado em outra base ou tratado explicitamente como simulação no cálculo.