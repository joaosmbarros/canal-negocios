# Negócios Reais

*Quanto custa, quanto rende e se vale a pena.*

Vídeos longos (16:9) no YouTube, de educação sobre negócios na prática. Motion graphics com Remotion, narração da ElevenLabs.

Responda em português do Brasil.

## Poucas regras, sempre
1. Vale qualquer fonte identificável: notícia, entrevista, vídeo, relato ou estimativa. Anote link e data. Fonte fraca ou interessada é citada na fala ("segundo o fundador"). O que sustenta a tese passa por uma segunda busca. Balanço e documento oficial são opcionais.
2. Estimativa aparece como estimativa (faixa, "cerca de"). Sem fonte nem estimativa explicada, o número não entra.
3. Texto e análise são originais: não copiar roteiro nem matéria de ninguém.
4. Não prometer lucro. O aviso de que não é recomendação personalizada aparece só na tela. Na fala cabe, no máximo, uma ressalva breve de que os valores variam.
5. A narração é a voz clonada do autor, gerada por IA (ElevenLabs, `ELEVENLABS_VOICE_ID`). O texto só conta em primeira pessoa o que o autor realmente fez.
6. Narração gasta créditos pagos: só gerar quando o autor pedir. Nunca ler o `.env`.
7. A conclusão de cada vídeo é do autor: o Claude propõe, o autor aprova ou reescreve.
8. Nenhum episódio pode ser o mesmo roteiro com outros números: cada um traz um achado próprio.

## Fluxo
pauta → pesquisa → portão da tese → viabilidade → roteiro-longo → leitor leigo e rubrica → video-longo
Cada episódio fica em `episodios/<id>/`. Um capítulo por conversa quando a conversa pesar.
Paradas com o autor: tema, tese (escolhida entre três), números e conclusão, arquitetura, roteiro inteiro com os laudos, custo da narração, vídeo final.
Antes de pauta, roteiro ou narração, leia as notas de trabalho com o autor em `.claude/memoria/` (comece pelo README).

## Identidade visual
Editorial e sóbria, sem ícones, degradês ou enfeites. Logo só com o nome, "Negócios / Reais" empilhado (avatar: nome ou "NR").
Fundo #161616, texto #F2F1EE, cinzas. Verde e vermelho só em gráficos e números. Títulos em Newsreader, texto em Instrument Sans. Valores em `src/tema.ts`.
