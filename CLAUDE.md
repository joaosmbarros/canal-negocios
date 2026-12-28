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
pauta → pesquisa → portão da tese → conta, arquitetura e roteiro → leitor leigo → narração e vídeo
Cada episódio fica em `episodios/<id>/`. São três conversas de trabalho (pesquisa; conta, arquitetura e roteiro; narração e vídeo) e dois testes em chat comum, fora do repositório (portão da tese e leitor leigo). A rubrica roda sozinha, em subagente, na conversa do roteiro. Prompts prontos em `.claude/prompts-por-etapa.md`.
Paradas com o autor: tema, tese (escolhida entre três), arquitetura de uma página já com números e conclusão, roteiro inteiro com os laudos, custo da narração, abertura narrada, vídeo final.
Ao fim de cada conversa de trabalho: gravar tudo na pasta do episódio e atualizar a nota dele em `.claude/memoria/`. Commit quando o autor pedir.
Antes de pauta, roteiro ou narração, leia as notas de trabalho com o autor em `.claude/memoria/` (comece pelo README).

## Identidade visual
Editorial e sóbria, com colagem de documentário: fotos em preto e branco e manchetes reais em papel rasgado, palavras marcadas a giz ou canetão. Sem ícones nem degradês. Regras em `.claude/skills/video-longo/references/estilo-documentario.md`. Logo só com o nome, "Negócios / Reais" empilhado (avatar: nome ou "NR").
Fundo #161616, texto #F2F1EE, cinzas. Verde e vermelho só em gráficos e números. Amarelo só no grifo sobre papel. Títulos em Newsreader, texto em Instrument Sans. Valores em `src/tema.ts`.
