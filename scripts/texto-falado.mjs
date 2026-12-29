#!/usr/bin/env node
// Grava o texto falado de cada capítulo de um episódio em src/episodios/ep<id>-texto.json.
// A composição usa esse arquivo para estimar os tempos das cenas enquanto a narração não existe;
// quando a narração for gerada, as cenas passam a usar os tempos reais (ver narracaoEstimada em src/narracao.ts).
//
// Uso: node scripts/texto-falado.mjs <id>     (ex.: 003 lê roteiros/003-*.txt)
import {readdirSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {lerRoteiro} from './narrar.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const id = process.argv[2];
if (!id) {
  console.error('Uso: node scripts/texto-falado.mjs <id>');
  process.exit(1);
}
const arquivos = readdirSync(join(raiz, 'roteiros')).filter((f) => new RegExp(`^${id}-\\d+-.*\\.txt$`).test(f)).sort();
const partes = arquivos.map((f) => ({id: f.replace(/\.txt$/, ''), texto: lerRoteiro(join(raiz, 'roteiros', f)).replace(/ ?<[^>]+>/g, '')}));
const saida = join(raiz, 'src', 'episodios', `ep${id}-texto.json`);
writeFileSync(saida, JSON.stringify(partes, null, 2) + '\n');
console.log(`${saida}: ${partes.length} capítulos, ${partes.reduce((s, p) => s + p.texto.length, 0)} caracteres`);
