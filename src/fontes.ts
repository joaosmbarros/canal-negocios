// Fontes locais (SIL OFL 1.1, uso comercial permitido). Arquivos em public/fonts,
// copiados dos pacotes @fontsource. Carregar localmente evita depender da internet no render.
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

const arquivos = [
  {family: 'Big Shoulders Display', weight: '800', file: 'big-shoulders-display-latin-800-normal.woff2'},
  {family: 'Big Shoulders Display', weight: '900', file: 'big-shoulders-display-latin-900-normal.woff2'},
  {family: 'Archivo', weight: '400', file: 'archivo-latin-400-normal.woff2'},
  {family: 'Archivo', weight: '500', file: 'archivo-latin-500-normal.woff2'},
  {family: 'Archivo', weight: '700', file: 'archivo-latin-700-normal.woff2'},
];

export const fontesCarregadas = Promise.all(
  arquivos.map(({family, weight, file}) =>
    loadFont({family, weight, url: staticFile(`fonts/${file}`)}),
  ),
);
