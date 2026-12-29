// Movimento para as cenas de texto: mapas, bandeiras, números que crescem, barras, balões de conversa e transição de papel.
// Sem ícones nem degradês (regra 9 de .claude/skills/video-longo/references/estilo-documentario.md).
// Os mapas vêm do Natural Earth (domínio público), convertidos por scripts/mapas.mjs.
import React from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {cores, fontes} from '../tema';

const lim = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const suave = {...lim, easing: Easing.inOut(Easing.cubic)};

// ---------- mapa ----------

export type Vista = {largura: number; altura: number; formas: Record<string, string>; pontos: Record<string, number[]>};

// Máscara que apaga só a beirada do mapa, para ele não terminar num retângulo.
const BORDA = 'linear-gradient(to right, transparent, #000 7%, #000 93%, transparent), linear-gradient(to bottom, transparent, #000 8%, #000 92%, transparent)';

type Destaque ={chave: string; em: number; cor?: string};
type Ponto = {nome: string; em: number; rotulo?: string; lado?: 'esq' | 'dir' | 'cima' | 'baixo'};
type Rota = {de: string; ate: string; em: number; dura?: number; curva?: number};
type Foco = {x: number; y: number; escala: number; em: number; dura?: number};

/**
 * Mapa em cinza que se acende por partes. Coordenadas (pontos, foco) estão nas unidades da vista.
 * `foco` aproxima a câmera de um ponto; os traços e rótulos mantêm a espessura na tela.
 */
export const Mapa: React.FC<{
  vista: Vista; em?: number; largura: number; x: number; y: number;
  destaques?: Destaque[]; pontos?: Ponto[]; rotas?: Rota[]; foco?: Foco; so?: string[]; opacidade?: number;
}> = ({vista, em = 0, largura, x, y, destaques = [], pontos = [], rotas = [], foco, so, opacidade = 1}) => {
  const f = useCurrentFrame();
  const {largura: W, altura: H} = vista;
  const z = foco ? interpolate(f, [foco.em, foco.em + (foco.dura ?? 45)], [0, 1], suave) : 0;
  const esc = 1 + ((foco?.escala ?? 1) - 1) * z;
  const vw = W / esc;
  const vh = H / esc;
  const cx = W / 2 + ((foco?.x ?? W / 2) - W / 2) * z;
  const cy = H / 2 + ((foco?.y ?? H / 2) - H / 2) * z;
  const vx = Math.min(Math.max(cx - vw / 2, 0), W - vw);
  const vy = Math.min(Math.max(cy - vh / 2, 0), H - vh);
  const px = vw / largura; // unidades da vista por pixel de tela
  const entra = interpolate(f, [em, em + 12], [0, 1], lim);
  const chaves = so ?? Object.keys(vista.formas);
  return (
    <svg width={largura} height={(largura * H) / W} viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{position: 'absolute', left: x, top: y, overflow: 'hidden', opacity: entra * opacidade, WebkitMaskImage: BORDA, maskImage: BORDA, WebkitMaskComposite: 'source-in', maskComposite: 'intersect'}}>
      {chaves.map((k) => (
        <path key={k} d={vista.formas[k]} fill="#252525" stroke="#3E3E3E" strokeWidth={1.1 * px} strokeLinejoin="round" />
      ))}
      {destaques.map((d) => {
        const p = interpolate(f, [d.em, d.em + 18], [0, 1], suave);
        return (
          <g key={d.chave}>
            <path d={vista.formas[d.chave]} fill={d.cor ?? cores.apoio} opacity={p * 0.9} />
            <path d={vista.formas[d.chave]} fill="none" stroke={cores.texto} strokeWidth={2.2 * px} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
          </g>
        );
      })}
      {rotas.map((r) => {
        const [x1, y1] = vista.pontos[r.de];
        const [x2, y2] = vista.pontos[r.ate];
        const c = r.curva ?? 0.25;
        const qx = (x1 + x2) / 2 - (y2 - y1) * c;
        const qy = (y1 + y2) / 2 + (x2 - x1) * c - Math.hypot(x2 - x1, y2 - y1) * c * 0.4;
        const p = interpolate(f, [r.em, r.em + (r.dura ?? 30)], [0, 1], suave);
        return <path key={r.de + r.ate} d={`M${x1} ${y1}Q${qx} ${qy} ${x2} ${y2}`} fill="none" stroke={cores.texto} strokeWidth={3.5 * px} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;
      })}
      {pontos.map((p) => {
        const [x0, y0] = vista.pontos[p.nome];
        const a = interpolate(f, [p.em, p.em + 8], [0, 1], lim);
        const fs = 30 * px;
        const lado = p.lado ?? 'dir';
        const tx = lado === 'esq' ? x0 - 18 * px : lado === 'dir' ? x0 + 18 * px : x0;
        const ty = lado === 'cima' ? y0 - 20 * px : lado === 'baixo' ? y0 + 20 * px + fs * 0.7 : y0 + fs * 0.35;
        return (
          <g key={p.nome} opacity={a}>
            <circle cx={x0} cy={y0} r={(9 + 10 * (1 - a)) * px} fill={cores.texto} />
            <circle cx={x0} cy={y0} r={(9 + 26 * a) * px} fill="none" stroke={cores.texto} strokeWidth={1.5 * px} opacity={1 - a} />
            <text x={tx} y={ty} fontSize={fs} fill={cores.texto} fontFamily={fontes.texto} fontWeight={600} textAnchor={lado === 'esq' ? 'end' : lado === 'dir' ? 'start' : 'middle'} paintOrder="stroke" stroke={cores.fundo} strokeWidth={6 * px}>
              {p.rotulo ?? p.nome}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

// ---------- bandeira ----------

const ChakraIndia: React.FC = () => (
  <g transform="translate(450 300)" stroke="#06038D" fill="none">
    <circle r={92} strokeWidth={14} />
    {Array.from({length: 24}, (_, i) => (
      <line key={i} x1={0} y1={0} x2={0} y2={-88} strokeWidth={6} transform={`rotate(${i * 15})`} />
    ))}
    <circle r={16} fill="#06038D" />
  </g>
);

const BANDEIRAS = {
  india: {proporcao: 2 / 3, desenho: <><rect width={900} height={200} fill="#FF9933" /><rect y={200} width={900} height={200} fill="#FFFFFF" /><rect y={400} width={900} height={200} fill="#138808" /><ChakraIndia /></>},
  franca: {proporcao: 2 / 3, desenho: <><rect width={300} height={600} fill="#002395" /><rect x={300} width={300} height={600} fill="#FFFFFF" /><rect x={600} width={300} height={600} fill="#ED2939" /></>},
  alemanha: {proporcao: 3 / 5, desenho: <><rect width={900} height={180} fill="#000000" /><rect y={180} width={900} height={180} fill="#DD0000" /><rect y={360} width={900} height={180} fill="#FFCE00" /></>},
} as const;

/** Bandeira (desenho oficial, domínio público) tremulando de leve, em faixas. Cores um pouco apagadas, como impressas. */
export const Bandeira: React.FC<{pais: keyof typeof BANDEIRAS; em: number; x: number; y: number; largura: number; giro?: number}> = ({pais, em, x, y, largura, giro = 0}) => {
  const f = useCurrentFrame();
  const b = BANDEIRAS[pais];
  const altura = largura * b.proporcao;
  const N = 36;
  const w = largura / N;
  const e = interpolate(f, [em, em + 10], [0, 1], {...lim, easing: Easing.out(Easing.cubic)});
  const amp = altura * 0.035;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: largura, height: altura + amp * 4, opacity: interpolate(f, [em, em + 4], [0, 1], lim), transform: `translateY(${(1 - e) * -24}px) rotate(${giro}deg)`, filter: 'saturate(.72) drop-shadow(0 14px 16px rgba(0,0,0,.5))'}}>
      {Array.from({length: N}, (_, i) => {
        const fase = i * 0.32 - f * 0.12;
        const dy = Math.sin(fase) * amp * (0.35 + (i / N) * 0.65);
        const sombra = 0.16 * (1 - Math.cos(fase)) * (i / N);
        return (
          <div key={i} style={{position: 'absolute', left: i * w, top: amp * 2 + dy, width: w + 0.6, height: altura, overflow: 'hidden'}}>
            <svg viewBox={`0 0 900 ${900 * b.proporcao}`} width={largura} height={altura} style={{position: 'absolute', left: -i * w}}>
              {b.desenho}
            </svg>
            <div style={{position: 'absolute', inset: 0, background: '#000', opacity: sombra}} />
          </div>
        );
      })}
    </div>
  );
};

// ---------- números ----------

/** Número que cresce de `de` até `ate`. */
export const Contador: React.FC<{de?: number; ate: number; em: number; dura?: number; formato?: (n: number) => string; style?: React.CSSProperties}> = ({de = 0, ate, em, dura = 36, formato = (n) => Math.round(n).toLocaleString('pt-BR'), style}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [em, em + dura], [de, ate], {...lim, easing: Easing.out(Easing.cubic)});
  return <span style={{fontVariantNumeric: 'tabular-nums', opacity: interpolate(f, [em, em + 4], [0, 1], lim), ...style}}>{formato(v)}</span>;
};

/** Barra horizontal que cresce até `fracao` (0 a 1) da largura. */
export const Barra: React.FC<{fracao: number; em: number; largura: number; altura?: number; cor?: string; dura?: number}> = ({fracao, em, largura, altura = 34, cor = cores.texto, dura = 30}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [em, em + dura], [0, 1], {...lim, easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'relative', width: largura, height: altura, background: cores.linha}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: largura * fracao * p, background: cor}} />
    </div>
  );
};

// ---------- conversa ----------

/** Conversa genérica em balões cinza (sem logotipo de aplicativo). Sempre como ilustração. */
export const Baloes: React.FC<{mensagens: {lado: 'esq' | 'dir'; texto: string; em: number}[]; x: number; y: number; largura: number}> = ({mensagens, x, y, largura}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: largura, display: 'flex', flexDirection: 'column', gap: 22}}>
      {mensagens.map((m, i) => {
        const p = interpolate(f, [m.em, m.em + 8], [0, 1], {...lim, easing: Easing.out(Easing.back(1.6))});
        if (f < m.em) return null;
        return (
          <div key={i} style={{alignSelf: m.lado === 'dir' ? 'flex-end' : 'flex-start', maxWidth: largura * 0.78, padding: '20px 30px', fontSize: 38, lineHeight: 1.25, borderRadius: 30, borderBottomLeftRadius: m.lado === 'esq' ? 6 : 30, borderBottomRightRadius: m.lado === 'dir' ? 6 : 30, background: m.lado === 'dir' ? '#4A4A48' : '#2C2C2B', color: cores.texto, opacity: Math.min(1, p * 1.5), transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: m.lado === 'dir' ? 'right bottom' : 'left bottom'}}>
            {m.texto}
          </div>
        );
      })}
    </div>
  );
};

// ---------- transição ----------

/** Folha de papel que cobre a tela no corte e sai arrastada para a direita. Vai no começo da cena. */
export const TransicaoPapel: React.FC<{dura?: number}> = ({dura = 14}) => {
  const f = useCurrentFrame();
  if (f > dura) return null;
  const p = interpolate(f, [0, dura], [0, 1], {...lim, easing: Easing.in(Easing.cubic)});
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Img src={staticFile('texturas/papel-a.png')} style={{position: 'absolute', width: 2800, left: -420 + p * 2900, top: -380, transform: `rotate(${3 + p * 4}deg)`, filter: 'drop-shadow(-20px 0 30px rgba(0,0,0,.6))'}} />
    </AbsoluteFill>
  );
};

// ---------- tela do app ----------

/**
 * Print ou gravação de tela do app, numa moldura de celular simples (sem desenho de aparelho de marca).
 * Use só telas sem dados pessoais (nome, foto, telefone, e-mail, endereço). Crédito: "Reprodução: app do <empresa>, <data>".
 */
export const Celular: React.FC<{img?: string; video?: string; em: number; x: number; y: number; largura: number; giro?: number}> = ({img, video, em, x, y, largura, giro = 0}) => {
  const f = useCurrentFrame();
  const e = interpolate(f, [em, em + 10], [0, 1], {...lim, easing: Easing.out(Easing.cubic)});
  const midia: React.CSSProperties = {width: '100%', display: 'block', filter: 'saturate(.8)'};
  return (
    <div style={{position: 'absolute', left: x, top: y, width: largura, padding: 14, borderRadius: 44, background: '#0B0B0B', border: '2px solid #3A3A3A', opacity: interpolate(f, [em, em + 4], [0, 1], lim), transform: `translateY(${(1 - e) * 40}px) rotate(${giro + (1 - e) * 2}deg)`, boxShadow: '0 24px 40px rgba(0,0,0,.6)'}}>
      <div style={{borderRadius: 32, overflow: 'hidden', background: '#111'}}>
        {video ? <OffthreadVideo src={staticFile(video)} muted style={midia} /> : <Img src={staticFile(img!)} style={midia} />}
      </div>
    </div>
  );
};
