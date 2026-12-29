// Conta do episódio 003 (BlaBlaCar). Modo A: apoio ao mecanismo, sem CDB.
// Rode: node episodios/003-blablacar/conta.mjs  -> grava conta.json ao lado.
// Toda entrada vem de pesquisa.md (seção 4); o que é hipótese está em "simulacoes".
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const r2 = (x) => Math.round(x * 100) / 100;

const entradas = {
  assinaturaMensal: 19.99,     // app do BlaBlaCar, tela da assinatura Piloto vista pelo autor em 28/12/2026 (NeoFeed 27/11/2026 dizia 19,90)
  assinaturaPlanoAnual: 14.9,  // idem, por mês
  taxaPorViagem: 0.15,         // idem; presumo 15% do valor recebido pelo motorista
  taxaPrometidaPassageiro: 0.15, // Startups 13/05/2022 (promessa, nunca aplicada em escala)
  viagensAnoMotoristaFrequenteBR: 90, // Le Ticket 11/01/2026, "mais de 90" [atribuir]
  viagensAnoMotoristaFrequenteFR: 30, // idem, "cerca de 30"
  trechos: {                    // Diário do Rio 10/06/2026, consulta ao site da empresa
    'Rio–Macaé': { carona: 62, onibus: 72 },
    'Rio–Cabo Frio': { carona: 55, onibus: 81 },
    'Rio–Angra': { carona: 49, onibus: 87 },
  },
};

const simulacoes = [
  'Motorista frequente com 90 viagens/ano = 7,5 viagens por mês, todas Rio–Cabo Frio com 3 passageiros (R$ 165 por viagem). O "90" é da empresa e pode contar viagens publicadas, não lotadas.',
  'A taxa de 15% incide sobre o valor que o motorista recebe dos passageiros (a fonte não diz a base).',
  'Taxa de 15% do passageiro aplicada por cima do preço da carona, como na promessa de 2022. Nunca foi cobrada em escala; é ilustração.',
];

const e = entradas;

// 1. A partir de quanto a assinatura compensa para o motorista
const empateMensal = r2(e.assinaturaMensal / e.taxaPorViagem);
const empatePlanoAnual = r2(e.assinaturaPlanoAnual / e.taxaPorViagem);

// 2. Uma viagem Rio–Cabo Frio com 3 passageiros
const cf = e.trechos['Rio–Cabo Frio'];
const viagemCF = 3 * cf.carona;
const taxaViagemCF = r2(viagemCF * e.taxaPorViagem);

// 3. Motorista frequente [simulação]
const viagensMes = e.viagensAnoMotoristaFrequenteBR / 12;
const recebidoMes = r2(viagensMes * viagemCF);
const taxa15Mes = r2(recebidoMes * e.taxaPorViagem);
const assinaturaPorViagem = r2(e.assinaturaMensal / viagensMes);
const assinaturaComoPctDoRecebido = r2((e.assinaturaMensal / recebidoMes) * 100);

// 4. Motorista eventual: 1 viagem por mês, Rio–Macaé com 2 passageiros
const eventualRecebido = 2 * e.trechos['Rio–Macaé'].carona;
const eventualTaxa15 = r2(eventualRecebido * e.taxaPorViagem);

// 5. Se o passageiro pagasse os 15% prometidos [simulação]
const passageiro = Object.fromEntries(
  Object.entries(e.trechos).map(([nome, t]) => {
    const taxa = r2(t.carona * e.taxaPrometidaPassageiro);
    const diferencaOnibus = t.onibus - t.carona;
    return [nome, {
      carona: t.carona,
      onibus: t.onibus,
      diferencaParaOOnibus: diferencaOnibus,
      taxa15: taxa,
      caronaComTaxa: r2(t.carona + taxa),
      fatiaDaDiferencaQueATaxaCome: r2((taxa / diferencaOnibus) * 100),
    }];
  }),
);

const resultado = {
  geradoEm: new Date().toISOString().slice(0, 10),
  entradas,
  simulacoes,
  motorista: {
    empateAssinaturaMensal: empateMensal,
    empateAssinaturaPlanoAnual: empatePlanoAnual,
    viagemRioCaboFrio3Passageiros: { recebido: viagemCF, taxa15: taxaViagemCF },
    frequenteSimulado: {
      viagensPorMes: viagensMes,
      recebidoMes,
      sePagasse15: taxa15Mes,
      assinatura: e.assinaturaMensal,
      assinaturaPorViagem,
      assinaturaComoPctDoRecebido,
    },
    eventual1ViagemMes: { recebido: eventualRecebido, sePagasse15: eventualTaxa15, assinatura: e.assinaturaMensal },
  },
  passageiroSePagasse15: passageiro,
};

const destino = join(dirname(fileURLToPath(import.meta.url)), 'conta.json');
writeFileSync(destino, JSON.stringify(resultado, null, 2) + '\n');
console.log(JSON.stringify(resultado.motorista, null, 2));
console.log(JSON.stringify(resultado.passageiroSePagasse15, null, 2));
