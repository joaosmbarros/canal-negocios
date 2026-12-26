// Gravação do autor: transcrição e troca de voz pela API da ElevenLabs.
// Uso: node scripts/converter.mjs transcrever <audio> <saida.json>
//      node scripts/converter.mjs isolar <audio> <saida.mp3>
//      node scripts/converter.mjs trocar <audio> <saida.mp3> --voz=JOAO
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {basename} from 'node:path';

if (existsSync('.env')) process.loadEnvFile('.env');
const chave = process.env.ELEVENLABS_API_KEY;
if (!chave) throw new Error('Falta ELEVENLABS_API_KEY no .env');

const [acao, entrada, saida, ...resto] = process.argv.slice(2);
const form = new FormData();
const arquivo = new Blob([readFileSync(entrada)]);

let url;
if (acao === 'transcrever') {
  url = 'https://api.elevenlabs.io/v1/speech-to-text';
  form.append('file', arquivo, basename(entrada));
  form.append('model_id', 'scribe_v2');
  form.append('language_code', 'por');
} else if (acao === 'isolar') {
  url = 'https://api.elevenlabs.io/v1/audio-isolation';
  form.append('audio', arquivo, basename(entrada));
} else if (acao === 'trocar') {
  const nome = resto.find((a) => a.startsWith('--voz='))?.slice(6).toUpperCase();
  const voz = process.env[`ELEVENLABS_VOZ_${nome}`];
  if (!voz) throw new Error(`Falta ELEVENLABS_VOZ_${nome} no .env`);
  url = `https://api.elevenlabs.io/v1/speech-to-speech/${encodeURIComponent(voz)}?output_format=mp3_44100_128`;
  form.append('audio', arquivo, basename(entrada));
  form.append('model_id', 'eleven_multilingual_sts_v2');
  form.append('remove_background_noise', 'true');
} else {
  throw new Error('Ação deve ser "transcrever", "isolar" ou "trocar".');
}

const resp = await fetch(url, {method: 'POST', headers: {'xi-api-key': chave}, body: form});
if (!resp.ok) {
  console.error(`Erro ${resp.status} da ElevenLabs:\n${await resp.text()}`);
  process.exit(1);
}
if (acao === 'transcrever') {
  const dados = await resp.json();
  writeFileSync(saida, JSON.stringify(dados, null, 2));
  let anterior = 0;
  for (const p of dados.words.filter((w) => w.type !== 'spacing')) {
    console.log(`${p.start.toFixed(2)}-${p.end.toFixed(2)} (+${(p.start - anterior).toFixed(2)}) ${p.text}`);
    anterior = p.end;
  }
} else {
  writeFileSync(saida, Buffer.from(await resp.arrayBuffer()));
  console.log(`Pronto: ${saida}`);
}
