import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {cores, fontes} from '../tema';

export type Palavra = {texto: string; inicio: number; fim: number};

/**
 * Legenda sincronizada com a narração (tempos vindos do ElevenLabs, ver scripts/narrar.mjs).
 * Mostra blocos de até `porBloco` palavras; a palavra falada no momento fica em branco quente, as demais em cinza claro.
 */
export const Legenda: React.FC<{palavras: Palavra[]; porBloco?: number}> = ({palavras, porBloco = 4}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  if (palavras.length === 0) return null;

  const blocos: Palavra[][] = [];
  for (let i = 0; i < palavras.length; i += porBloco) blocos.push(palavras.slice(i, i + porBloco));
  const atual = blocos.find((b) => t >= b[0].inicio && t <= b[b.length - 1].fim + 0.25);
  if (!atual) return null;

  return (
    <div
      style={{
        display: 'inline-block',
        background: cores.fundo,
        color: cores.apoio,
        fontFamily: fontes.texto,
        fontWeight: 700,
        fontSize: 54,
        lineHeight: 1.15,
        padding: '14px 26px',
        borderRadius: 4,
        textAlign: 'center',
      }}
    >
      {atual.map((p, i) => (
        <span key={i} style={{color: t >= p.inicio && t <= p.fim ? cores.texto : cores.apoio}}>
          {p.texto}
          {i < atual.length - 1 ? ' ' : ''}
        </span>
      ))}
    </div>
  );
};
