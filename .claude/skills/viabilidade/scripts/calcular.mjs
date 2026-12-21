import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const arquivo = process.argv[2];
if (!arquivo) throw new Error('Uso: node calcular.mjs premissas.json');
const p = JSON.parse(readFileSync(arquivo, 'utf8'));
const variavel = Object.values(p.custosVariaveis).reduce((a, b) => a + b, 0);
if (!(variavel < 1)) throw new Error('Custos variáveis somam 100% ou mais, ou há valor inválido.');
const cdb = p.investimento * p.cdbMensal;
const arred = (n) => Math.round(n * 100) / 100;

const cenarios = Object.fromEntries(Object.entries(p.vendas).map(([nome, vendas]) => {
  const ganho = vendas * (1 - variavel) - p.custosFixos - p.seuTrabalho;
  return [nome, { vendas, ganho: arred(ganho), cdb: arred(cdb), mesesRetorno: ganho > 0 ? arred(p.investimento / ganho) : null }];
}));
const vendasEmpateCdb = arred((cdb + p.custosFixos + p.seuTrabalho) / (1 - variavel));
const pasta = dirname(arquivo);
writeFileSync(join(pasta, 'resultado.json'), JSON.stringify({ negocio: p.negocio, vendasEmpateCdb, cenarios }, null, 2));

const br = (n) => String(n).replace('.', ',');
const linhas = [
  ['Negócio', p.negocio],
  ['Investimento', br(p.investimento)],
  ['Custos variáveis (fração das vendas)', br(arred(variavel))],
  ['Custos fixos por mês', br(p.custosFixos)],
  ['Seu trabalho por mês', br(p.seuTrabalho)],
  ['CDB líquido ao mês (fração)', br(p.cdbMensal)],
  [],
  ['Cenário', 'Vendas por mês', 'Ganho do negócio', 'Ganho no CDB', 'Meses para retorno'],
];
for (const [nome, v] of Object.entries(p.vendas)) {
  const n = linhas.length + 1;
  linhas.push([nome, br(v), `=B${n}*(1-$B$3)-$B$4-$B$5`, '=$B$2*$B$6', `=IF(C${n}>0;$B$2/C${n};"não se paga")`]);
}
// SE() é o nome da função IF no Excel e no Sheets em português
const csv = linhas.map((l) => l.map((c) => `"${String(c).replace(/^=IF\(/, '=SE(').replace(/"/g, '""')}"`).join(';')).join('\n');
writeFileSync(join(pasta, 'planilha.csv'), '\ufeff' + csv);
console.log({ vendasEmpateCdb, cenarios });
