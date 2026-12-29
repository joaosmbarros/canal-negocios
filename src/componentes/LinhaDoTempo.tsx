// Linha do tempo de duas faixas: em cima, o que a empresa anunciou; embaixo, o que aconteceu.
// Fica limpa, sem papel nem recorte (regra 6 do estilo documentário).
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {cores, fontes} from '../tema';

export type Marco = {
  /** Posição no tempo, em anos com fração (ex.: 2020.2 para março de 2020). */
  quando: number;
  /** Data escrita como aparece na tela (ex.: "mar/2020"). */
  data: string;
  texto: string;
  faixa: 'anunciou' | 'aconteceu';
  /** Quadro local em que o marco entra. Marcos sem `em` já estão na tela desde o início da cena. */
  em?: number;
  /** Altura do texto: 0 perto da linha, 1 e 2 mais longe, para marcos próximos não se cobrirem. Na faixa de cima, só 0 e 1. */
  nivel?: 0 | 1 | 2;
  /** Marco de capítulo anterior: só o ponto, em cinza. */
  fraco?: boolean;
};

const lim = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const INICIO = 2015;
const FIM = 2027;
const X0 = 150;
const X1 = 1770;
const Y_ANUNCIOU = 300;
const Y_ACONTECEU = 560;
const LARGURA_TEXTO = 380;
const PASSO_NIVEL = 120;

const xDe = (quando: number) => X0 + ((quando - INICIO) / (FIM - INICIO)) * (X1 - X0);

export const LinhaDoTempo: React.FC<{marcos: Marco[]; titulo?: string; nota?: string}> = ({marcos, titulo, nota}) => {
  const f = useCurrentFrame();
  const entrada = (em?: number) => (em === undefined ? 1 : interpolate(f, [em, em + 10], [0, 1], lim));
  return (
    <div style={{position: 'absolute', inset: 0}}>
      {titulo && <div style={{position: 'absolute', left: X0, top: 110, fontFamily: fontes.titulo, fontSize: 60, letterSpacing: -1}}>{titulo}</div>}
      {(['anunciou', 'aconteceu'] as const).map((faixa) => {
        const y = faixa === 'anunciou' ? Y_ANUNCIOU : Y_ACONTECEU;
        return (
          <React.Fragment key={faixa}>
            <div style={{position: 'absolute', left: X0, top: y - 58, fontSize: 26, fontWeight: 600, color: cores.cinza, letterSpacing: 1, textTransform: 'uppercase'}}>
              {faixa === 'anunciou' ? 'O que a empresa anunciou' : 'O que aconteceu'}
            </div>
            <div style={{position: 'absolute', left: X0, width: X1 - X0, top: y, height: 2, background: cores.linha}} />
          </React.Fragment>
        );
      })}
      {marcos.map((m, i) => {
        const y = m.faixa === 'anunciou' ? Y_ANUNCIOU : Y_ACONTECEU;
        const p = entrada(m.em);
        const x = xDe(m.quando);
        const topo = y + 26 + (m.nivel ?? 0) * PASSO_NIVEL;
        // Perto da ponta direita, o texto fica à esquerda do ponto (alinhado à direita), para não sair da tela nem cruzar os fios.
        const aDireita = x > 1250;
        const esquerda = aDireita ? x + 24 - LARGURA_TEXTO : Math.max(x - 24, 40);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: x - 9, top: y - 8, width: 18, height: 18, borderRadius: 9, background: m.fraco ? cores.cinza : cores.texto, opacity: p, transform: `scale(${0.6 + 0.4 * p})`}} />
            {!m.fraco && (
              <div style={{position: 'absolute', left: x, top: y + 10, width: 1, height: topo - y - 14, background: cores.linha, opacity: p}} />
            )}
            {!m.fraco && (
              <div style={{position: 'absolute', left: esquerda, top: topo, width: LARGURA_TEXTO, textAlign: aDireita ? 'right' : 'left', opacity: p, translate: `0px ${(1 - p) * 12}px`}}>
                <div style={{fontSize: 24, fontWeight: 600, color: cores.apoio, fontVariantNumeric: 'tabular-nums'}}>{m.data}</div>
                <div style={{fontSize: 27, lineHeight: 1.22, marginTop: 4}}>{m.texto}</div>
              </div>
            )}
          </React.Fragment>
        );
      })}
      {nota && <div style={{position: 'absolute', left: X0, right: X0, top: 140, fontSize: 30, color: cores.apoio}}>{nota}</div>}
    </div>
  );
};
