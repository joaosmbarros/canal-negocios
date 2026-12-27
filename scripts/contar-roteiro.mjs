// Conta palavras, valores numéricos e frases curtas do texto falado (ignora linhas com #).
// Uso: node scripts/contar-roteiro.mjs roteiros/<id>-*.txt [--texto]
import { readFileSync } from "node:fs";
import { basename } from "node:path";

const TETO_TOTAL = 25; // valores falados no vídeo inteiro
const TETO_CAPITULO = 9; // pico medido nas referências narradas (ver referencia-roteiro.md)

const args = process.argv.slice(2);
const arquivos = args.filter((a) => !a.startsWith("--"));
if (!arquivos.length) {
  console.error("Uso: node scripts/contar-roteiro.mjs <arquivos .txt> [--texto]");
  process.exit(2);
}
const falado = (f) =>
  readFileSync(f, "utf8").split(/\r?\n/).filter((l) => !l.trimStart().startsWith("#")).join("\n").replace(/\n{3,}/g, "\n\n").trim();

if (args.includes("--texto")) {
  console.log(arquivos.map((f, i) => `[Capítulo ${i + 1}]\n\n${falado(f)}`).join("\n\n"));
  process.exit(0);
}

const N = "(?:um|uma|dois|duas|três|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|treze|quatorze|catorze|quinze|dezesseis|dezessete|dezoito|dezenove|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|cem|cento|duzentos|duzentas|trezentos|trezentas|quatrocentos|quatrocentas|quinhentos|quinhentas|seiscentos|seiscentas|setecentos|setecentas|oitocentos|oitocentas|novecentos|novecentas|mil)";
const ESCALA = "(?:milhões|milhão|bilhões|bilhão|mil)(?!\\p{L})(?:\\s+e\\s+mei[oa])?";
const NUM = `(?:\\d[\\d.]*(?:,\\d+)?|(?<!\\p{L})${N}(?:\\s+(?:e\\s+)?${N})*(?!\\p{L}))`;
// Um valor composto ("1 bilhão e 698 milhões de reais", "99 reais e 90 centavos") conta uma vez.
const VALOR = new RegExp(
  `${NUM}(?:\\s+${ESCALA})?(?:\\s+e\\s+${NUM}\\s+${ESCALA})?(?:\\s+de)?(?:\\s+reais(?:\\s+e\\s+${NUM}\\s+centavos)?|\\s+centavos|\\s+por cento|\\s*%)?`,
  "giu",
);
const temUnidade = /reais|centavos|por cento|%|milh|bilh|(?<!\p{L})mil(?!\p{L})/iu;
const ano = /^(?:19|20)\d{2}$/;

// Datas, horas e números que são nome ("linha 9", "linhas 8 e 9") não pesam na memória de quem ouve.
const MES = "(?:janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)";
const FORA = new RegExp(
  `(?<!\\p{L})(?:dia\\s+)?\\d{1,2}º?\\s+de\\s+${MES}|(?<!\\p{L})(?:às|das|são)\\s+\\d{1,2}(?::\\d{2})?(?:\\s+horas)?(?=\\s+(?:da|horas)|[.,](?!\\d))|(?<!\\p{L})linhas?\\s+\\d+(?:\\s+e\\s+\\d+)?|\\d{4}s`,
  "giu",
);

// Conta como valor: todo número em algarismo, menos anos; por extenso, só com unidade ou escala.
const valores = (t) =>
  [...t.replace(FORA, " ").matchAll(VALOR)].map((m) => m[0].trim().replace(/[.,]$/, "")).filter((v) => (/\d/.test(v) ? !ano.test(v) : temUnidade.test(v)));

let palavras = 0, total = 0, curtas = 0, falhou = false;
for (const f of arquivos) {
  const t = falado(f);
  const p = t.split(/\s+/).filter(Boolean).length;
  const v = valores(t);
  const c = t.split(/(?<=[.!?…])\s+/).filter((s) => s.split(/\s+/).filter(Boolean).length <= 3);
  palavras += p; total += v.length; curtas += c.length;
  const acima = v.length > TETO_CAPITULO;
  falhou ||= acima;
  console.log(`${basename(f)}: ${p} palavras, ${t.length} caracteres, ${v.length} valores (teto ${TETO_CAPITULO})${acima ? " ACIMA" : ""}`);
  console.log(`   ${v.join(" | ") || "-"}`);
  if (c.length) console.log(`   frases de até 3 palavras: ${c.join(" / ")}`);
}
falhou ||= total > TETO_TOTAL;
console.log(`\nTOTAL: ${palavras} palavras, ${total} valores (teto ${TETO_TOTAL}), ${curtas} frases de até 3 palavras`);
console.log(falhou ? "Orçamento de números: FAIL" : "Orçamento de números: PASS");
process.exit(falhou ? 1 : 0);
