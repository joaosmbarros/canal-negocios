---
name: ep003-blablacar
description: "Episódio 003 (BlaBlaCar), para janeiro de 2027: roteiro aprovado; abertura conferida (860 caracteres), voz no voicebox (a instalar); esperando \"pode gerar\""
metadata:
  type: project
---

Em 27/12/2026 o autor escolheu o BlaBlaCar como próximo vídeo, para sair em janeiro de 2027, e o Oxxo como o seguinte. A ideia do BlaBlaCar é dele (seção 5 de `pauta.md`).

**Estado (27/12/2026):** portão rodado; só a Tese 2 (= A na pesquisa) passou. Conta em `episodios/003-blablacar/matriz.md` (números em `conta.json`, gerado por `conta.mjs`) e arquitetura em `roteiros/003-arquitetura.md`, entregues. **Arquitetura aprovada em 27/12/2026, com seis ajustes já aplicados no arquivo, e conclusão reescrita pelo autor (está na arquitetura).** Linha do tempo de duas faixas na tela (caps. 2, 4 e 5).

**Tese escolhida pelo autor (redação dele):**
- Pergunta: Por que o BlaBlaCar levou dez anos para cobrar pela carona?
- Quem quer o quê: a empresa precisa que o Brasil dê receita; se cobrar errado, passageiro e motorista combinam pelo WhatsApp e não voltam.
- O que acontece: cresce de graça e anuncia que vai cobrar do passageiro; nos testes, ele trava na reserva ou paga por fora; a cobrança passa para o motorista.
- Virada: parecia que bastava crescer e ligar a cobrança; depois dos testes, fica claro que o passageiro só precisava do app para achar o carro.
- Resposta: esperou por escolha, mas só achou uma cobrança que manteve quando mirou quem precisa do app em toda viagem, o motorista frequente.
- Teses B e C viram trechos: Alemanha como contraste; a disputa na Justiça como risco de cobrar do motorista, dita como interpretação do canal.

**Ordens do autor para o roteiro:** admitir cedo que não cobrar foi estratégia de crescimento; nunca dizer que a cobrança deu certo (resultado não público); atribuir à empresa o relato dos testes.

**Relato do autor (regra 5), usar como relato dele, sem generalizar:** passageiro, São Paulo–Campinas, maio de 2026. O app não cobrou nada. Os motoristas das últimas viagens contaram que agora pagam uma taxa mensal para oferecer caronas e que isso não gerou muito atrito. Nada em primeira pessoa como motorista.

**Pendências:**
- Promessa de cobrança de 2015 só vista na busca: fora da fala até ser lida.
- O Globo diz que a cobrança vale para "alguns grupos": o relato do autor bate, mas não prova que todos pagam.
- Mostrar os dois lados da disputa com as viações, sem prever o resultado nem garantir segurança.

**Roteiro (27/12/2026):** sete capítulos em `roteiros/003-*.txt`, 1.900 palavras e 18 valores (o autor aceitou passar um pouco de 1.700). O autor editou o texto direto no `teste-leigo.md`; as edições foram levadas aos `.txt` (tom mais informal, sem o parágrafo "rentabilizar" do cap. 6). Ele dispensou novos leitores leigos. Entraram um parágrafo no cap. 2 sobre de onde vinha o dinheiro antes da cobrança (ônibus e o grupo) e um final novo, que volta à viagem do autor e termina na decisão pendente no Paraná. A sétima rubrica reprovou duas frases do final (itens 15 e 20), corrigidas em seguida sem nova rodada. Sócios: entraram no fim do cap. 2 (capital fechado, controle não divulgado, três fundadores, fundos, SNCF desde 2018, VNV Global com 13,7% em 30/06/2025 e sócia desde 2015), com fontes primárias em pesquisa.md 6b. A oitava rubrica aprovou (0 FAIL); em seguida tirei "fundadores como sócios" e "fundos", que a fonte lida não sustenta.

**Cap. 7 e aprovação (28/12/2026):** o autor reescreveu o cap. 7 inteiro. A nona rubrica reprovou (itens 6, 15 e 11). Ele aprovou a minha proposta: leitura marcada na fala ("Na minha leitura", "A meu ver"), sem antíteses, comparação dele com aplicativo de diaristas mantida e fecho no mérito ainda não julgado no Paraná. A décima rubrica aprovou (itens 8 e 17 dispensados por ele). Depois disso entraram três ajustes de fonte: "entidades das empresas de ônibus", "o segundo teste, segundo a própria empresa" e a frase do telefone como hipótese. O autor confirmou que, em Campinas, só usou o app até achar o carro e não pegou o WhatsApp do motorista antes (registrado em pesquisa.md e matriz.md). **Roteiro aprovado pelo autor em 28/12/2026.**

**Conversa 3 (28/12/2026):** abertura conferida com --seco: 860 caracteres; o episódio inteiro tem 10.664. Restavam 1.515 créditos na ElevenLabs (plano Starter, renova em 15/01/2027): cabe a abertura, não o resto. O autor pensa em usar o voicebox; não há nada dele no repositório. Lista de fotos e manchetes proposta em `episodios/003-blablacar/imagens.md`, ainda não aprovada (Le Ticket e Gazeta do Povo ficaram fora por causa do título). Python e Node não estão no PATH (o Node está em `%LOCALAPPDATA%\Programs\nodejs`).

**Voz (28/12/2026):** o autor escolheu o voicebox (local, grátis) no lugar da ElevenLabs. Ainda não está instalado. A máquina não tem placa NVIDIA (Intel UHD, 16 GB), então roda na CPU. Proposta: motor Qwen3-TTS 1.7B (Apache 2.0); amostra de 20 a 30 s da gravação real do autor no ep. 1 (`episodios/001-cdb-ou-negocio/gravacao/cap1-isolado.mp3`); legenda pelo `/transcribe` do próprio voicebox. Não há documento que confirme sotaque brasileiro: a abertura serve de teste.

**Voicebox instalado (28/12/2026):** versão 0.7.3, só para o usuário (o .msi pedia administrador; o setup.exe não), em `%LOCALAPPDATA%\Voicebox`. O assistente do app foi pulado; os modelos Qwen TTS 1.7B e Whisper Turbo foram baixados pela API. Perfil "João - Negócios Reais" (pt, qwen) com a amostra `cap1-isolado.mp3` do ep. 001 (25 s) e o texto de referência da transcrição. Script `scripts/narrar-voicebox.mjs` (mesmo formato de saída do narrar.mjs, semente fixa). **A transcrição do voicebox 0.7.3 não devolve tempo por palavra**, ao contrário da documentação: a legenda precisa de outro alinhamento.

**Abertura gerada (28/12/2026, com "pode gerar"):** `public/narracao/003-1-abertura.mp3`, 54,8 s de áudio em 20 min de processador (cerca de 22 vezes a duração; o episódio inteiro levaria umas 4 horas aqui). Semente 7. A transcrição do Whisper bate com o roteiro, sem frase pulada.

**Voz trocada (28/12/2026):** o autor ouviu a abertura no clone dele: sotaque "ok", com mistura de Brasil e Portugal em partes, mas não gostou da voz e decidiu não usar a própria voz ([[voz-da-narracao]]). Regra 5 do CLAUDE.md reduzida à primeira pessoa; aviso de IA tirado do rodapé do cap. 1. Testes do 1º parágrafo da abertura com o Kokoro pt (Alex, Santa, Dora) em `public/narracao/testes-voz/`, cerca de 19 s de áudio cada, gerados em 12 a 19 s; o Whisper confere todas as palavras.

**Próximo passo:** o autor escolher a voz; depois adaptar `narrar-voicebox.mjs` ao Kokoro, gerar a abertura inteira de novo (com "pode gerar") e resolver o alinhamento das palavras.

É o piloto do [[fluxo-curto]]: etapa que não mudar nada aqui é candidata a sair. Ligado a [[roteiro-inteiro-antes-de-narrar]] e [[pautas-como-o-autor-quer]].

**28/12/2026, voz e tom:** voz escolhida para teste: clone do Fred (autorizado), perfil "Fred - Negócios Reais" no voicebox, sem baixar o tom (soou "demônio"), com pausas alongadas e fala 7% mais lenta (scratchpad vb/respiro.mjs). Próximo teste proposto: gerar frase por frase com pausas fixas. O autor pediu tom de conversa ("jornal da noite" reprovado): roteiro inteiro reescrito em linguagem coloquial, abertura com "Mas eu sempre fiquei com a dúvida de como o BlaBlaCar fazia pra ganhar dinheiro" (opção C, escolhida por ele). Rubrica: aprovado com item 17 pendente (1.917 palavras; item 8, volume, segue FAIL como antes). teste-leigo.md refeito com o texto novo. Falta: autor aprovar o texto novo e rodar o leitor leigo antes de narrar.

**28/12/2026, decisão da narração:** a abertura no clone do Fred (voicebox, frase por frase) ficou "muito robótica"; voicebox descartado para este episódio. Vai ser voz pronta da ElevenLabs. Saldo: 1.515 créditos; episódio inteiro ≈ 10.731 caracteres. O autor decidiu **esperar a renovação de 15/01/2027** (sem upgrade, sem pressa). Lista curta de vozes pt-BR (mais usadas): Guilherme (CS07DI8x8kLXeSktyWLG, recomendada, usada no ep. 001), Fernando Borges (6pQlwCgfwffNdI3jjzM6), Paulo Radames (Qrdut83w0Cr152Yb4Xn3), Beto (xNGAXaCH8MaasNuo7Hr7), Davi Menegon (1yAZgIF8C92U9qOmXARZ), Danilo Tenfen (rVRk0uJAtO8T38Gm03mf). Próximo: o autor escolher a voz (teste de ~340 créditos por voz cabe no saldo atual, só com "pode gerar"); depois de 15/01, narrar o episódio inteiro com scripts/narrar.mjs. Enquanto isso, falta aprovar imagens.md e pode-se montar o vídeo.

**Voz escolhida (28/12/2026):** "Vini", que o autor salvou no .env (não lido). Na biblioteca: "Vini - Calm & Informative", id qEMDbb5MPo4R9OuHDCTX (carioca, meia-idade, calmo); confirmar com o autor se é essa. Pode precisar de "Add to My Voices" para a API. Narrar depois de 15/01/2027, com `--seco` antes e "pode gerar".

**Montagem (28/12/2026):** imagens.md aprovado (fotos, manchetes e 6 clipes do Arquivo Prelinger). Composição `Ep003` em src/episodios/Ep003.tsx, 39 cenas presas a frases do roteiro; sem narração usa tempos estimados (src/episodios/ep003-texto.json, refeito com `node scripts/texto-falado.mjs 003` se o roteiro mudar). Clipes em public/003/clipes/, fotos em public/003/. Narrações antigas renomeadas para 003-1-abertura-joao e -fred. Depois de narrar com a ElevenLabs (voz Vini, após 15/01): criar public/narracao/003.montagem.json com os 7 capítulos e conferir a folha (`npm run folha -- Ep003 --n=40 --colunas=5`). Pendente: data da reportagem da citação "repetição de trajetos e motoristas" (cap. 7, crédito só "Diário do Transporte").

**28/12/2026, movimento extra (opção B):** acrescentados mapas animados do Natural Earth (`scripts/mapas.mjs` → `src/episodios/ep003-mapas.json`), bandeiras tremulando, contadores, barras, balões de conversa, papel na virada de capítulo e aproximação lenta nos blocos de texto (`src/componentes/Movimento.tsx`). Registrado em imagens.md. O site do BlaBlaCar bloqueia a captura automática (anti-robô): prints e logo dependem do autor.
**28/12/2026, prints do app:** o autor enviou prints e gravações de tela (pasta Desktop/joao/Negócios Reais/blablacar). Recortados sem dados pessoais em public/003/app/ (componente Celular). O app mostra a assinatura Piloto a **R$ 19,99**/mês, e o roteiro narra R$ 19,90 (NeoFeed): decisão do autor pendente. O print também traz fatos novos ("sem taxa para passageiros com quem você já viajou"; Piloto com "preço por lugar 20% mais alto"), ainda fora do roteiro. Bandeiras: nota 7. Mapas, trajeto e balões aprovados com elogio.
**28/12/2026, preço da assinatura (opção A do autor):** narração passa a dizer "No meu aplicativo, em dezembro de 2026, ela aparecia por 19 reais e 99 centavos por mês"; simulação R$ 2,67 por viagem; empate R$ 133,27. conta.mjs, conta.json, matriz, arquitetura, teste-leigo e tela atualizados. Episódio: 10.774 caracteres. Fatos novos do print ("sem taxa para passageiros com quem você já viajou"; Piloto com preço por lugar 20% maior) seguem fora do roteiro, à espera do autor.
**28/12/2026, decidido pelo Claude a pedido do autor ("pode decidir"):** entrou no cap. 5 a frase "No meu aplicativo, a tela da taxa avisa que ela não vale pra passageiro com quem o motorista já viajou." A regra dos 20% do Piloto ficou fora. A foto de divulgação do site (mão com celular) ficou fora do vídeo. Logo e home francesa (kit de imprensa) entraram no cap. 1.
