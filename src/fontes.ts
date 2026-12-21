// Fontes locais (SIL OFL 1.1, uso comercial permitido). Arquivos em public/fonts,
// copiados dos pacotes @fontsource (licenças na mesma pasta). Carregar localmente evita depender da internet no render.
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

const arquivos = [
  {family: 'Newsreader', weight: '400', file: 'newsreader-latin-400-normal.woff2'},
  {family: 'Newsreader', weight: '500', file: 'newsreader-latin-500-normal.woff2'},
  {family: 'Instrument Sans', weight: '400', file: 'instrument-sans-latin-400-normal.woff2'},
  {family: 'Instrument Sans', weight: '600', file: 'instrument-sans-latin-600-normal.woff2'},
  {family: 'Instrument Sans', weight: '700', file: 'instrument-sans-latin-700-normal.woff2'},
];

export const fontesCarregadas = Promise.all(
  arquivos.map(({family, weight, file}) =>
    loadFont({family, weight, url: staticFile(`fonts/${file}`)}),
  ),
);
