import React from 'react';
import {Html5Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import type {SegmentoAudio} from '../narracao';

/**
 * Toca os trechos de uma NarracaoMontada (ver src/narracao.ts), cada um no seu ponto da linha do tempo.
 * Corte com `durationInFrames` (na versão 4.0.550, `trimAfter`/`endAt` estão obsoletos).
 */
export const AudioNarracao: React.FC<{segmentos: SegmentoAudio[]}> = ({segmentos}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {segmentos.map((s, i) => (
        <Sequence key={i} from={Math.round(s.inicio * fps)} layout="none" name={`Narração ${i + 1}`}>
          <Html5Audio src={staticFile(s.audio)} durationInFrames={Math.round(s.duracao * fps)} />
        </Sequence>
      ))}
    </>
  );
};
