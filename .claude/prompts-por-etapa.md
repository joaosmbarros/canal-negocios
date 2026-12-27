# Prompts por etapa

Troque `<id>` e o que estiver entre colchetes. Conversas 1, 2 e 3 são no Claude Code. Os dois testes são em um chat comum, fora do repositório.

## Conversa 1: pesquisa
```
Faça a pesquisa do episódio <id>, sobre [tema], com a skill pesquisa, a partir da seção [n] de pauta.md. Termine com as três teses e o arquivo teste-tese.md. Depois atualize a nota do episódio e faça commit e push.
```

## Teste 1: portão da tese (chat comum)
Cole o conteúdo de `episodios/<id>/teste-tese.md`. Não diga qual tese você prefere.

## Conversa 2: conta, arquitetura e roteiro
```
Episódio <id>. Escolhi esta tese: [cole]. Laudo do portão: [cole]. Faça a conta e a arquitetura em uma página, com os números e a conclusão proposta, e espere minha aprovação.
```
Depois de aprovar a arquitetura:
```
Aprovada, com estes ajustes: [ajustes]. Escreva o roteiro inteiro, rode o contador e a rubrica, e me entregue o roteiro, o laudo e o teste-leigo.md.
```

## Teste 2: leitor leigo (chat comum)
Cole o conteúdo de `episodios/<id>/teste-leigo.md`, sem comentar nada.

## De volta à conversa 2
```
Laudo do leitor leigo: [cole]. Minha opinião sobre o roteiro: [escreva]. Diga o que precisa mudar e se o problema está na frase, no capítulo, na arquitetura ou na tese. Espere meu ok antes de reescrever.
```
Com o roteiro aprovado:
```
Roteiro aprovado. Atualize a nota do episódio e faça commit e push.
```

## Conversa 3: narração e vídeo
```
O roteiro do episódio <id> está aprovado. Confira a abertura com --seco e me diga quantos caracteres serão gastos. Espere meu "pode gerar" e gere somente a abertura.
```
Depois de ouvir a abertura:
```
Abertura aprovada. Diga quantos caracteres faltam e espere meu "pode gerar" para o resto. Depois monte o vídeo e me mostre a folha de miniaturas antes do render completo.
```
