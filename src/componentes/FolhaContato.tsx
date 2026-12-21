// Folha de miniaturas: vários quadros de uma peça numa imagem só, para conferir o
// layout gastando uma imagem em vez de uma por cena. Gerada por `npm run folha`;
// não é vídeo publicado.
import React from 'react';
import {AbsoluteFill, Img} from 'remotion';
import {cores, fontes} from '../tema';

export type QuadroFolha = {src: string; rotulo: string};

export type FolhaContatoProps = {
  quadros: QuadroFolha[];
  colunas: number;
  larguraQuadro: number;
  alturaQuadro: number;
};

export const ALTURA_ROTULO = 44;
export const MARGEM = 16;

export const FolhaContato: React.FC<FolhaContatoProps> = ({quadros, colunas, larguraQuadro, alturaQuadro}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: cores.fundo,
        padding: MARGEM,
        display: 'grid',
        gridTemplateColumns: `repeat(${colunas}, ${larguraQuadro}px)`,
        gap: MARGEM,
        alignContent: 'start',
      }}
    >
      {quadros.map((q) => (
        <div key={q.rotulo} style={{display: 'flex', flexDirection: 'column'}}>
          <div
            style={{
              height: ALTURA_ROTULO,
              color: cores.texto,
              fontFamily: fontes.texto,
              fontWeight: 700,
              fontSize: 26,
              lineHeight: `${ALTURA_ROTULO}px`,
            }}
          >
            {q.rotulo}
          </div>
          <Img src={q.src} style={{width: larguraQuadro, height: alturaQuadro, display: 'block'}} />
        </div>
      ))}
    </AbsoluteFill>
  );
};
