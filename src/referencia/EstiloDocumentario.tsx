// Cena de referência do estilo aprovado pelo autor em 27/12/2026. Não é peça publicada.
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {Camera, Fonte, Grao, Manchete, Marcado, Recorte} from '../componentes/Colagem';
import {cores, fontes} from '../tema';

const surge = (f: number, em: number) => interpolate(f, [em, em + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const CenaFoto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Camera duracao={165}>
        <Recorte img="exemplo/carona.png" em={2} x={70} y={165} giro={-2.2} largura={1060} />
        <div style={{position: 'absolute', left: 1190, top: 255, width: 640, fontFamily: fontes.titulo, fontSize: 86, lineHeight: 1.1, letterSpacing: -1.5, opacity: surge(f, 22)}}>
          Por que o BlaBlaCar levou <Marcado tipo="circulo" em={62} material="giz">dez anos</Marcado>
          <br />
          para cobrar pela carona?
        </div>
      </Camera>
      <Fonte>Foto: Rondal Partridge, Califórnia, 1940. Arquivo Nacional dos EUA.</Fonte>
    </>
  );
};

const CenaManchete: React.FC = () => (
  <>
    <Camera duracao={150}>
      <Recorte img="exemplo/carro.png" em={0} x={1080} y={95} giro={4.5} largura={720} />
      <Manchete veiculo="NeoFeed" data="27 de novembro de 2026" em={10} x={120} y={290}>
        BlaBlaCar vira a chave e acelera <Marcado tipo="grifo" em={46} material="canetao">busca por receitas</Marcado> no Brasil
      </Manchete>
    </Camera>
    <Fonte>Título original da reportagem, recomposto pelo canal.</Fonte>
  </>
);

const Preco: React.FC<{rotulo: string; children: React.ReactNode}> = ({rotulo, children}) => (
  <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{fontSize: 38, fontWeight: 600}}>{rotulo}</div>
    <div style={{fontFamily: fontes.titulo, fontWeight: 500, fontSize: 168, lineHeight: 1.2, letterSpacing: -5, marginTop: 6}}>{children}</div>
  </div>
);

const CenaPrecos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Camera duracao={165}>
        <div style={{position: 'absolute', left: 110, top: 120, fontFamily: fontes.titulo, fontSize: 80, letterSpacing: -1.5}}>Do Rio a Cabo Frio</div>
        <Recorte img="texturas/papel-a.png" em={8} x={190} y={290} giro={1.8} largura={700}>
          <Preco rotulo="Ônibus, a partir de">R$ 81</Preco>
        </Recorte>
        <Recorte img="texturas/papel-b.png" em={34} x={1010} y={270} giro={-2.4} largura={700}>
          <Preco rotulo="Carona">
            <Marcado tipo="circulo" em={62} material="canetao">R$ 55</Marcado>
          </Preco>
        </Recorte>
        <div style={{position: 'absolute', left: 1120, top: 800, fontSize: 50, opacity: surge(f, 88)}}>
          pagos <Marcado tipo="sublinhado" em={104} material="giz">dentro do carro</Marcado>
        </div>
      </Camera>
      <Fonte>Preços consultados pelo Diário do Rio em 10/06/2026.</Fonte>
    </>
  );
};

export const EstiloDocumentario: React.FC = () => (
  <AbsoluteFill style={{background: cores.fundo, color: cores.texto, fontFamily: fontes.texto, overflow: 'hidden'}}>
    <Sequence durationInFrames={165}><CenaFoto /></Sequence>
    <Sequence from={165} durationInFrames={150}><CenaManchete /></Sequence>
    <Sequence from={315} durationInFrames={165}><CenaPrecos /></Sequence>
    <Grao />
  </AbsoluteFill>
);
