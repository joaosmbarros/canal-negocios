---
name: video-longo
description: Gera narração e vídeo 16:9 em Remotion a partir do roteiro aprovado. Use para narrar, montar ou renderizar um episódio.
---
- `npm run narrar -- <id>-<n>-<capitulo> --seco` confere o texto; sem `--seco`, gasta créditos.
- Para juntar os capítulos, crie `public/narracao/<id>.montagem.json`: `{"partes":[{"id":"<id>-1-abertura"},{"id":"<id>-2-custos"}],"pausa":0.45}`.
- Modelo de cena em `src/composicoes.tsx`; registre o episódio em `src/Root.tsx`. Confira as APIs na documentação atual antes de usar algo novo.

- 1920 x 1080, 30 fps.
- Narrar só depois de o roteiro inteiro passar na rubrica e ser aprovado pelo autor. Comece pela abertura, que ele ouve antes do resto. Cada geração depende de um pedido explícito.
- Cenas presas à fala; texto, contas e gráficos na tela lendo a conta do episódio (`matriz.md` no Modo A, `resultado.json` no Modo B).
- Conferir pela folha de miniaturas antes do render completo.
- Estilo de colagem (recortes, manchetes, giz e canetão): siga `references/estilo-documentario.md` e use `src/componentes/Colagem.tsx`. Antes de montar, entregue ao autor a lista de fotos e manchetes, com fonte e licença.
