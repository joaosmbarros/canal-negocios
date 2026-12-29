# Estilo de documentário (colagem)

Aprovado pelo autor em 27/12/2026. Referência: composição `EstiloDocumentario` (`npm run dev`, ou `npx remotion render src/index.ts EstiloDocumentario`).

## Elementos (`src/componentes/Colagem.tsx`)
- `Recorte`: foto ou papel rasgado que pousa na cena, um pouco torto.
- `Manchete`: título de reportagem em papel, com veículo e data.
- `Marcado`: `circulo`, `sublinhado` ou `grifo` em volta de uma palavra. Giz no fundo escuro, canetão no papel.
- `Fonte`: crédito da foto ou origem do dado. `Camera`: aproximação lenta. `Grao`: uma vez por vídeo.

## Regras
1. **Manchete só real:** título literal, com veículo e data, na tipografia do canal. Não inventar, encurtar sem avisar, nem copiar logo ou página do jornal. A reportagem precisa estar no `pesquisa.md`.
2. **Foto só com licença que permita uso comercial e adaptação:** crédito na tela. Registrar em `episodios/<id>/imagens.md`: arquivo, link, autor, data, licença e onde entra. Conferir a situação no Brasil quando a fonte só declarar domínio público em outro país.
3. **Foto antiga é ilustração:** não pode parecer registro do fato narrado. Mostrar lugar e ano no crédito. Não usar rosto de pessoa identificável ao lado de acusação, multa ou crime.
4. **Uma marca por cena,** na palavra que a fala destaca, começando quando ela é dita. Duas só quando a segunda responde à primeira.
5. **Cor:** amarelo só no grifo; canetão vermelho só em número. Giz sempre claro.
6. **Colagem não substitui gráfico.** Comparação de vários valores e linha do tempo seguem limpas, sem papel em cada item. Alternar cenas de colagem com cenas simples, para o recurso não cansar.
7. A fala precisa fazer sentido sem a imagem.
8. **Marca e telas da empresa do episódio (decisão do autor, 28/12/2026):** pode entrar o logo e prints do app e do site da empresa analisada, para identificá-la e mostrar o que a fala comenta (preço, tela de cobrança). Crédito "Reprodução: site/app de <empresa>, <data>". Não pode: propaganda da empresa, trecho de telejornal ou de vídeo de terceiros, nem print com dado pessoal de usuário ou motorista.
9. **Movimento:** evitar mais de uns 15 s seguidos de só texto no fundo escuro. Recursos livres: mapas desenhados a partir do Natural Earth (domínio público), bandeiras nacionais (desenho oficial, sem direito autoral), números que contam, barras que crescem, balões de conversa genéricos (sem logo nem cara de app), clipes de arquivo e transição de papel entre cenas. Sem ícones nem degradês.

## Preparar uma foto
`python3 scripts/recortar.py foto original.tif public/<id>/nome.png --area x0 y0 x1 y1` (precisa de `opencv-python` e `numpy`). Use o arquivo original em alta. Mude `--semente` para variar o rasgo entre fotos.

As fotos em `public/exemplo/` vieram de uma cópia de baixa resolução: são só para a referência. Para publicar, baixe o original: [Rondal Partridge, 28/04/1940, Arquivo Nacional dos EUA, NAID 532088](https://catalog.archives.gov/id/532088). No Wikimedia Commons consta como domínio público nos EUA; falta conferir no Brasil.
