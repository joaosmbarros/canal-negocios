// Folha de miniaturas: renderiza vários quadros de uma composição em tamanho reduzido
// e junta tudo num PNG só (composição FolhaContato). Serve para conferir o layout
// olhando UMA imagem em vez de um PNG por cena (cada imagem aberta pesa no uso de tokens).
//
// Uso:
//   npm run folha -- <Composicao> [--props='{"narracaoId":"<id>"}'] [--quadros=30,150,400 | --n=12]
//                    [--saida=out/<nome>.png] [--colunas=4] [--escala=0.25] [--browser-executable=<caminho>]
//
// Sem --quadros, pega --n quadros (padrão 12) espaçados por igual, cada um no meio do seu trecho.
// Depois, abra em tamanho cheio só o quadro com problema: npx remotion still <Composicao> ... --frame=<n>.
// @remotion/bundler e @remotion/renderer vêm instalados com o @remotion/cli (mesma versão 4.0.550).
import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';

const args = process.argv.slice(2);
const opcao = (nome, padrao) => {
  const a = args.find((x) => x.startsWith(`--${nome}=`));
  return a ? a.slice(nome.length + 3) : padrao;
};
const composicaoId = args.find((x) => !x.startsWith('--'));
if (!composicaoId) {
  console.error('Uso: npm run folha -- <Composicao> [--props=...] [--quadros=a,b,c | --n=12] [--saida=...]');
  process.exit(1);
}

const inputProps = JSON.parse(opcao('props', '{}'));
const escala = Number(opcao('escala', '0.25'));
const colunas = Number(opcao('colunas', '4'));
const browserExecutable = opcao('browser-executable', null);
const nomeBase = inputProps.narracaoId ?? composicaoId;
const saida = opcao('saida', `out/${nomeBase}-folha.png`);

console.log('Empacotando o projeto...');
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browser = await openBrowser('chrome', {browserExecutable});

try {
  const comp = await selectComposition({serveUrl, id: composicaoId, inputProps, puppeteerInstance: browser, browserExecutable});

  let quadros;
  const lista = opcao('quadros', null);
  if (lista) {
    quadros = lista.split(',').map((x) => Number(x.trim()));
  } else {
    const n = Math.min(Number(opcao('n', '12')), comp.durationInFrames);
    quadros = Array.from({length: n}, (_, i) => Math.floor(((i + 0.5) * comp.durationInFrames) / n));
  }
  const fora = quadros.filter((q) => !Number.isInteger(q) || q < 0 || q >= comp.durationInFrames);
  if (fora.length) throw new Error(`Quadros fora da composição (0 a ${comp.durationInFrames - 1}): ${fora.join(', ')}`);

  const miniaturas = [];
  for (const frame of quadros) {
    const {buffer} = await renderStill({
      serveUrl,
      composition: comp,
      frame,
      inputProps: comp.props,
      imageFormat: 'jpeg',
      jpegQuality: 80,
      scale: escala,
      output: null,
      puppeteerInstance: browser,
      browserExecutable,
    });
    const segundos = (frame / comp.fps).toFixed(1).replace('.', ',');
    miniaturas.push({src: `data:image/jpeg;base64,${buffer.toString('base64')}`, rotulo: `quadro ${frame} · ${segundos} s`});
    process.stdout.write(`.`);
  }
  console.log('');

  const folhaProps = {
    quadros: miniaturas,
    colunas: Math.min(colunas, miniaturas.length),
    larguraQuadro: Math.round(comp.width * escala),
    alturaQuadro: Math.round(comp.height * escala),
  };
  const folha = await selectComposition({serveUrl, id: 'FolhaContato', inputProps: folhaProps, puppeteerInstance: browser, browserExecutable});
  await renderStill({
    serveUrl,
    composition: folha,
    frame: 0,
    inputProps: folhaProps,
    imageFormat: 'png',
    output: path.resolve(saida),
    puppeteerInstance: browser,
    browserExecutable,
  });
  console.log(`Folha com ${miniaturas.length} quadros (${folha.width} × ${folha.height}): ${saida}`);
} finally {
  await browser.close({silent: true});
}
