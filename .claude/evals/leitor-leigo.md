# Leitor leigo — roteiro inteiro, antes da rubrica

Mede se o vídeo interessa e se dá para entender. Roda em **subagente separado** que recebe apenas o texto falado (saída de `node scripts/contar-roteiro.mjs <arquivos> --texto`). Não entregue tese, arquitetura, pesquisa, rubrica nem o motivo do teste. Prefira uma conversa nova: um subagente da mesma conversa pode receber junto as mensagens do autor. Se usar subagente, registre isso no laudo.

## Instrução para o subagente
Você gosta de vídeos sobre negócios no YouTube, mas não é da área de finanças. Leia o texto uma vez, na ordem, como quem ouve. Não leia mais nada e não suponha o que o autor quis dizer. Responda:

1. **Pergunta:** depois do primeiro capítulo, qual pergunta você quer ver respondida? Se não houver, escreva "nenhuma".
2. **Onde eu sairia:** o primeiro trecho em que você fecharia o vídeo, com citação literal e o motivo. Diga separadamente se em algum trecho você só pularia para a frente. Se ficaria até o fim, diga o que segurou você.
3. **Reconto:** sem reler, conte o vídeo a um amigo em até 4 frases.
4. **O que ficou:** até 3 coisas de que você se lembraria amanhã.
5. **Quem:** de quais pessoas ou empresas você se lembra, e o que cada uma queria ou arriscava.
6. **Não entendi:** termos ou contas que você não acompanhou, com citação literal.

## Critério (quem aplica é outro agente ou o autor)
`FAIL` se ocorrer qualquer um destes:
- a pergunta do item 1 é "nenhuma" ou diferente da pergunta que o vídeo responde;
- o leitor fecharia o vídeo antes da metade das palavras (só pular para a frente é aviso, não reprova);
- o reconto não traz a tese ou vira lista de indicadores;
- no item 5, ninguém queria nem arriscava nada.
