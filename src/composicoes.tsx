import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {AudioNarracao} from './componentes/AudioNarracao';
import {Legenda} from './componentes/Legenda';
import type {NarracaoMontada} from './narracao';
import {cores, fontes} from './tema';

export type Resultado = {
  negocio: string;
  vendasEmpateCdb: number;
  cenarios: Record<string, {vendas: number; ganho: number; cdb: number; mesesRetorno: number | null}>;
};

export type EpisodioProps = {narracaoId: string; narracao: NarracaoMontada | null; resultado: Resultado};

const reais = (n: number) => `R$ ${Math.round(n).toLocaleString('pt-BR')}`;

/** Modelo inicial: título, tabela de cenários entrando linha a linha e legenda. */
export const Episodio: React.FC<EpisodioProps> = ({narracao, resultado}) => {
  const frame = useCurrentFrame();
  const entrada = (i: number) => interpolate(frame, [20 + i * 20, 35 + i * 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: cores.fundo, color: cores.texto, fontFamily: fontes.texto, padding: '140px 110px 70px'}}>
      <h1 style={{fontFamily: fontes.titulo, fontWeight: 400, fontSize: 76, letterSpacing: -1, margin: 0, paddingBottom: 32, borderBottom: `1px solid ${cores.linha}`}}>{resultado.negocio}</h1>
      <table style={{marginTop: 60, width: '100%', fontSize: 46, borderCollapse: 'collapse', textAlign: 'right'}}>
        <thead>
          <tr style={{color: cores.cinza}}>
            {['Cenário', 'Vendas/mês', 'Ganho do negócio', 'Ganho no CDB'].map((t, i) => (
              <th key={t} style={{textAlign: i ? 'right' : 'left', paddingBottom: 24}}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Object.entries(resultado.cenarios).map(([nome, c], i) => (
            <tr key={nome} style={{opacity: entrada(i)}}>
              <td style={{textAlign: 'left', padding: '22px 0', textTransform: 'capitalize'}}>{nome}</td>
              <td>{reais(c.vendas)}</td>
              <td style={{color: c.ganho > c.cdb ? cores.verde : cores.vermelho, fontWeight: 700}}>{reais(c.ganho)}</td>
              <td>{reais(c.cdb)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{fontSize: 46, opacity: entrada(3)}}>Para empatar com o CDB: vender {reais(resultado.vendasEmpateCdb)} por mês.</p>
      <p style={{fontSize: 28, color: cores.cinza}}>Valores variam por cidade. Não é recomendação de investimento. Narração por IA.</p>
      <div style={{position: 'absolute', top: 40, right: 110, fontWeight: 700, fontSize: 26, lineHeight: 0.92, letterSpacing: -1}}>
        Negócios
        <br />
        Reais
      </div>
      {narracao && (
        <>
          <div style={{position: 'absolute', bottom: 60, left: 0, right: 0, textAlign: 'center'}}>
            <Legenda palavras={narracao.palavras} porBloco={7} />
          </div>
          <AudioNarracao segmentos={narracao.segmentos} />
        </>
      )}
    </AbsoluteFill>
  );
};
