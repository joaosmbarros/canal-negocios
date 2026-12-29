// Colagem de documentário: recortes rasgados, manchetes e marcas à mão. Regras em .claude/skills/video-longo/references/estilo-documentario.md
import React, {useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {cores, fontes} from '../tema';

const textura = (n: string) => staticFile(`texturas/${n}.png`);
const lim = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Caminhos em % da largura e da altura da palavra (já com a sobra de cada marca).
const MARCAS = {
  circulo: {d: 'M 30 9 C 8 14, 3 38, 5 56 C 8 86, 38 95, 62 92 C 90 88, 97 62, 95 42 C 92 14, 62 3, 40 6 C 28 8, 20 12, 14 20', caixa: (w: number, h: number) => ({x: -h * 0.42, y: -h * 0.1, w: w + h * 0.84, h: h * 1.24}), dura: 20},
  sublinhado: {d: 'M 1 40 C 25 28, 60 30, 99 36 M 96 62 C 70 56, 40 60, 12 72', caixa: (w: number, h: number) => ({x: -4, y: h * 0.88, w: w + 8, h: h * 0.55}), dura: 16},
  grifo: {d: 'M 3 54 C 30 48, 65 52, 97 47', caixa: (w: number, h: number) => ({x: 0, y: h * 0.06, w, h: h * 0.9}), dura: 18},
} as const;
const FOLGA = 60;

/** Marca uma palavra à mão a partir do quadro `em`. Giz sobre fundo escuro, canetão sobre papel. */
export const Marcado: React.FC<{tipo: keyof typeof MARCAS; em: number; material: 'giz' | 'canetao'; cor?: string; largura?: number; children: React.ReactNode}> = ({tipo, em, material, cor, largura, children}) => {
  const f = useCurrentFrame();
  const ref = useRef<HTMLSpanElement>(null);
  const [t, setT] = useState({w: 0, h: 0});
  // Mede a cada quadro: a fonte pode terminar de carregar depois da primeira medida.
  useLayoutEffect(() => {
    const e = ref.current;
    if (e && (e.offsetWidth !== t.w || e.offsetHeight !== t.h)) setT({w: e.offsetWidth, h: e.offsetHeight});
  });
  const marca = MARCAS[tipo];
  const c = marca.caixa(t.w, t.h);
  const p = interpolate(f, [em, em + marca.dura], [0, 1], {...lim, easing: Easing.inOut(Easing.quad)});
  const passo = Math.floor(f / 4) % 4; // a textura treme de leve, como quadro a quadro
  const pos = `${passo * 37}px ${passo * 53}px`;
  const mascara = `url(${textura(material)})`;
  let n = 0;
  const d = marca.d.replace(/\d+(?:\.\d+)?/g, (v) => String((Number(v) / 100) * (n++ % 2 ? c.h : c.w) + FOLGA));
  const tinta = cor ?? (tipo === 'grifo' ? cores.grifo : material === 'giz' ? cores.texto : cores.canetao);
  const espessura = largura ?? (tipo === 'grifo' ? t.h * 0.72 : material === 'giz' ? 8 : 13);
  return (
    <span ref={ref} style={{position: 'relative', display: 'inline-block', whiteSpace: 'nowrap'}}>
      {children}
      {t.w > 0 && p > 0 && (
        <svg width={c.w + 2 * FOLGA} height={c.h + 2 * FOLGA} style={{position: 'absolute', left: c.x - FOLGA, top: c.y - FOLGA, maxWidth: 'none', mixBlendMode: material === 'canetao' ? 'multiply' : 'normal', WebkitMaskImage: mascara, maskImage: mascara, WebkitMaskPosition: pos, maskPosition: pos}}>
          <path d={d} fill="none" stroke={tinta} strokeWidth={espessura} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - p} />
        </svg>
      )}
    </span>
  );
};

/** Papel ou foto rasgada que pousa na mesa. `img` é um PNG de `public/`, feito por scripts/recortar.py. */
export const Recorte: React.FC<{img: string; em: number; x: number; y: number; largura: number; giro?: number; children?: React.ReactNode}> = ({img, em, x, y, largura, giro = 0, children}) => {
  const f = useCurrentFrame();
  const e = interpolate(f, [em, em + 9], [0, 1], {...lim, easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', left: x, top: y, width: largura, color: cores.tinta, opacity: interpolate(f, [em, em + 3], [0, 1], lim), transform: `translateY(${(1 - e) * -26}px) rotate(${giro + (1 - e) * 2.5}deg) scale(${1.07 - 0.07 * e})`, filter: 'drop-shadow(0 14px 16px rgba(0,0,0,.55))'}}>
      <Img src={staticFile(img)} style={{width: '100%', display: 'block'}} />
      {children}
    </div>
  );
};

/** Manchete real, com veículo e data, na tipografia do canal. O título vai literal; use <Marcado> dentro dele. */
export const Manchete: React.FC<{veiculo: string; data: string; em: number; x: number; y: number; giro?: number; corpo?: number; children: React.ReactNode}> = ({veiculo, data, em, x, y, giro = -1.4, corpo = 101, children}) => (
  <Recorte img="texturas/papel-manchete.png" em={em} x={x} y={y} largura={1240} giro={giro}>
    <div style={{position: 'absolute', inset: '74px 90px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 27, fontWeight: 600, borderBottom: `3px solid ${cores.tinta}`, paddingBottom: 16}}>
        <span>{veiculo}</span>
        <span>{data}</span>
      </div>
      <div style={{fontFamily: fontes.titulo, fontWeight: 500, fontSize: corpo, lineHeight: 1.03, letterSpacing: -2.5, marginTop: 34}}>{children}</div>
    </div>
  </Recorte>
);

/** Aproximação lenta da cena. */
export const Camera: React.FC<{duracao: number; children: React.ReactNode}> = ({duracao, children}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{transform: `scale(${interpolate(f, [0, duracao], [1, 1.035], lim)})`}}>{children}</AbsoluteFill>;
};

/** Crédito de foto ou fonte do dado. Obrigatório em toda cena com imagem, manchete ou número. */
export const Fonte: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position: 'absolute', left: 110, bottom: 58, fontSize: 25, color: cores.cinza}}>{children}</div>
);

/** Grão de filme, uma vez por vídeo, por cima de tudo. */
export const Grao: React.FC = () => {
  const g = Math.floor(useCurrentFrame() / 3);
  return <AbsoluteFill style={{backgroundImage: `url(${textura('grao')})`, backgroundPosition: `${(g * 317) % 1920}px ${(g * 211) % 1080}px`, mixBlendMode: 'overlay', opacity: 0.2}} />;
};

/**
 * Clipe de arquivo numa moldura de cópia fotográfica, um pouco torto, que pousa como o Recorte.
 * `video` é um MP4 de `public/` já cortado e em preto e branco (2 a 6 s, sem som).
 * Os filmes de arquivo têm 640 × 480: por isso ficam em moldura, nunca em tela cheia.
 */
export const Clipe: React.FC<{video: string; em: number; x: number; y: number; largura: number; giro?: number}> = ({video, em, x, y, largura, giro = 0}) => {
  const f = useCurrentFrame();
  const e = interpolate(f, [em, em + 9], [0, 1], {...lim, easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', left: x, top: y, width: largura, padding: 18, paddingBottom: 46, background: '#E8E4DA', opacity: interpolate(f, [em, em + 3], [0, 1], lim), transform: `translateY(${(1 - e) * -26}px) rotate(${giro + (1 - e) * 2.5}deg) scale(${1.07 - 0.07 * e})`, boxShadow: '0 18px 30px rgba(0,0,0,.55)'}}>
      <div style={{position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', background: '#111'}}>
        <OffthreadVideo src={staticFile(video)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.05)'}} />
        <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 90px rgba(0,0,0,.55)'}} />
      </div>
    </div>
  );
};
