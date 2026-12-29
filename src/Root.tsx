import React from 'react';
import {Composition} from 'remotion';
import exemplo from '../episodios/exemplo/resultado.json';
import {Episodio, type EpisodioProps} from './composicoes';
import {ALTURA_ROTULO, FolhaContato, MARGEM, type FolhaContatoProps} from './componentes/FolhaContato';
import {Ep001, type Ep001Props} from './episodios/Ep001';
import {Ep003, estimada003, type Ep003Props} from './episodios/Ep003';
import {EstiloDocumentario} from './referencia/EstiloDocumentario';
import {fontesCarregadas} from './fontes';
import {carregarNarracao} from './narracao';

const FPS = 30;
// Folga depois da última palavra, para o vídeo não cortar seco.
const FOLGA_SEGUNDOS = 1.2;

/** Carrega a narração (com montagem, se houver) e ajusta a duração do vídeo a ela. */
const metadadosComNarracao = async <P extends {narracaoId: string}>({
  props,
  abortSignal,
}: {
  props: P;
  abortSignal: AbortSignal;
}) => {
  await fontesCarregadas;
  const narracao = await carregarNarracao(props.narracaoId, abortSignal);
  if (!narracao) return {props: {...props, narracao: null}};
  return {
    props: {...props, narracao},
    durationInFrames: Math.max(6 * FPS, Math.ceil((narracao.duracaoSegundos + FOLGA_SEGUNDOS) * FPS)),
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Exemplo"
        component={Episodio}
        width={1920}
        height={1080}
        fps={FPS}
        durationInFrames={10 * FPS}
        defaultProps={{narracaoId: 'exemplo', narracao: null, resultado: exemplo} satisfies EpisodioProps}
        calculateMetadata={metadadosComNarracao}
      />
      <Composition
        id="Ep001"
        component={Ep001}
        width={1920}
        height={1080}
        fps={FPS}
        durationInFrames={10 * FPS}
        defaultProps={{narracaoId: '001', narracao: null} satisfies Ep001Props}
        calculateMetadata={metadadosComNarracao}
      />
      <Composition
        id="Ep003"
        component={Ep003}
        width={1920}
        height={1080}
        fps={FPS}
        durationInFrames={10 * FPS}
        defaultProps={{narracaoId: '003', narracao: null} satisfies Ep003Props}
        calculateMetadata={async (opcoes) => {
          const r = await metadadosComNarracao(opcoes);
          if (r.props.narracao) return r;
          // Sem narração: duração da estimativa (as cenas usam os mesmos tempos).
          return {...r, durationInFrames: Math.ceil((estimada003().duracaoSegundos + FOLGA_SEGUNDOS) * FPS)};
        }}
      />
      {/* Referência do estilo de colagem. Não é peça publicada. */}
      <Composition
        id="EstiloDocumentario"
        component={EstiloDocumentario}
        width={1920}
        height={1080}
        fps={FPS}
        durationInFrames={480}
        calculateMetadata={async () => {
          await fontesCarregadas;
          return {};
        }}
      />
      {/* Folha de miniaturas para conferência (npm run folha). Não é peça publicada. */}
      <Composition
        id="FolhaContato"
        component={FolhaContato}
        width={1920}
        height={1080}
        fps={FPS}
        durationInFrames={1}
        defaultProps={{quadros: [], colunas: 4, larguraQuadro: 480, alturaQuadro: 270} satisfies FolhaContatoProps}
        calculateMetadata={async ({props}) => {
          await fontesCarregadas;
          const linhas = Math.max(1, Math.ceil(props.quadros.length / props.colunas));
          const largura = props.colunas * props.larguraQuadro + (props.colunas + 1) * MARGEM;
          const altura = linhas * (props.alturaQuadro + ALTURA_ROTULO) + (linhas + 1) * MARGEM;
          // O codificador pede dimensões pares.
          return {width: largura + (largura % 2), height: altura + (altura % 2)};
        }}
      />
    </>
  );
};
