import {staticFile} from 'remotion';
import type {Palavra} from './componentes/Legenda';

/** Formato gerado por scripts/narrar.mjs em public/narracao/<id>.json */
export type Narracao = {
  id: string;
  texto: string;
  audio: string; // caminho relativo a public/
  duracaoSegundos: number;
  palavras: Palavra[];
  vozId: string;
  /** Nome passado em --voz (ex.: 'B'); null quando usou ELEVENLABS_VOICE_ID. Ausente em narrações antigas. */
  voz?: string | null;
  modelo: string;
  geradoEm: string;
};

/**
 * Montagem opcional em public/narracao/<id>.montagem.json: junta trechos de várias narrações,
 * por exemplo para trocar só o fechamento sem gerar tudo de novo (e sem gastar créditos no resto).
 *   {"partes": [{"id": "peca", "ate": 57.52}, {"id": "peca-fecho"}], "pausa": 0.45}
 * `ate` corta a parte nesse segundo (palavras que terminam depois saem da legenda). `pausa` é o silêncio entre partes.
 */
export type Montagem = {partes: {id: string; ate?: number}[]; pausa?: number};

/** Trecho de áudio na linha do tempo do vídeo: começa em `inicio` e toca `duracao` segundos do arquivo. */
export type SegmentoAudio = {audio: string; inicio: number; duracao: number};

/** O que as composições recebem: palavras já no tempo do vídeo e os trechos de áudio para tocar. */
export type NarracaoMontada = {
  id: string;
  palavras: Palavra[];
  duracaoSegundos: number;
  segmentos: SegmentoAudio[];
};

const lerJson = async <T,>(arquivo: string, signal?: AbortSignal): Promise<T | null> => {
  try {
    const r = await fetch(staticFile(`narracao/${arquivo}`), {signal});
    if (!r.ok) return null;
    return (await r.json()) as T;
  } catch {
    return null;
  }
};

export const montar = (partes: {narracao: Narracao; ate?: number}[], pausa = 0.4, id = partes[0]?.narracao.id ?? ''): NarracaoMontada => {
  const palavras: Palavra[] = [];
  const segmentos: SegmentoAudio[] = [];
  let t = 0;
  partes.forEach(({narracao, ate}, i) => {
    const corte = ate ?? narracao.duracaoSegundos;
    for (const p of narracao.palavras) {
      if (p.fim <= corte + 1e-6) palavras.push({texto: p.texto, inicio: p.inicio + t, fim: p.fim + t});
    }
    segmentos.push({audio: narracao.audio, inicio: t, duracao: corte});
    t += corte + (i < partes.length - 1 ? pausa : 0);
  });
  return {id, palavras, duracaoSegundos: t, segmentos};
};

/**
 * Carrega a narração `id` pronta para a composição. Se existir `<id>.montagem.json`, usa a montagem;
 * senão, usa `<id>.json` inteiro. Devolve null se a narração ainda não foi gerada.
 */
export const carregarNarracao = async (id: string, signal?: AbortSignal): Promise<NarracaoMontada | null> => {
  const montagem = await lerJson<Montagem>(`${id}.montagem.json`, signal);
  if (montagem) {
    const partes = [];
    for (const parte of montagem.partes) {
      const narracao = await lerJson<Narracao>(`${parte.id}.json`, signal);
      // Parte faltando numa montagem é erro: melhor o render falhar do que sair um vídeo sem o trecho.
      if (!narracao) throw new Error(`Montagem ${id}: falta public/narracao/${parte.id}.json`);
      partes.push({narracao, ate: parte.ate});
    }
    return montar(partes, montagem.pausa, id);
  }
  const narracao = await lerJson<Narracao>(`${id}.json`, signal);
  return narracao ? montar([{narracao}], 0, id) : null;
};

const normalizar = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/g, '');

/**
 * Segundo em que a narração começa a dizer `frase` (as primeiras palavras de uma frase do roteiro).
 * Serve para sincronizar as cenas com a fala: se a narração for gerada de novo, as cenas acompanham.
 * Lança erro se a frase não aparecer, para não montar um vídeo fora de sincronia sem perceber.
 */
export const inicioDaFrase = (palavras: Palavra[], frase: string, aPartirDe = 0): number => {
  const alvo = normalizar(frase).split(' ').filter(Boolean);
  const ditas = palavras.map((p) => normalizar(p.texto));
  for (let i = 0; i + alvo.length <= ditas.length; i++) {
    // Frases que se repetem no roteiro: `aPartirDe` (segundos) ignora o que vem antes.
    if (palavras[i].inicio < aPartirDe) continue;
    if (alvo.every((a, j) => ditas[i + j] === a)) return palavras[i].inicio;
  }
  throw new Error(`Frase "${frase}" não encontrada na narração. Confira o roteiro e as deixas da composição.`);
};

/**
 * Narração estimada a partir do texto, para montar e conferir as cenas antes de gerar o áudio.
 * Cada palavra dura em proporção às letras (cerca de `letrasPorSegundo`), com respiro depois de
 * vírgula e de ponto. Não tem áudio: `segmentos` vem vazio. Quando a narração real existir,
 * a composição usa a real e as cenas se ajustam sozinhas, porque são presas às frases.
 */
export const narracaoEstimada = (
  partes: {id: string; texto: string}[],
  {letrasPorSegundo = 15, pausaVirgula = 0.18, pausaPonto = 0.38, pausaCapitulo = 0.45} = {},
  id = 'estimada',
): NarracaoMontada => {
  const palavras: Palavra[] = [];
  let t = 0;
  partes.forEach((parte, i) => {
    for (const texto of parte.texto.split(/\s+/).filter(Boolean)) {
      const dura = (texto.length + 1) / letrasPorSegundo;
      palavras.push({texto, inicio: t, fim: t + dura});
      t += dura;
      if (/[.?!]$/.test(texto)) t += pausaPonto;
      else if (/[,;:]$/.test(texto)) t += pausaVirgula;
    }
    if (i < partes.length - 1) t += pausaCapitulo;
  });
  return {id, palavras, duracaoSegundos: t, segmentos: []};
};
