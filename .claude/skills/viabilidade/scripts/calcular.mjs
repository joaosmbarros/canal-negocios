import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const arquivo = process.argv[2];
if (!arquivo) throw new Error('Uso: node calcular.mjs premissas.json');
const p = JSON.parse(readFileSync(arquivo, 'utf8'));

const arred = (n) => Math.round(n * 100) / 100;
const arred4 = (n) => Math.round(n * 10000) / 10000;
const somaObj = (obj) => {
  if (obj == null) return 0;
  if (typeof obj === 'number') return obj;
  return Object.values(obj).reduce((a, b) => a + b, 0);
};
const exigeNum = (val, nome) => {
  if (typeof val !== 'number' || !Number.isFinite(val)) {
    throw new Error(`Campo inválido ou ausente: ${nome}`);
  }
  return val;
};

const investimento = exigeNum(p.investimento, 'investimento');
const capitalGiro = p.capitalGiro ?? 0;
const capitalTotal = investimento + capitalGiro;
const cdbMensal = exigeNum(p.cdbMensal, 'cdbMensal');
const cdbMes = capitalTotal * cdbMensal;
const seuTrabalho = p.seuTrabalho ?? 0;
const manutencaoMensal = p.reservaManutencaoMensal ?? 0;
const fixosOp = somaObj(p.custosFixos);
const fixosTotais = fixosOp + manutencaoMensal;

const pctVarObj = p.custosVariaveis ?? {};
const pctVar = somaObj(pctVarObj);
if (!(pctVar >= 0 && pctVar < 1)) {
  throw new Error('custosVariaveis (frações) deve somar entre 0 e menos de 1.');
}

const temUnidade = Boolean(p.unidade);
let custoUnitFixo = 0;
let precoUnit = null;
let margemContribuicaoUnit = null;
let margemContribuicaoPct = 1 - pctVar;
let unidadeResumo = null;
const cascataR100 = [];

if (temUnidade) {
  precoUnit = exigeNum(p.unidade.preco, 'unidade.preco');
  if (!(precoUnit > 0)) throw new Error('unidade.preco deve ser > 0.');
  const unitObj = p.unidade.custosUnitarios ?? {};
  custoUnitFixo = somaObj(unitObj);
  const custoVarTotalUnit = custoUnitFixo + precoUnit * pctVar;
  margemContribuicaoUnit = precoUnit - custoVarTotalUnit;
  margemContribuicaoPct = margemContribuicaoUnit / precoUnit;

  for (const [item, valor] of Object.entries(unitObj)) {
    cascataR100.push({ item, reaisPorUnidade: arred(valor), reaisPor100: arred((valor / precoUnit) * 100) });
  }
  for (const [item, frac] of Object.entries(pctVarObj)) {
    cascataR100.push({ item, reaisPorUnidade: arred(precoUnit * frac), reaisPor100: arred(frac * 100) });
  }

  unidadeResumo = {
    nome: p.unidade.nome ?? 'unidade',
    preco: arred(precoUnit),
    custoVariavelTotal: arred(custoVarTotalUnit),
    margemContribuicaoReais: arred(margemContribuicaoUnit),
    margemContribuicaoPct: arred4(margemContribuicaoPct),
    capacidadeMensal: p.unidade.capacidadeMensal ?? null,
    margemPositiva: margemContribuicaoPct > 0,
  };
} else {
  for (const [item, frac] of Object.entries(pctVarObj)) {
    cascataR100.push({ item, reaisPor100: arred(frac * 100) });
  }
}

cascataR100.push({
  item: 'margem de contribuição',
  ...(temUnidade ? { reaisPorUnidade: arred(margemContribuicaoUnit) } : {}),
  reaisPor100: arred(margemContribuicaoPct * 100),
});

const capMensal = p.unidade?.capacidadeMensal > 0 ? p.unidade.capacidadeMensal : null;
const calcEquilibrio = (alvoMensal) => {
  if (!(margemContribuicaoPct > 0)) return null;
  if (temUnidade) {
    const unidadesMes = alvoMensal / margemContribuicaoUnit;
    return {
      vendasMes: arred(unidadesMes * precoUnit),
      unidadesMes: arred(unidadesMes),
      ...(capMensal ? { ocupacaoPct: arred4(unidadesMes / capMensal) } : {}),
    };
  }
  return { vendasMes: arred(alvoMensal / margemContribuicaoPct) };
};

const equilibrio = {
  contabilSemTrabalho: calcEquilibrio(fixosTotais),
  pagandoTrabalho: calcEquilibrio(fixosTotais + seuTrabalho),
  empatandoCdb: calcEquilibrio(fixosTotais + seuTrabalho + cdbMes),
};

const entradas = temUnidade && p.volumes
  ? Object.entries(p.volumes).map(([nome, vol]) => ({ nome, vol, vendas: vol * precoUnit }))
  : Object.entries(p.vendas ?? {}).map(([nome, vendas]) => ({
      nome,
      vol: temUnidade ? vendas / precoUnit : null,
      vendas,
    }));

const cenarios = Object.fromEntries(entradas.map(({ nome, vol, vendas }) => {
  const custoVar = temUnidade ? vol * custoUnitFixo + vendas * pctVar : vendas * pctVar;
  const contribuicao = vendas - custoVar;
  const lucroAntesTrabalho = contribuicao - fixosTotais;
  const lucroAposTrabalho = lucroAntesTrabalho - seuTrabalho;
  const sobraAlemDoCdb = lucroAposTrabalho - cdbMes;
  return [nome, {
    ...(temUnidade ? { volume: arred(vol) } : {}),
    ...(capMensal ? { ocupacaoPct: arred4(vol / capMensal) } : {}),
    vendas: arred(vendas),
    margemContribuicao: arred(contribuicao),
    lucroAntesTrabalho: arred(lucroAntesTrabalho),
    lucroAposTrabalho: arred(lucroAposTrabalho),
    cdb: arred(cdbMes),
    sobraAlemDoCdb: arred(sobraAlemDoCdb),
    mesesRetorno: lucroAposTrabalho > 0 ? arred(capitalTotal / lucroAposTrabalho) : null,
  }];
}));

const saida = [];
if (p.saida?.recuperacoesInvestimento?.length) {
  const meses = exigeNum(p.saida.meses ?? 12, 'saida.meses');
  for (const rec of p.saida.recuperacoesInvestimento) {
    const perdaCapital = investimento * (1 - rec);
    const lucroAntesTrabEmpate = seuTrabalho + cdbMes + perdaCapital / meses;
    const lucroAposTrabEmpate = cdbMes + perdaCapital / meses;
    saida.push({
      meses,
      recuperacaoInvestimentoPct: arred4(rec),
      nota: 'perda apenas sobre o investimento inicial (capital de giro suposto recuperável)',
      perdaCapital: arred(perdaCapital),
      lucroAntesTrabalhoEmpate: arred(lucroAntesTrabEmpate),
      lucroAposTrabalhoEmpate: arred(lucroAposTrabEmpate),
      ...(calcEquilibrio(fixosTotais + lucroAntesTrabEmpate) ?? {}),
    });
  }
}

const resultado = {
  negocio: p.negocio,
  capital: {
    investimento: arred(investimento),
    capitalGiro: arred(capitalGiro),
    capitalTotal: arred(capitalTotal),
    cdbMensal: cdbMensal,
    cdbMes: arred(cdbMes),
  },
  custosMensais: {
    fixosOperacionais: arred(fixosOp),
    reservaManutencao: arred(manutencaoMensal),
    fixosTotais: arred(fixosTotais),
    seuTrabalho: arred(seuTrabalho),
  },
  margemContribuicaoPct: arred4(margemContribuicaoPct),
  margemPositiva: margemContribuicaoPct > 0,
  ...(unidadeResumo ? { unidade: unidadeResumo } : {}),
  cascataR100,
  equilibrio,
  cenarios,
  ...(saida.length ? { saida } : {}),
  simulacoes: p.simulacoes ?? [],
};

const pasta = dirname(arquivo);
writeFileSync(join(pasta, 'resultado.json'), JSON.stringify(resultado, null, 2));

const br = (n) => String(n).replace('.', ',');
const linhas = [];
const add = (row) => { linhas.push(row); return linhas.length; };

add(['Negócio', p.negocio]);
const rInv = add(['Investimento inicial', br(investimento)]);
const rGiro = add(['Capital de giro', br(capitalGiro)]);
const rCapTot = add(['Capital total (invest. + giro)', `=B${rInv}+B${rGiro}`]);
const rCdbTaxa = add(['CDB líquido ao mês (fração)', br(cdbMensal)]);
const rCdbMes = add(['Ganho mensal no CDB', `=B${rCapTot}*B${rCdbTaxa}`]);
const rFixo = add(['Custos fixos operacionais/mês', br(fixosOp)]);
const rManut = add(['Reserva manutenção/depreciação/mês', br(manutencaoMensal)]);
const rTrab = add(['Seu trabalho/mês', br(seuTrabalho)]);
const rVarPct = add(['Custos variáveis (% das vendas)', br(arred4(pctVar))]);
let rPreco = null;
let rUnitFixo = null;
if (temUnidade) {
  rPreco = add([`Preço por ${unidadeResumo.nome}`, br(unidadeResumo.preco)]);
  rUnitFixo = add([`Custo variável fixo por ${unidadeResumo.nome} (R$)`, br(arred(custoUnitFixo))]);
}
add([]);

if (temUnidade) {
  add(['Cenário', `Volume (${unidadeResumo.nome}/mês)`, 'Vendas/mês', 'Margem de contribuição', 'Lucro após trabalho', 'Ganho no CDB', 'Sobra além do CDB', 'Meses p/ retorno']);
  for (const e of entradas) {
    const r = linhas.length + 1;
    linhas.push([
      e.nome,
      br(arred(e.vol)),
      `=B${r}*$B$${rPreco}`,
      `=C${r}*(1-$B$${rVarPct})-B${r}*$B$${rUnitFixo}`,
      `=D${r}-$B$${rFixo}-$B$${rManut}-$B$${rTrab}`,
      `=$B$${rCdbMes}`,
      `=E${r}-F${r}`,
      `=SE(E${r}>0;$B$${rCapTot}/E${r};"não se paga")`,
    ]);
  }
} else {
  add(['Cenário', 'Vendas/mês', 'Margem de contribuição', 'Lucro após trabalho', 'Ganho no CDB', 'Sobra além do CDB', 'Meses p/ retorno']);
  for (const e of entradas) {
    const r = linhas.length + 1;
    linhas.push([
      e.nome,
      br(arred(e.vendas)),
      `=B${r}*(1-$B$${rVarPct})`,
      `=C${r}-$B$${rFixo}-$B$${rManut}-$B$${rTrab}`,
      `=$B$${rCdbMes}`,
      `=D${r}-E${r}`,
      `=SE(D${r}>0;$B$${rCapTot}/D${r};"não se paga")`,
    ]);
  }
}

const csv = linhas.map((l) => l.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\n');
writeFileSync(join(pasta, 'planilha.csv'), '\ufeff' + csv);
console.log(JSON.stringify(resultado, null, 2));