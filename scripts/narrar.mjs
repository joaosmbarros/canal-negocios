#!/usr/bin/env node
// Gera a narração de um roteiro com a API da ElevenLabs, com tempos por caractere
// (para a legenda sincronizada).
//
// Uso:  npm run narrar -- <id> [--voz=<nome>] [--forcar] [--seco]
//   lê   roteiros/<id>.txt   (linhas começando com # são comentários e não são lidas)
//   grava public/narracao/<id>.mp3 e public/narracao/<id>.json
//
//   --voz=B   usa a voz ELEVENLABS_VOZ_B do .env (vale para qualquer nome: --voz=C usa ELEVENLABS_VOZ_C).
//             Sem --voz, usa ELEVENLABS_VOICE_ID.
//   --velocidade=0.95  fala um pouco mais devagar (1 = normal)
//   --saida=<nome>     grava com outro nome, sem mexer no roteiro
//   --voz-id=<id>      usa o id de uma voz direto, sem passar pelo .env
//   --seco    só mostra o texto, a contagem de caracteres e a voz, sem chamar a API
//   --forcar  sobrescreve uma narração que já existe (gasta créditos de novo)
//
// Endpoint conferido na documentação em 16/12/2026:
//   POST https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps
//   header xi-api-key; corpo {text, model_id}; resposta {audio_base64, alignment, normalized_alignment}
//   https://elevenlabs.io/docs/api-reference/text-to-speech/convert-with-timestamps
// Se a API mudar, confira a página acima antes de alterar este arquivo.

import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Converte o alinhamento por caractere da ElevenLabs em palavras com início e fim (segundos). */
export function alinhamentoParaPalavras(alignment) {
  const {characters, character_start_times_seconds: ini, character_end_times_seconds: fim} = alignment;
  const palavras = [];
  let atual = null;
  let marcacao = false;
  for (let i = 0; i < characters.length; i++) {
    const c = characters[i];
    // pula marcações como <break time="0.4s" />, que não são faladas
    if (c === '<') marcacao = true;
    if (marcacao) {
      if (c === '>') marcacao = false;
      continue;
    }
    if (/\s/.test(c)) {
      if (atual) palavras.push(atual);
      atual = null;
      continue;
    }
    if (!atual) atual = {texto: '', inicio: ini[i], fim: fim[i]};
    atual.texto += c;
    atual.fim = fim[i];
  }
  if (atual) palavras.push(atual);
  return palavras;
}

export function lerRoteiro(caminho) {
  return readFileSync(caminho, 'utf8')
    .split('\n')
    .filter((l) => !l.trimStart().startsWith('#'))
    .join('\n')
    .replace(/\n{2,}/g, '\n\n')
    .trim();
}

async function main() {
  const args = process.argv.slice(2);
  const id = args.find((a) => !a.startsWith('--'));
  const seco = args.includes('--seco');
  const forcar = args.includes('--forcar');
  const argVoz = args.find((a) => a.startsWith('--voz='));
  const opcao = (n) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
  const velocidade = Number(opcao('velocidade') ?? 1);
  const nomeSaida = opcao('saida') ?? id;
  const nomeVoz = argVoz ? argVoz.slice('--voz='.length).trim().toUpperCase() : null;
  if (!id) {
    console.error('Uso: npm run narrar -- <id> [--voz=<nome>] [--seco] [--forcar]   (lê roteiros/<id>.txt)');
    process.exit(1);
  }
  if (argVoz && !/^[A-Z0-9_]+$/.test(nomeVoz)) {
    console.error('Use --voz=<nome>, com letras, números ou _ (ex.: --voz=B, que lê ELEVENLABS_VOZ_B do .env).');
    process.exit(1);
  }

  // .env fica fora do git. process.loadEnvFile existe no Node 20.12+ e 21.7+.
  if (existsSync(join(raiz, '.env'))) process.loadEnvFile(join(raiz, '.env'));
  const varVoz = nomeVoz ? `ELEVENLABS_VOZ_${nomeVoz}` : 'ELEVENLABS_VOICE_ID';
  const vozId = opcao('voz-id') ?? process.env[varVoz];
  // No --seco a API não é chamada, então só avisa (dá para conferir o texto sem .env).
  if (!vozId && !seco) {
    console.error(`Falta ${varVoz} no .env (copie de .env.example).`);
    process.exit(1);
  }

  const arqRoteiro = join(raiz, 'roteiros', `${id}.txt`);
  if (!existsSync(arqRoteiro)) {
    console.error(`Roteiro não encontrado: ${arqRoteiro}`);
    process.exit(1);
  }
  const texto = lerRoteiro(arqRoteiro);
  console.log(`Roteiro "${id}": ${texto.length} caracteres. Voz: ${nomeVoz ?? 'padrão'} (${varVoz} = ${vozId ?? 'não definida no .env'}).`);
  if (seco) {
    console.log('---\n' + texto + '\n---\n(--seco: a API não foi chamada)');
    return;
  }

  const pastaSaida = join(raiz, 'public', 'narracao');
  const arqAudio = join(pastaSaida, `${nomeSaida}.mp3`);
  const arqJson = join(pastaSaida, `${nomeSaida}.json`);
  if (existsSync(arqAudio) && !forcar) {
    console.error(`Já existe ${arqAudio}. Use --forcar para gerar de novo (gasta créditos).`);
    process.exit(1);
  }

  const chave = process.env.ELEVENLABS_API_KEY;
  const modelo = process.env.ELEVENLABS_MODEL_ID || 'eleven_multilingual_v2';
  const formato = process.env.ELEVENLABS_OUTPUT_FORMAT || 'mp3_44100_128';
  if (!chave) {
    console.error('Falta ELEVENLABS_API_KEY no .env (copie de .env.example).');
    process.exit(1);
  }

  const url = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(vozId)}/with-timestamps?output_format=${encodeURIComponent(formato)}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: {'xi-api-key': chave, 'Content-Type': 'application/json'},
    body: JSON.stringify({text: texto, model_id: modelo, voice_settings: {speed: velocidade}}),
  });
  if (!resp.ok) {
    console.error(`Erro ${resp.status} da ElevenLabs:\n${await resp.text()}`);
    process.exit(1);
  }
  const dados = await resp.json();
  if (!dados.audio_base64 || !dados.alignment) {
    console.error('Resposta sem audio_base64 ou alignment. Confira a documentação atual do endpoint.');
    process.exit(1);
  }

  const palavras = alinhamentoParaPalavras(dados.alignment);
  const fins = dados.alignment.character_end_times_seconds;
  const duracaoSegundos = fins[fins.length - 1] ?? 0;

  mkdirSync(pastaSaida, {recursive: true});
  writeFileSync(arqAudio, Buffer.from(dados.audio_base64, 'base64'));
  writeFileSync(
    arqJson,
    JSON.stringify(
      {id: nomeSaida, texto: texto.replace(/ ?<[^>]+>/g, ''), audio: `narracao/${nomeSaida}.mp3`, velocidade, duracaoSegundos, palavras, vozId, voz: nomeVoz, modelo, geradoEm: new Date().toISOString()},
      null,
      2,
    ),
  );
  console.log(`Pronto: ${arqAudio} (${duracaoSegundos.toFixed(1)} s, ${palavras.length} palavras)`);
  console.log('Lembrete: voz de IA. Não apresente a narração como se fosse um especialista humano.');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
