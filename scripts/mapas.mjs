#!/usr/bin/env node
// Converte contornos do Natural Earth (domínio público) em caminhos SVG prontos para animar no Remotion.
// Uso: node scripts/mapas.mjs <config.json> <saida.json>
// config: {"fontes": {"paises": "<geojson>", "estados": "<geojson>"},
//          "vistas": {"<nome>": {"largura": 1600, "altura": 900, "projecao": "mercator" | "equirretangular",
//                    "caixa": [lonMin, latMin, lonMax, latMax], "camadas": [{"fonte": "paises", "filtro": {"ADM0_A3": ["BRA"]}, "chave": "ADM0_A3"}],
//                    "pontos": {"Rio": [-43.2, -22.9]}}}}
// Cada vista vira {largura, altura, formas: {<chave>: "M..."}, pontos: {<nome>: [x, y]}}.
import {readFileSync, writeFileSync} from 'node:fs';

const [arqConfig, arqSaida] = process.argv.slice(2);
if (!arqConfig || !arqSaida) {
  console.error('Uso: node scripts/mapas.mjs <config.json> <saida.json>');
  process.exit(1);
}
const config = JSON.parse(readFileSync(arqConfig, 'utf8'));
const fontes = Object.fromEntries(Object.entries(config.fontes).map(([k, v]) => [k, JSON.parse(readFileSync(v, 'utf8'))]));

const merc = (lat) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI; // em graus, como a longitude

const saida = {};
for (const [nome, v] of Object.entries(config.vistas)) {
  const [lon0, lat0, lon1, lat1] = v.caixa;
  const yDe = v.projecao === 'mercator' ? merc : (lat) => lat;
  const escala = Math.min(v.largura / (lon1 - lon0), v.altura / (yDe(lat1) - yDe(lat0)));
  const larg = (lon1 - lon0) * escala;
  const alt = (yDe(lat1) - yDe(lat0)) * escala;
  const dx = (v.largura - larg) / 2;
  const dy = (v.altura - alt) / 2;
  const proj = ([lon, lat]) => [dx + (lon - lon0) * escala, dy + (yDe(lat1) - yDe(Math.max(-85, Math.min(85, lat)))) * escala];
  const anel = (pts) => {
    const out = [];
    for (const p of pts) {
      const q = proj(p);
      const u = out[out.length - 1];
      if (!u || Math.hypot(q[0] - u[0], q[1] - u[1]) > (v.tolerancia ?? 1.2)) out.push(q);
    }
    return out.length > 2 ? 'M' + out.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z' : '';
  };
  const formas = {};
  for (const c of v.camadas) {
    for (const f of fontes[c.fonte].features) {
      const p = f.properties;
      if (c.filtro && !Object.entries(c.filtro).every(([k, vals]) => vals.includes(p[k]))) continue;
      const g = f.geometry;
      const polis = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
      const d = polis.map((poli) => poli.map(anel).join('')).join('');
      if (d) formas[String(p[c.chave])] = (formas[String(p[c.chave])] ?? '') + d;
    }
  }
  const pontos = Object.fromEntries(Object.entries(v.pontos ?? {}).map(([k, p]) => [k, proj(p).map((n) => Math.round(n * 10) / 10)]));
  saida[nome] = {largura: v.largura, altura: v.altura, formas, pontos};
  console.log(`${nome}: ${Object.keys(formas).length} formas, ${Object.keys(pontos).length} pontos`);
}
writeFileSync(arqSaida, JSON.stringify(saida));
console.log(`${arqSaida}: ${(JSON.stringify(saida).length / 1024).toFixed(0)} KB`);
