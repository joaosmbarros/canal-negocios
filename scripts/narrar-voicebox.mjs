#!/usr/bin/env node
// Gera a narração de um roteiro com o voicebox (local, sem custo por caractere).
//
// Uso:  node scripts/narrar-voicebox.mjs <id> [--seco] [--forcar] [--saida=<nome>] [--semente=<n>]
//   lê   roteiros/<id>.txt   (linhas começando com # são comentários e não são lidas)
//   grava public/narracao/<nome>.mp3 e public/narracao/<nome>.json
//
//   --seco      só mostra o texto, a contagem de caracteres e o perfil, sem gerar
//   --forcar    sobrescreve uma narração que já existe (guarde a anterior antes)
//   --perfil=<nome>  perfil do voicebox (padrão "João - Negócios Reais")
//   --semente=<n>    semente fixa, para poder repetir uma tomada (padrão 7)
//   --perfil padrão: "Fred - Negócios Reais" (voz do Fred, com autorização dele)
//   --inteiro        gera o texto de uma vez (modo antigo). O padrão é frase por frase:
//                    cada frase sai numa geração, o silêncio das pontas é cortado e as frases
//                    são juntadas com pausa fixa (--pausa-frase=0.55, --pausa-paragrafo=0.9 s).
//                    O clone, treinado num vídeo com cortes secos, emenda as frases se gerar tudo junto.
//   --tempo=<f>      velocidade final sem mudar o tom (padrão 0.93 = 7% mais lento; 1 = sem mudar)
//   As frases ficam em public/narracao/frases/<nome>/; uma frase com o mesmo texto não é gerada de novo.
//
// Precisa do voicebox aberto (API em http://127.0.0.1:17493) e do ffmpeg
// (variável FFMPEG ou o caminho do winget abaixo).
// API conferida em 28/12/2026 no /openapi.json do voicebox 0.7.3:
//   POST /generate {profile_id, text, language, engine, model_size, seed, max_chunk_chars, crossfade_ms, normalize}
//   GET  /generate/{id}/status   GET /audio/{id}
// O voicebox 0.7.3 não devolve tempo por palavra (nem na transcrição), então o .json sai
// com "palavras" vazio. A legenda e o sincronismo das cenas precisam de um alinhamento à parte.

import {execFileSync, spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {lerRoteiro} from './narrar.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const api = process.env.VOICEBOX_URL || 'http://127.0.0.1:17493';
const ffmpeg =
  process.env.FFMPEG ||
  join(process.env.LOCALAPPDATA ?? '', 'Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin/ffmpeg.exe');

const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function json(caminho, opcoes) {
  const r = await fetch(api + caminho, opcoes);
  const corpo = await r.text();
  if (!r.ok) throw new Error(`${caminho}: HTTP ${r.status} ${corpo.slice(0, 300)}`);
  return JSON.parse(corpo);
}

async function main() {
  const args = process.argv.slice(2);
  const id = args.find((a) => !a.startsWith('--'));
  const opcao = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
  const seco = args.includes('--seco');
  const forcar = args.includes('--forcar');
  const nomeSaida = opcao('saida') ?? id;
  const nomePerfil = opcao('perfil') ?? 'Fred - Negócios Reais';
  const semente = Number(opcao('semente') ?? 7);
  const inteiro = args.includes('--inteiro');
  const pausaFrase = Number(opcao('pausa-frase') ?? 0.55);
  const pausaParagrafo = Number(opcao('pausa-paragrafo') ?? 0.9);
  const tempo = Number(opcao('tempo') ?? 0.93);
  if (!id) {
    console.error('Uso: node scripts/narrar-voicebox.mjs <id> [--seco] [--forcar]   (lê roteiros/<id>.txt)');
    process.exit(1);
  }

  const arqRoteiro = join(raiz, 'roteiros', `${id}.txt`);
  if (!existsSync(arqRoteiro)) {
    console.error(`Roteiro não encontrado: ${arqRoteiro}`);
    process.exit(1);
  }
  const texto = lerRoteiro(arqRoteiro).replace(/ ?<[^>]+>/g, '');

  let perfil;
  try {
    perfil = (await json('/profiles')).find((p) => p.name === nomePerfil);
  } catch {
    console.error(`O voicebox não respondeu em ${api}. Abra o app e tente de novo.`);
    process.exit(1);
  }
  if (!perfil) {
    console.error(`Perfil "${nomePerfil}" não existe no voicebox.`);
    process.exit(1);
  }
  const modelo = (await json('/models/status')).models.find((m) => m.model_name === 'qwen-tts-1.7B');
  console.log(`Roteiro "${id}": ${texto.length} caracteres. Perfil: ${perfil.name} (${perfil.sample_count} amostra). Motor: Qwen TTS 1.7B, ${modelo?.downloaded ? 'baixado' : 'NÃO baixado'}. Semente: ${semente}.`);
  const paragrafos = texto.split(/\n\s*\n/).map((p) => p.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const frases = paragrafos.flatMap((p, ip) => p.split(/(?<=[.?!])\s+(?=[A-ZÀ-Ú"“])/).map((t) => ({paragrafo: ip, texto: t.trim()})));
  if (seco) {
    console.log('---\n' + (inteiro ? texto : frases.map((f, i) => `${String(i + 1).padStart(2, '0')} [§${f.paragrafo + 1}] ${f.texto}`).join('\n')) + '\n---\n(--seco: nada foi gerado)');
    return;
  }
  if (!modelo?.downloaded) {
    console.error('O modelo qwen-tts-1.7B ainda não terminou de baixar.');
    process.exit(1);
  }

  const pastaSaida = join(raiz, 'public', 'narracao');
  const arqAudio = join(pastaSaida, `${nomeSaida}.mp3`);
  const arqJson = join(pastaSaida, `${nomeSaida}.json`);
  if (existsSync(arqAudio) && !forcar) {
    console.error(`Já existe ${arqAudio}. Use --forcar para gerar de novo.`);
    process.exit(1);
  }

  const inicio = Date.now();
  mkdirSync(pastaSaida, {recursive: true});
  const arqWav = join(pastaSaida, `${nomeSaida}.wav`);
  const gerar = async (t) => {
    let g = await json('/generate', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({profile_id: perfil.id, text: t, language: 'pt', engine: 'qwen', model_size: '1.7B', seed: semente, require_downloaded: true}),
    });
    while (!['completed', 'failed', 'error', 'cancelled'].includes(g.status)) {
      await espera(5000);
      g = await json(`/history/${g.id}`);
    }
    if (g.status !== 'completed') throw new Error(`A geração terminou como "${g.status}": ${g.error ?? ''}`);
    const r = await fetch(`${api}/audio/${g.id}`);
    if (!r.ok) throw new Error(`/audio/${g.id}: HTTP ${r.status}`);
    return {g, wav: Buffer.from(await r.arrayBuffer())};
  };
  const ff = (a) => execFileSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...a]);
  const duracao = (arq) => {
    const saida = spawnSync(ffmpeg, ['-hide_banner', '-i', arq, '-f', 'null', '-'], {encoding: 'utf8'}).stderr;
    const m = [...saida.matchAll(/time=(\d+):(\d+):([\d.]+)/g)].pop();
    return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : 0;
  };
  let tempos = [];
  const geracoes = [];
  if (inteiro) {
    const {g, wav} = await gerar(texto);
    writeFileSync(arqWav, wav);
    geracoes.push(g.id);
  } else {
    const pastaFrases = join(pastaSaida, 'frases', nomeSaida);
    mkdirSync(pastaFrases, {recursive: true});
    const pedacos = [];
    for (const [i, f] of frases.entries()) {
      const base = join(pastaFrases, String(i + 1).padStart(2, '0'));
      const cortada = `${base}-cortada.wav`;
      if (!(existsSync(cortada) && existsSync(`${base}.txt`) && readFileSync(`${base}.txt`, 'utf8') === f.texto)) {
        const t0 = Date.now();
        const {g, wav} = await gerar(f.texto);
        writeFileSync(`${base}.wav`, wav);
        writeFileSync(`${base}.txt`, f.texto);
        geracoes.push(g.id);
        // corta o silêncio do começo e do fim, para a pausa entre frases ser a que escolhemos
        ff(['-i', `${base}.wav`, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,areverse,aformat=sample_rates=24000:channel_layouts=mono', cortada]);
        console.log(`frase ${i + 1}/${frases.length}: ${((Date.now() - t0) / 1000).toFixed(0)} s | ${f.texto.slice(0, 60)}`);
      } else console.log(`frase ${i + 1}/${frases.length}: já existia`);
      pedacos.push({...f, arq: cortada, dur: duracao(cortada)});
    }
    // junta com as pausas fixas
    const entradas = [];
    let filtro = '';
    let t = 0;
    pedacos.forEach((p, i) => {
      entradas.push('-i', p.arq);
      const pausa = i === pedacos.length - 1 ? 0 : pedacos[i + 1].paragrafo !== p.paragrafo ? pausaParagrafo : pausaFrase;
      filtro += `[${i}]apad=pad_dur=${pausa}[p${i}];`;
      tempos.push({texto: p.texto, paragrafo: p.paragrafo, inicio: t / tempo, fim: (t + p.dur) / tempo});
      t += p.dur + pausa;
    });
    filtro += pedacos.map((_, i) => `[p${i}]`).join('') + `concat=n=${pedacos.length}:v=0:a=1[o]`;
    ff([...entradas, '-filter_complex', filtro, '-map', '[o]', arqWav]);
  }
  const efeito = tempo !== 1 ? ['-af', `rubberband=tempo=${tempo}:formant=preserved:pitchq=quality`] : [];
  ff(['-i', arqWav, ...efeito, '-codec:a', 'libmp3lame', '-b:a', '192k', arqAudio]);
  const segundos = duracao(arqAudio);

  writeFileSync(
    arqJson,
    JSON.stringify(
      {id: nomeSaida, texto, audio: `narracao/${nomeSaida}.mp3`, duracaoSegundos: Math.round(segundos * 100) / 100, frases: tempos.map((x) => ({...x, inicio: +x.inicio.toFixed(2), fim: +x.fim.toFixed(2)})),
        palavras: [], alinhamento: inteiro ? 'pendente' : 'por frase; palavras pendentes',
        voz: perfil.name, perfilId: perfil.id, motor: 'voicebox qwen-tts-1.7B', modo: inteiro ? 'inteiro' : 'frase por frase', pausaFrase, pausaParagrafo, tempo, semente, geracoes,
        segundosParaGerar: Math.round((Date.now() - inicio) / 1000), geradoEm: new Date().toISOString()},
      null,
      2,
    ),
  );
  const g = {duration: segundos};
  console.log(`Pronto: ${arqAudio} (${g.duration?.toFixed(1)} s de áudio, ${Math.round((Date.now() - inicio) / 1000)} s para gerar)`);
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
