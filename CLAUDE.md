# Negócios Reais

*Quanto custa, quanto rende e se vale a pena.*

Vídeos longos (16:9) no YouTube, de educação sobre negócios na prática. Motion graphics com Remotion, narração da ElevenLabs.

Responda em português do Brasil.

## Poucas regras, sempre
1. Notícias, sites e pesquisas simples na internet valem como fonte. Anote link e data de cada número.
2. Estimativa aparece como estimativa (faixa, "cerca de"). Sem fonte nem estimativa explicada, o número não entra.
3. Texto e análise são originais: não copiar roteiro nem matéria de ninguém.
4. Não prometer lucro. Todo vídeo diz que os valores variam por cidade e que não é recomendação personalizada.
5. A narração é a voz clonada do autor, gerada por IA (ElevenLabs, `ELEVENLABS_VOICE_ID`). O texto só conta em primeira pessoa o que o autor realmente fez.
6. Narração gasta créditos pagos: só gerar quando o autor pedir. Nunca ler o `.env`.
7. A conclusão de cada vídeo é do autor.
8. Nenhum episódio pode ser o mesmo roteiro com outros números: cada um traz um achado próprio.

## Fluxo
pauta → pesquisa → viabilidade → roteiro-longo → video-longo
Cada episódio fica em `episodios/<id>/`. Um capítulo por conversa quando a conversa pesar.
Paradas com o autor: tema, números e conclusão, roteiro e custo da narração, vídeo final.
Antes de pauta, roteiro ou narração, leia as notas de trabalho com o autor em `.claude/memoria/` (comece pelo README).

## Identidade visual
Editorial e sóbria, sem ícones, degradês ou enfeites. Logo só com o nome, "Negócios / Reais" empilhado (avatar: nome ou "NR").
Fundo #161616, texto #F2F1EE, cinzas. Verde e vermelho só em gráficos e números. Títulos em Newsreader, texto em Instrument Sans. Valores em `src/tema.ts`.
