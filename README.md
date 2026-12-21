# Negócios Reais

*Quanto custa, quanto rende e se vale a pena.*

```bash
npm install
cp .env.example .env    # preencha a chave e a voz da ElevenLabs
npm run viabilidade -- episodios/exemplo/premissas.json
npm run dev             # prévia do vídeo
npm run narrar -- <id> --seco
npm run folha -- Exemplo
npx remotion render Exemplo out/exemplo.mp4 --props='{"narracaoId":"exemplo"}'
```

As regras estão no `CLAUDE.md` e as skills em `.claude/skills/`. Os números do exemplo são inventados.
Base de narração e legenda trazida do projeto nordeste-em-dados.
