// Ep. 003: BlaBlaCar. Estilo documentário (colagem) com as imagens aprovadas em episodios/003-blablacar/imagens.md.
// As cenas são presas às frases do roteiro. Sem narração, os tempos vêm de narracaoEstimada (texto em ep003-texto.json,
// refeito com `node scripts/texto-falado.mjs 003`); com a narração gerada, as cenas acompanham os tempos reais.
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import conta from '../../episodios/003-blablacar/conta.json';
import {AudioNarracao} from '../componentes/AudioNarracao';
import {Camera, Clipe, Fonte, Grao, Manchete, Marcado, Recorte} from '../componentes/Colagem';
import {Legenda} from '../componentes/Legenda';
import {LinhaDoTempo, type Marco} from '../componentes/LinhaDoTempo';
import {Baloes, Bandeira, Barra, Celular, Contador, Mapa, TransicaoPapel, type Vista} from '../componentes/Movimento';
import mapas from './ep003-mapas.json';
import {inicioDaFrase, narracaoEstimada, type NarracaoMontada} from '../narracao';
import {cores, fontes} from '../tema';
import texto from './ep003-texto.json';

export type Ep003Props = {narracaoId: string; narracao: NarracaoMontada | null};

export const FPS = 30;
export const estimada003 = () => narracaoEstimada(texto, {}, '003-estimada');

const lim = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const reais = (n: number) => `R$ ${n.toLocaleString('pt-BR', {minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2})}`;
const trecho = conta.entradas.trechos['Rio–Cabo Frio'];
const sim = conta.motorista;
const mundo = mapas.mundo as Vista;
const brasil = mapas.brasil as Vista;
const sudeste = mapas.sudeste as Vista;
const EUROPA = ['FRA', 'DEU', 'ESP', 'ITA', 'PRT', 'BEL', 'NLD', 'POL', 'GBR'];
const CREDITO_MAPA = 'Mapa: Natural Earth (domínio público).';

// ---------- tempo das cenas ----------

const CenaCtx = createContext({de: 0, ate: 0});

/** Quadro local (dentro da cena) do segundo `t` do vídeo. */
const useLocal = () => {
  const {de} = useContext(CenaCtx);
  return (t: number, atraso = 0) => Math.max(0, Math.round((t - de + atraso) * FPS));
};

const useDuracao = () => {
  const {de, ate} = useContext(CenaCtx);
  return Math.max(1, Math.round((ate - de) * FPS));
};

/** `papel`: a cena abre com uma folha de papel saindo da tela (usada na virada de capítulo). */
const Cena: React.FC<{de: number; ate: number; nome: string; papel?: boolean; children: React.ReactNode}> = ({de, ate, nome, papel, children}) => (
  <Sequence from={Math.round(de * FPS)} durationInFrames={Math.max(1, Math.round((ate - de) * FPS))} name={nome}>
    <CenaCtx.Provider value={{de, ate}}>
      <AbsoluteFill>{children}</AbsoluteFill>
      {papel && <TransicaoPapel />}
    </CenaCtx.Provider>
  </Sequence>
);

/** Aparece no quadro local `em`, com um leve deslocamento. */
const Surge: React.FC<{em: number; style?: React.CSSProperties; children: React.ReactNode}> = ({em, style, children}) => {
  const p = interpolate(useCurrentFrame(), [em, em + 10], [0, 1], lim);
  return <div style={{...style, opacity: p, translate: `0px ${(1 - p) * 16}px`}}>{children}</div>;
};

const CameraCena: React.FC<{children: React.ReactNode}> = ({children}) => <Camera duracao={useDuracao()}>{children}</Camera>;

// ---------- estilos ----------

const titulo: React.CSSProperties = {fontFamily: fontes.titulo, fontWeight: 400, letterSpacing: -1.5, lineHeight: 1.1};
const rotulo: React.CSSProperties = {fontSize: 30, color: cores.apoio};
const nota: React.CSSProperties = {fontSize: 26, color: cores.cinza};
const numero: React.CSSProperties = {fontFamily: fontes.titulo, fontWeight: 500, letterSpacing: -4, lineHeight: 1, fontVariantNumeric: 'tabular-nums'};

/** Bloco de texto simples, alinhado à esquerda, para as cenas sem colagem. Aproxima devagar durante a cena. */
const Bloco: React.FC<{top?: number; children: React.ReactNode}> = ({top = 170, children}) => {
  const f = useCurrentFrame();
  const dur = useDuracao();
  return <div style={{position: 'absolute', left: 150, right: 150, top, transformOrigin: 'left center', transform: `scale(${interpolate(f, [0, dur], [1, 1.03], lim)})`}}>{children}</div>;
};

/** Item de lista que entra quando é dito. */
const Item: React.FC<{em: number; children: React.ReactNode}> = ({em, children}) => (
  <Surge em={em} style={{fontSize: 46, lineHeight: 1.25, padding: '22px 0', borderTop: `1px solid ${cores.linha}`}}>
    {children}
  </Surge>
);

/** Cartão de papel com um valor grande (preço, multa). */
const Valor: React.FC<{rotulo: string; children: React.ReactNode}> = ({rotulo: r, children}) => (
  <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{fontSize: 36, fontWeight: 600}}>{r}</div>
    <div style={{...numero, fontSize: 150, marginTop: 10}}>{children}</div>
  </div>
);

const PERGUNTA = 'Por que o BlaBlaCar levou dez anos para cobrar pela carona?';

// ---------- linha do tempo (caps. 2, 4 e 5) ----------

const marcosCap2 = (em: {inicio: number; m2020: number; m2022: number; lucro: number}): Marco[] => [
  {quando: 2015.9, data: 'nov/2015', texto: 'Chega ao Brasil, sem cobrar pelas caronas', faixa: 'aconteceu', em: em.inicio},
  {quando: 2020.2, data: 'mar/2020', texto: 'Teste de cobrança do passageiro "entre o fim deste ano e o começo de 2021"', faixa: 'anunciou', em: em.m2020},
  {quando: 2020.8, data: 'out/2020', texto: 'Começa a vender passagens de ônibus no app', faixa: 'aconteceu', em: em.m2020, nivel: 1},
  {quando: 2022.4, data: 'mai/2022', texto: 'Passageiro pagaria cerca de 15% "a partir de 2023"', faixa: 'anunciou', em: em.m2022, nivel: 1},
  {quando: 2022.3, data: '2022', texto: 'O grupo passa a dar lucro no mundo; caronas no Brasil seguem sem cobrança', faixa: 'aconteceu', em: em.lucro},
];

const fracos = (marcos: Marco[]): Marco[] => marcos.map((m) => ({...m, em: undefined, fraco: true, nivel: 0}));

// ---------- cenas ----------

const Cenas: React.FC<{narracao: NarracaoMontada}> = ({narracao}) => {
  // Deixas em ordem: cada uma é procurada depois da anterior, porque há frases repetidas no roteiro.
  let cursor = 0;
  const em = (frase: string) => (cursor = inicioDaFrase(narracao.palavras, frase, cursor));
  const d = {
    // cap. 1
    desce: em('Você desce do carro'), naoCobrou: em('e o aplicativo não me cobrou'), nada: em('nada Mas eu sempre'),
    frances: em('O BlaBlaCar é francês'), europa: em('Lá na Europa'), abril: em('Em abril de 2024'),
    antes: em('E antes disso'), proibir: em('chegou a proibir'), entao: em('Então é isso que eu quero'), dezAnos: em('levou dez anos'),
    // cap. 2
    c2: em('A explicação mais simples'), habito: em('E o hábito pegou'), vinte: em('cerca de 20 milhões'),
    paciencia: em('Essa paciência também'), parece: em('Parece que eles foram'), em2020: em('Em 2020 anunciaram'),
    em2022: em('Em 2022 disseram'), monetizacao: em('cerca de 15 por cento de cada carona'), nenhum: em('Nenhum dos dois anúncios'), desde2022: em('Desde 2022 o grupo'),
    dinheiro: em('Então o dinheiro vinha'), grupo: em('E quem bancava o investimento'), capital: em('A empresa tem capital fechado'),
    sncf: em('Entre os investidores conhecidos'), vnv: em('Outra investidora'), quanto: em('Agora quanto o Brasil'), receita: em('precisam gerar receita'),
    // cap. 3
    c3: em('Em junho de 2026 o jornal Diário'), p55: em('por 55 reais'), p81: em('a partir de 81'),
    reserva: em('O passageiro reserva pelo'), paga: em('e paga ali mesmo'), europa3: em('Na Europa é diferente'),
    alemanha: em('Na Alemanha em 2016'), teveGente: em('Teve gente que achou'), absurdo: em('um absurdo'),
    // cap. 4
    c4: em('Depois daqueles anúncios'), primeira: em('Na primeira o passageiro'), segunda: em('A segunda tentativa'),
    ai: em('Aí com o telefone'), whats: em('pelo WhatsApp e não voltavam'), fechada: em('Uma carona fechada por fora'), diretor: em('Segundo o diretor de operações'),
    // cap. 5
    c5: em('Se o passageiro escapa'), frequentes: em('os motoristas mais frequentes'), porIsso: em('Por isso a cobrança foi parar'),
    terceira: em('a terceira tentativa'), meados: em('Em meados de 2025'), doPassageiro: em('Do passageiro por enquanto'),
    assinatura: em('A assinatura custa o mesmo'), simulacao: em('Numa simulação do canal'), sinais: em('Tem sinais de que'),
    pesquisa: em('Numa pesquisa do próprio'), minhas: em('Nas minhas últimas viagens'), globo: em('Em junho de 2026 o jornal O Globo'),
    proMotorista: em('Pro motorista o risco'), multa: em('quem leva a multa'),
    // cap. 6
    c6: em('A cobrança do motorista caiu'), onibus6: em('As empresas de ônibus dizem'), pagam: em('Elas pagam pra operar'),
    duro: em('O caso mais duro'), proibiu: em('proibiu as caronas'), fora: em('O app ficou fora do ar'), abril26: em('Em abril de 2026 o Tribunal'), final6: em('Mas a decisão final'),
    // cap. 7
    c7: em('Quando a juíza de Curitiba'), hoje: em('Hoje ela existe'), repeticao: em('Só que a repetição'), leitura: em('Na minha leitura'),
    viajar: em('Viajar toda semana'), ganhar: em('Pra ganhar mais'), defender: em('e pra se defender'),
    dez: em('Os dez anos sem cobrar'), passageiroNao: em('o passageiro não precisa'), viagem: em('Na minha viagem pra Campinas'),
    ja: em('Já o motorista que faz'), isso: em('Isso acontece em outros'), fecho: em('No BlaBlaCar quem precisa voltar'),
  };
  const fim = narracao.duracaoSegundos + 1.2;

  return (
    <>
      {/* ===== Cap. 1: abertura ===== */}
      <Cena de={0} ate={d.desce} nome="1 Estrada e nome">
        <C1Estrada />
      </Cena>
      <Cena de={d.desce} ate={d.frances} nome="1 Foto da Dutra">
        <C1Dutra naoCobrou={d.naoCobrou} nada={d.nada} />
      </Cena>
      <Cena de={d.frances} ate={d.abril} nome="1 Empresa francesa">
        <C1Francesa europa={d.europa} />
      </Cena>
      <Cena de={d.abril} ate={d.antes} nome="1 Manchete TechCrunch">
        <C1TechCrunch />
      </Cena>
      <Cena de={d.antes} ate={d.entao} nome="1 Manchete Paraná">
        <ManchetePR marca={d.proibir} />
      </Cena>
      <Cena de={d.entao} ate={d.c2} nome="1 Pergunta">
        <C1Pergunta dezAnos={d.dezAnos} />
      </Cena>

      {/* ===== Cap. 2: foi de propósito ===== */}
      <Cena de={d.c2} ate={d.habito} papel nome="2 Linha do tempo: chegada">
        <LinhaDoTempoCena marcos={(l) => marcosCap2({inicio: l(d.c2, 0.3), m2020: 99999, m2022: 99999, lucro: 99999}).slice(0, 1)} />
      </Cena>
      <Cena de={d.habito} ate={d.paciencia} nome="2 Clipe: fila de carros">
        <C2Habito vinte={d.vinte} />
      </Cena>
      <Cena de={d.paciencia} ate={d.parece} nome="2 Índia">
        <C2India />
      </Cena>
      <Cena de={d.parece} ate={d.em2022} nome="2 Linha do tempo: 2020">
        <LinhaDoTempoCena marcos={(l) => marcosCap2({inicio: 0, m2020: l(d.em2020), m2022: 99999, lucro: 99999}).filter((m) => m.quando < 2021)} />
      </Cena>
      <Cena de={d.em2022} ate={d.nenhum} nome="2 Manchete Startups">
        <C2Startups marca={d.monetizacao} />
      </Cena>
      <Cena de={d.nenhum} ate={d.dinheiro} nome="2 Linha do tempo: 2022">
        <LinhaDoTempoCena marcos={(l) => marcosCap2({inicio: 0, m2020: 0, m2022: 0, lucro: l(d.desde2022)})} />
      </Cena>
      <Cena de={d.dinheiro} ate={d.capital} nome="2 De onde vinha o dinheiro">
        <C2Dinheiro grupo={d.grupo} />
      </Cena>
      <Cena de={d.capital} ate={d.quanto} nome="2 Quem é dono">
        <C2Donos sncf={d.sncf} vnv={d.vnv} />
      </Cena>
      <Cena de={d.quanto} ate={d.c3} nome="2 Manchete NeoFeed">
        <C2NeoFeed marca={d.receita} />
      </Cena>

      {/* ===== Cap. 3: o dinheiro não passa pelo app ===== */}
      <Cena de={d.c3} ate={d.p55} papel nome="3 Manchete Diário do Rio">
        <C3DiarioRio />
      </Cena>
      <Cena de={d.p55} ate={d.reserva} nome="3 Preços Rio–Cabo Frio">
        <C3Precos p81={d.p81} />
      </Cena>
      <Cena de={d.reserva} ate={d.europa3} nome="3 Foto da carona">
        <C3Carona paga={d.paga} />
      </Cena>
      <Cena de={d.europa3} ate={d.alemanha} nome="3 Europa x Brasil">
        <C3EuropaBrasil />
      </Cena>
      <Cena de={d.alemanha} ate={d.teveGente} nome="3 Alemanha 2016">
        <C3Alemanha />
      </Cena>
      <Cena de={d.teveGente} ate={d.c4} nome="3 Manchete test.de">
        <C3Warentest marca={d.absurdo} />
      </Cena>

      {/* ===== Cap. 4: os testes que falharam ===== */}
      <Cena de={d.c4} ate={d.ai} papel nome="4 Linha do tempo: testes 1 e 2">
        <LinhaDoTempoCena
          nota="Datas dos testes 1 e 2 não divulgadas; vieram antes de meados de 2025."
          marcos={(l) => [
            ...fracos(marcosCap2({inicio: 0, m2020: 0, m2022: 0, lucro: 0})),
            {quando: 2024.25, data: 'abr/2024', texto: 'Ainda sem comissão das caronas no Brasil', faixa: 'aconteceu', em: l(d.c4, 0.4)},
            {quando: 2024.8, data: 'teste 1', texto: 'Passageiro paga comissão na reserva (segundo a empresa)', faixa: 'aconteceu', em: l(d.primeira), nivel: 1},
            {quando: 2025.15, data: 'teste 2', texto: 'Contato liberado antes, passageiro paga depois (segundo a empresa)', faixa: 'aconteceu', em: l(d.segunda), nivel: 2},
          ]}
        />
      </Cena>
      <Cena de={d.ai} ate={d.fechada} nome="4 Pelo WhatsApp">
        <C4WhatsApp marca={d.whats} />
      </Cena>
      <Cena de={d.fechada} ate={d.diretor} nome="4 Clipe: passagens de ônibus">
        <CenaClipe video="003/clipes/onibus-passagens.mp4" credito="Ilustração. Freedom Highway (Greyhound, EUA, 1956). Arquivo Prelinger." />
      </Cena>
      <Cena de={d.diretor} ate={d.c5} nome="4 Ônibus no app">
        <C4Onibus />
      </Cena>

      {/* ===== Cap. 5: quem precisa do app toda semana ===== */}
      <Cena de={d.c5} ate={d.frequentes} papel nome="5 Clipe: estrada">
        <CenaClipe video="003/clipes/estrada-aerea.mp4" credito="Ilustração. Highway Hearing (EUA, 1956). Arquivo Prelinger." />
      </Cena>
      <Cena de={d.frequentes} ate={d.porIsso} nome="5 Motorista frequente">
        <C5Frequente />
      </Cena>
      <Cena de={d.porIsso} ate={d.assinatura} nome="5 Linha do tempo: cobrança do motorista">
        <C5Cobranca terceira={d.terceira} meados={d.meados} doPassageiro={d.doPassageiro} />
      </Cena>
      <Cena de={d.assinatura} ate={d.sinais} nome="5 Simulação do canal">
        <C5Simulacao simulacao={d.simulacao} />
      </Cena>
      <Cena de={d.sinais} ate={d.proMotorista} nome="5 Sinais">
        <C5Sinais pesquisa={d.pesquisa} minhas={d.minhas} globo={d.globo} />
      </Cena>
      <Cena de={d.proMotorista} ate={d.c6} nome="5 Multa em Minas">
        <C5Multa multa={d.multa} />
      </Cena>

      {/* ===== Cap. 6: o preço de cobrar do motorista ===== */}
      <Cena de={d.c6} ate={d.onibus6} papel nome="6 Defesa da empresa">
        <C6Lados viacoes={null} />
      </Cena>
      <Cena de={d.onibus6} ate={d.pagam} nome="6 Clipe: ônibus">
        <CenaClipe video="003/clipes/onibus-avenida.mp4" credito="Ilustração. Arteries of New York City (EUA, 1941). Arquivo Prelinger." />
      </Cena>
      <Cena de={d.pagam} ate={d.duro} nome="6 Os dois lados">
        <C6Lados viacoes={0} />
      </Cena>
      <Cena de={d.duro} ate={d.fora} nome="6 Manchete Paraná">
        <ManchetePR marca={d.proibiu} />
      </Cena>
      <Cena de={d.fora} ate={d.c7} nome="6 Paraná na Justiça">
        <C6Parana abril26={d.abril26} final6={d.final6} />
      </Cena>

      {/* ===== Cap. 7: fechamento ===== */}
      <Cena de={d.c7} ate={d.repeticao} papel nome="7 Proibição e assinatura">
        <C7Datas hoje={d.hoje} />
      </Cena>
      <Cena de={d.repeticao} ate={d.viajar} nome="7 Citação da ação">
        <C7Citacao />
      </Cena>
      <Cena de={d.viajar} ate={d.dez} nome="7 Posição delicada">
        <C7Delicada ganhar={d.ganhar} defender={d.defender} />
      </Cena>
      <Cena de={d.dez} ate={d.viagem} nome="7 Passageiro">
        <C7Passageiro marca={d.passageiroNao} />
      </Cena>
      <Cena de={d.viagem} ate={d.ja} nome="7 Busca no app">
        <C7Busca />
      </Cena>
      <Cena de={d.ja} ate={d.isso} nome="7 Clipe: estrada de dentro do carro">
        <CenaClipe video="003/clipes/estrada-dentro.mp4" credito="Ilustração. Highway Hearing (EUA, 1956). Arquivo Prelinger." />
      </Cena>
      <Cena de={d.isso} ate={fim} nome="7 A pergunta volta">
        <C7Pergunta fecho={d.fecho} />
      </Cena>

      {/* Rótulo da leitura do canal: do começo do cap. 7 até o fim do parágrafo de opinião. */}
      <Cena de={d.c7} ate={d.dez} nome="Rótulo: Leitura do canal">
        <div style={{position: 'absolute', left: 110, top: 48, fontSize: 24, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', color: cores.apoio, border: `1px solid ${cores.cinza}`, padding: '8px 16px'}}>
          Leitura do canal
        </div>
      </Cena>
    </>
  );
};

// ---------- cap. 1 ----------

const C1Estrada: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <CameraCena>
        <Clipe video="003/clipes/estrada-carro.mp4" em={0} x={110} y={180} largura={900} giro={-1.8} />
        <Img src={staticFile('003/app/logo.png')} style={{position: 'absolute', left: 1130, top: 470, width: 640, opacity: interpolate(f, [12, 24], [0, 1], lim)}} />
      </CameraCena>
      <Fonte>Ilustração. Highway Hearing (EUA, 1956). Arquivo Prelinger. Logo: reprodução, kit de imprensa do BlaBlaCar.</Fonte>
    </>
  );
};

const C1Dutra: React.FC<{naoCobrou: number; nada: number}> = ({naoCobrou, nada}) => {
  const l = useLocal();
  return (
    <>
      <CameraCena>
        <Recorte img="003/dutra-1958.png" em={0} x={80} y={150} largura={1080} giro={1.6} />
        <Surge em={l(naoCobrou)} style={{...titulo, position: 'absolute', left: 1240, top: 380, width: 580, fontSize: 76}}>
          o aplicativo não me cobrou <Marcado tipo="sublinhado" em={l(nada)} material="giz">nada</Marcado>
        </Surge>
      </CameraCena>
      <Fonte>Rodovia Presidente Dutra, 1958. Arquivo Nacional / Correio da Manhã. Ilustração.</Fonte>
    </>
  );
};

const C1Francesa: React.FC<{europa: number}> = ({europa}) => {
  const l = useLocal();
  return (
    <>
      <Mapa
        vista={mundo} x={80} y={230} largura={960}
        foco={{x: mundo.pontos['França'][0], y: mundo.pontos['França'][1], escala: 3.4, em: 0, dura: 50}}
        destaques={[{chave: 'FRA', em: 16, cor: cores.texto}, ...EUROPA.filter((k) => k !== 'FRA').map((k, i) => ({chave: k, em: l(europa) + i * 2}))]}
      />
      <Recorte img="003/app/home-fr.png" em={18} x={1060} y={150} largura={330} giro={-2} />
      <div style={{position: 'absolute', left: 1440, top: 260, width: 400}}>
        <Surge em={2}>
          <Img src={staticFile('003/app/logo.png')} style={{width: 380, display: 'block'}} />
        </Surge>
        <Surge em={8} style={{fontSize: 44, color: cores.apoio, marginTop: 24}}>empresa francesa</Surge>
        <Surge em={l(europa)} style={{...rotulo, marginTop: 60, lineHeight: 1.3}}>Na Europa, fica com uma parte de cada viagem desde pelo menos 2015.</Surge>
      </div>
      <Fonte>{CREDITO_MAPA} App na França e logo: reprodução, kit de imprensa do BlaBlaCar.</Fonte>
    </>
  );
};

const C1TechCrunch: React.FC = () => (
  <>
    <CameraCena>
      <Manchete veiculo="TechCrunch" data="2 de abril de 2024" em={4} x={330} y={200} corpo={78}>
        After reaching profitability, carpooling platform BlaBlaCar secures $108M debt line
      </Manchete>
      <Surge em={30} style={{position: 'absolute', left: 360, top: 870, width: 1200, fontSize: 30, color: cores.apoio}}>
        "Depois de chegar ao lucro, plataforma de caronas BlaBlaCar garante linha de crédito de US$ 108 milhões" (tradução do canal)
      </Surge>
    </CameraCena>
    <Fonte>Título original da reportagem, recomposto pelo canal.</Fonte>
  </>
);

/** Manchete da decisão no Paraná: abertura (cap. 1) e cap. 6. */
const ManchetePR: React.FC<{marca: number}> = ({marca}) => {
  const l = useLocal();
  return (
    <>
      <CameraCena>
        <Manchete veiculo="Diário do Transporte" data="21 de dezembro de 2024" em={4} x={330} y={190} corpo={74}>
          Justiça do Paraná determina que Blablacar <Marcado tipo="grifo" em={l(marca)} material="canetao">suspenda atividades</Marcado> e órgãos fiscalizem transporte intermunicipal
        </Manchete>
      </CameraCena>
      <Fonte>Título original da reportagem, recomposto pelo canal.</Fonte>
    </>
  );
};

const C1Pergunta: React.FC<{dezAnos: number}> = ({dezAnos}) => {
  const l = useLocal();
  return (
    <>
      <Bloco top={330}>
        <Surge em={2} style={{...titulo, fontSize: 104, maxWidth: 1500}}>
          Por que o BlaBlaCar levou <Marcado tipo="circulo" em={l(dezAnos)} material="giz">dez anos</Marcado> para cobrar pela carona?
        </Surge>
      </Bloco>
      <Surge em={20} style={{...nota, position: 'absolute', left: 150, right: 150, bottom: 58, fontSize: 24}}>
        Valores variam por trecho e por época. Simulações e leituras do canal estão marcadas. Este vídeo não é recomendação personalizada nem promessa de ganho.
      </Surge>
    </>
  );
};

// ---------- cap. 2 ----------

const LinhaDoTempoCena: React.FC<{marcos: (l: ReturnType<typeof useLocal>) => Marco[]; nota?: string}> = ({marcos, nota: n}) => {
  const l = useLocal();
  return (
    <>
      <LinhaDoTempo marcos={marcos(l)} nota={n} />
      <Fonte>Fontes: El País/IHU (2015), Canaltech (2020), NeoFeed (05/03/2020), Startups (13/05/2022), TechCrunch (02/04/2024), Le Ticket (11/01/2026).</Fonte>
    </>
  );
};

const C2Habito: React.FC<{vinte: number}> = ({vinte}) => {
  const l = useLocal();
  return (
    <>
      <CameraCena>
        <Clipe video="003/clipes/fila-carros.mp4" em={0} x={110} y={170} largura={880} giro={1.4} />
        <Surge em={l(vinte)} style={{position: 'absolute', left: 1100, top: 360, width: 700}}>
          <div style={{...numero, fontSize: 130}}>
            <Contador ate={20} em={l(vinte)} formato={(n) => `${Math.round(n)} milhões`} />
          </div>
          <div style={{...rotulo, fontSize: 38, marginTop: 16}}>de pessoas transportadas por ano no Brasil, segundo a empresa (cerca de)</div>
        </Surge>
      </CameraCena>
      <Fonte>Le Ticket, jan/2026 (dado da empresa). Imagem: ilustração, Highway Hearing (EUA, 1956), Arquivo Prelinger.</Fonte>
    </>
  );
};

const C2India: React.FC = () => (
  <>
    <Mapa
      vista={mundo} x={90} y={210} largura={1150}
      foco={{x: mundo.pontos['Índia'][0], y: mundo.pontos['Índia'][1], escala: 2.8, em: 0, dura: 55}}
      destaques={[{chave: 'IND', em: 14, cor: cores.texto}]}
    />
    <div style={{position: 'absolute', left: 1320, top: 200, width: 500}}>
      <Bandeira pais="india" em={8} x={0} y={0} largura={400} giro={1.5} />
      <Surge em={18} style={{...titulo, fontSize: 96, marginTop: 310}}>Índia</Surge>
      <Surge em={26} style={{fontSize: 38, marginTop: 18, lineHeight: 1.3}}>Maior mercado de carona do BlaBlaCar em 2025, e ainda sem cobrar pela carona.</Surge>
    </div>
    <Fonte>TechCrunch, 25/10/2025 (Nicolas Brusson, presidente-executivo). {CREDITO_MAPA}</Fonte>
  </>
);

const C2Startups: React.FC<{marca: number}> = ({marca}) => {
  const l = useLocal();
  return (
    <>
      <CameraCena>
        <Manchete veiculo="Startups" data="13 de maio de 2022" em={4} x={330} y={230} corpo={86}>
          Com aumento no uso de caronas, BlaBlaCar <Marcado tipo="grifo" em={l(marca)} material="canetao">mira monetização</Marcado> no Brasil
        </Manchete>
      </CameraCena>
      <Fonte>Título original da reportagem, recomposto pelo canal.</Fonte>
    </>
  );
};

const C2Dinheiro: React.FC<{grupo: number}> = ({grupo}) => {
  const l = useLocal();
  return (
    <>
      <Bloco>
        <Surge em={2} style={{...titulo, fontSize: 80, marginBottom: 40}}>De onde vinha o dinheiro</Surge>
        <Item em={8}>
          <span style={{color: cores.apoio}}>No Brasil, desde out/2020:</span> passagens de ônibus no app (comissão por bilhete + taxa de serviço do passageiro)
        </Item>
        <Item em={l(grupo)}>
          <span style={{color: cores.apoio}}>No mundo:</span> faturamento do grupo de € 253 milhões em 2023
        </Item>
        <Surge em={l(grupo, 1.5)} style={{...nota, marginTop: 30}}>Receita do Brasil: não divulgada.</Surge>
      </Bloco>
      <Fonte>Canaltech (out/2020), NeoFeed (05/03/2020), TechCrunch (02/04/2024).</Fonte>
    </>
  );
};

const C2Donos: React.FC<{sncf: number; vnv: number}> = ({sncf, vnv}) => {
  const l = useLocal();
  return (
    <>
      <Bloco>
        <Surge em={2} style={{...titulo, fontSize: 80, marginBottom: 40}}>Quem é dono</Surge>
        <Item em={6}>Capital fechado; controle não divulgado. Fundada por 3 sócios (participação atual não divulgada).</Item>
        <Item em={l(sncf)}>SNCF, estatal de trens da França: entrou em 2018, numa rodada de € 101 milhões.</Item>
        <Item em={l(vnv)}>VNV Global (Suécia, ações em bolsa): 13,7% em 30/06/2025; sócia desde 2015.</Item>
      </Bloco>
      <Fonte>Newsroom BlaBlaCar (12/11/2018 e 20/04/2021); VNV Global, relatório do 2º trimestre de 2025.</Fonte>
    </>
  );
};

const C2NeoFeed: React.FC<{marca: number}> = ({marca}) => {
  const l = useLocal();
  return (
    <>
      <CameraCena>
        <Manchete veiculo="NeoFeed" data="27 de novembro de 2026" em={4} x={330} y={240} corpo={92}>
          BlaBlaCar vira a chave e acelera <Marcado tipo="grifo" em={l(marca)} material="canetao">busca por receitas</Marcado> no Brasil
        </Manchete>
      </CameraCena>
      <Fonte>Título original da reportagem, recomposto pelo canal.</Fonte>
    </>
  );
};

// ---------- cap. 3 ----------

const C3DiarioRio: React.FC = () => (
  <>
    <CameraCena>
      <Manchete veiculo="Diário do Rio" data="10 de junho de 2026" em={4} x={330} y={220} corpo={84}>
        Alta nas passagens impulsiona BlaBlaCar no Rio, mas Detro trata serviço como ilegal
      </Manchete>
    </CameraCena>
    <Fonte>Título original da reportagem, recomposto pelo canal.</Fonte>
  </>
);

const C3Precos: React.FC<{p81: number}> = ({p81}) => {
  const l = useLocal();
  return (
    <>
      <CameraCena>
        <div style={{...titulo, position: 'absolute', left: 150, top: 100, fontSize: 76}}>Do Rio a Cabo Frio, jun/2026</div>
        <Mapa
          vista={sudeste} x={90} y={250} largura={1000}
          foco={{x: 1126, y: 474, escala: 2.2, em: 0, dura: 50}}
          pontos={[{nome: 'Rio de Janeiro', em: 6, rotulo: 'Rio', lado: 'baixo'}, {nome: 'Cabo Frio', em: 30, lado: 'cima'}]}
          rotas={[{de: 'Rio de Janeiro', ate: 'Cabo Frio', em: 12, dura: 24, curva: 0.18}]}
        />
        <Recorte img="texturas/papel-b.png" em={8} x={1190} y={200} giro={-2.2} largura={590}>
          <Valor rotulo="Carona">
            <Marcado tipo="circulo" em={20} material="canetao">{reais(trecho.carona)}</Marcado>
          </Valor>
        </Recorte>
        <Recorte img="texturas/papel-a.png" em={l(p81)} x={1210} y={590} giro={1.8} largura={590}>
          <Valor rotulo="Ônibus, a partir de">{reais(trecho.onibus)}</Valor>
        </Recorte>
      </CameraCena>
      <Fonte>Preços do site da empresa, levantados pelo Diário do Rio em 10/06/2026. Trajeto ilustrativo. {CREDITO_MAPA}</Fonte>
    </>
  );
};

const C3Carona: React.FC<{paga: number}> = ({paga}) => {
  const l = useLocal();
  return (
    <>
      <CameraCena>
        <Recorte img="003/carona-1940.png" em={0} x={90} y={150} largura={1000} giro={-1.6} />
        <Surge em={l(paga)} style={{...titulo, position: 'absolute', left: 1180, top: 400, width: 640, fontSize: 80}}>
          pago <Marcado tipo="sublinhado" em={l(paga, 0.6)} material="giz">dentro do carro</Marcado>
        </Surge>
      </CameraCena>
      <Fonte>Carona na estrada, Oakland (EUA), 1940. Rondal Partridge / Arquivo Nacional dos EUA. Ilustração.</Fonte>
    </>
  );
};

const C3EuropaBrasil: React.FC = () => (
  <>
    <Mapa vista={mundo} x={150} y={150} largura={760} foco={{x: mundo.pontos['Europa'][0], y: mundo.pontos['Europa'][1] + 15, escala: 4.2, em: -1, dura: 1}} destaques={EUROPA.map((k, i) => ({chave: k, em: 4 + i * 2}))} />
    <Mapa vista={mundo} x={1010} y={150} largura={760} foco={{x: mundo.pontos['Brasil'][0], y: mundo.pontos['Brasil'][1], escala: 3.2, em: -1, dura: 1}} destaques={[{chave: 'BRA', em: 14}]} />
    <Bloco top={560}>
      <div style={{display: 'flex', gap: 100}}>
        <Surge em={2} style={{flex: 1, borderTop: `1px solid ${cores.linha}`, paddingTop: 30}}>
          <div style={{...titulo, fontSize: 72}}>Europa</div>
          <div style={{fontSize: 44, marginTop: 20, lineHeight: 1.3}}>Passageiro paga no app, adiantado. A empresa fica com cerca de 10%.</div>
        </Surge>
        <Surge em={10} style={{flex: 1, borderTop: `1px solid ${cores.linha}`, paddingTop: 30}}>
          <div style={{...titulo, fontSize: 72}}>Brasil</div>
          <div style={{fontSize: 44, marginTop: 20, lineHeight: 1.3}}>Pix ou dinheiro, direto ao motorista.</div>
        </Surge>
      </div>
    </Bloco>
    <Fonte>El País/IHU, 2015 ("cerca de 10%" de cada transação fora do Brasil). {CREDITO_MAPA}</Fonte>
  </>
);

const C3Alemanha: React.FC = () => (
  <>
    <Bandeira pais="alemanha" em={4} x={1400} y={170} largura={380} giro={-1.5} />
    <Bloco>
      <div style={{maxWidth: 1150}}>
        <Surge em={2} style={{...titulo, fontSize: 80, marginBottom: 40}}>Alemanha, 2016</Surge>
        <Item em={10}>Pagamento só pelo app</Item>
        <Item em={40}>Telefone e e-mail do motorista escondidos até a reserva</Item>
        <Item em={70}>Taxa de € 2 a € 3 por reserva (ex.: Hamburgo–Colônia)</Item>
        <Surge em={90} style={{...nota, marginTop: 30}}>Quantos usuários saíram: não divulgado.</Surge>
      </div>
    </Bloco>
    <Fonte>Stiftung Warentest (15/06/2016); Basic Thinking (15 e 17/11/2016).</Fonte>
  </>
);

const C3Warentest: React.FC<{marca: number}> = ({marca}) => {
  const l = useLocal();
  return (
    <>
      <CameraCena>
        <Manchete veiculo="Stiftung Warentest (test.de)" data="15 de junho de 2016" em={4} x={330} y={260} corpo={110}>
          Blablacar Nutzer sind <Marcado tipo="sublinhado" em={l(marca)} material="canetao">sauer</Marcado>
        </Manchete>
        <Surge em={24} style={{position: 'absolute', left: 360, top: 830, fontSize: 32, color: cores.apoio}}>
          "Usuários do Blablacar estão irritados" (tradução do canal)
        </Surge>
      </CameraCena>
      <Fonte>Título original da reportagem, recomposto pelo canal.</Fonte>
    </>
  );
};

// ---------- cap. 4 ----------

const C4WhatsApp: React.FC<{marca: number}> = ({marca}) => {
  const l = useLocal();
  return (
    <>
      <Bloco top={330}>
        <Surge em={2} style={{...titulo, fontSize: 84, maxWidth: 820}}>
          Os dois acertavam tudo <Marcado tipo="sublinhado" em={l(marca)} material="giz">pelo WhatsApp</Marcado>
        </Surge>
        <Surge em={14} style={{...rotulo, marginTop: 40, maxWidth: 760}}>e não voltavam mais ao aplicativo, segundo a empresa</Surge>
      </Bloco>
      <Baloes
        x={1080} y={230} largura={700}
        mensagens={[
          {lado: 'esq', texto: 'Oi! Ainda tem vaga na sexta?', em: 6},
          {lado: 'dir', texto: 'Tem sim. Me chama no zap', em: 24},
          {lado: 'esq', texto: 'Fechado. Te pago no Pix na hora', em: 44},
          {lado: 'dir', texto: 'Combinado, até sexta', em: 62},
        ]}
      />
      <Fonte>Le Ticket e IKXO, jan/2026 (relato de executivos do BlaBlaCar). Conversa: ilustração do canal.</Fonte>
    </>
  );
};

const C4Onibus: React.FC = () => (
  <>
    <Celular img="003/app/home.png" em={4} x={1370} y={170} largura={440} giro={-1.5} />
    <Bloco top={290}>
      <div style={{display: 'flex', gap: 100}}>
        <Surge em={2}>
          <div style={{...numero, fontSize: 150}}>
            <Contador ate={5} em={2} formato={(n) => `${Math.round(n)} milhões`} />
          </div>
          <div style={{...rotulo, fontSize: 38, marginTop: 16}}>já compraram ônibus pelo app (cerca de)</div>
        </Surge>
        <Surge em={40}>
          <div style={{...numero, fontSize: 150}}>
            <Contador ate={60} em={40} formato={(n) => `${Math.round(n)}%`} />
          </div>
          <div style={{marginTop: 20}}>
            <Barra fracao={0.6} em={40} largura={560} altura={28} />
          </div>
          <div style={{...rotulo, fontSize: 38, marginTop: 16}}>chegaram pela carona</div>
        </Surge>
      </div>
      <Surge em={60} style={{...nota, marginTop: 60}}>Segundo o diretor de operações. Receita com ônibus: não divulgada.</Surge>
    </Bloco>
    <Fonte>NeoFeed, 27/11/2026 (Adrien Tahon, diretor de operações). Reprodução: app do BlaBlaCar, 28/12/2026.</Fonte>
  </>
);

// ---------- cap. 5 ----------

/** Clipe de arquivo sozinho na cena, um pouco maior, com crédito. */
const CenaClipe: React.FC<{video: string; credito: string}> = ({video, credito}) => (
  <>
    <CameraCena>
      <Clipe video={video} em={0} x={460} y={110} largura={1000} giro={-1.2} />
    </CameraCena>
    <Fonte>{credito}</Fonte>
  </>
);

const C5Frequente: React.FC = () => (
  <>
    <Bloco top={240}>
      <Surge em={2} style={{...rotulo, fontSize: 40, marginBottom: 40}}>Viagens por ano dos motoristas mais frequentes</Surge>
      {[
        {pais: 'no Brasil', v: conta.entradas.viagensAnoMotoristaFrequenteBR, txt: (n: number) => `${Math.round(n)}+`, em: 6, cor: cores.texto},
        {pais: 'na França', v: conta.entradas.viagensAnoMotoristaFrequenteFR, txt: (n: number) => `~${Math.round(n)}`, em: 40, cor: cores.apoio},
      ].map((r) => (
        <Surge key={r.pais} em={r.em} style={{display: 'flex', alignItems: 'center', gap: 40, marginTop: 40}}>
          <div style={{fontSize: 44, width: 240, color: r.cor}}>{r.pais}</div>
          <Barra fracao={r.v / conta.entradas.viagensAnoMotoristaFrequenteBR} em={r.em} largura={1000} altura={70} cor={r.cor} dura={36} />
          <div style={{...numero, fontSize: 130, color: r.cor}}>
            <Contador ate={r.v} em={r.em} formato={r.txt} />
          </div>
        </Surge>
      ))}
    </Bloco>
    <Fonte>Le Ticket, 11/01/2026 (dado da empresa).</Fonte>
  </>
);

const C5Cobranca: React.FC<{terceira: number; meados: number; doPassageiro: number}> = ({terceira, meados, doPassageiro}) => {
  const l = useLocal();
  return (
    <>
      <LinhaDoTempo
        marcos={[
          ...fracos(marcosCap2({inicio: 0, m2020: 0, m2022: 0, lucro: 0})),
          {quando: 2024.25, data: 'abr/2024', texto: '', faixa: 'aconteceu', fraco: true},
          {quando: 2024.8, data: 'teste 1', texto: '', faixa: 'aconteceu', fraco: true},
          {quando: 2025.15, data: 'teste 2', texto: '', faixa: 'aconteceu', fraco: true},
          {quando: 2025.0, data: 'teste 3', texto: 'Taxa a cada viagem, cobrada do motorista (hoje 15%)', faixa: 'aconteceu', em: l(terceira)},
          {quando: 2025.5, data: 'meados de 2025', texto: 'Teste 4: assinatura do motorista', faixa: 'aconteceu', em: l(meados), nivel: 1},
          {quando: 2026.3, data: '2026', texto: 'Teste de mensalidade do passageiro, R$ 9,99', faixa: 'aconteceu', em: l(doPassageiro), nivel: 2},
        ]}
        nota={`Hoje: ${reais(conta.entradas.assinaturaMensal)}/mês no app em 28/12/2026 (${reais(conta.entradas.assinaturaPlanoAnual)}/mês no plano anual, segundo a empresa) ou ${conta.entradas.taxaPorViagem * 100}% por viagem.`}
      />
      <Fonte>Le Ticket (11/01/2026); NeoFeed (27/11/2026); app do BlaBlaCar (28/12/2026). Data da taxa por viagem: não divulgada.</Fonte>
    </>
  );
};

const C5Simulacao: React.FC<{simulacao: number}> = ({simulacao}) => {
  const l = useLocal();
  return (
    <>
      <Bloco top={150}>
        <Surge em={2} style={{fontSize: 26, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', color: cores.apoio}}>Simulação do canal</Surge>
        <Surge em={4} style={{...titulo, fontSize: 60, marginTop: 16, maxWidth: 1130}}>
          Motorista no ritmo dos mais frequentes: 7 a 8 viagens por mês, 3 passageiros a {reais(trecho.carona)} até Cabo Frio
        </Surge>
        <div style={{display: 'flex', gap: 90, marginTop: 70}}>
          <Surge em={l(simulacao, 1)}>
            <div style={rotulo}>Assinatura, por viagem</div>
            <div style={{...numero, fontSize: 130, color: cores.verde, marginTop: 10}}>{reais(sim.frequenteSimulado.assinaturaPorViagem)}</div>
            <div style={{marginTop: 24}}>
              <Barra fracao={sim.frequenteSimulado.assinaturaPorViagem / sim.viagemRioCaboFrio3Passageiros.taxa15} em={l(simulacao, 1)} largura={500} altura={30} cor={cores.verde} />
            </div>
          </Surge>
          <Surge em={l(simulacao, 3)}>
            <div style={rotulo}>Se pagasse a taxa de 15%, por viagem</div>
            <div style={{...numero, fontSize: 130, color: cores.vermelho, marginTop: 10}}>{reais(sim.viagemRioCaboFrio3Passageiros.taxa15)}</div>
            <div style={{marginTop: 24}}>
              <Barra fracao={1} em={l(simulacao, 3)} largura={500} altura={30} cor={cores.vermelho} />
            </div>
          </Surge>
        </div>
        <Surge em={l(simulacao, 3)} style={{...nota, marginTop: 50}}>Hipóteses do canal; a empresa não diz sobre que valor incidem os 15%.</Surge>
      </Bloco>
      <Celular img="003/app/piloto.png" em={6} x={1400} y={150} largura={400} giro={1.5} />
      <Fonte>Conta do canal com dados da empresa (Le Ticket, NeoFeed) e preços do Diário do Rio. Reprodução: app do BlaBlaCar, 28/12/2026.</Fonte>
    </>
  );
};

const C5Sinais: React.FC<{pesquisa: number; minhas: number; globo: number}> = ({pesquisa, minhas, globo}) => {
  const l = useLocal();
  return (
    <>
      <Bloco>
        <Surge em={2} style={{...titulo, fontSize: 80, marginBottom: 40}}>O motorista aceita pagar?</Surge>
        <Item em={l(pesquisa)}>Na pesquisa do BlaBlaCar, motoristas acharam normal (segundo a empresa)</Item>
        <Item em={l(minhas)}>Nas minhas viagens: motoristas contam que pagam mensalidade</Item>
        <Item em={l(globo)}>Taxas e planos só para "alguns grupos de usuários" (O Globo, jun/2026)</Item>
      </Bloco>
      <Fonte>Le Ticket (11/01/2026); relato do autor (São Paulo–Campinas, 2026); O Globo (10/06/2026).</Fonte>
    </>
  );
};

const C5Multa: React.FC<{multa: number}> = ({multa}) => {
  const l = useLocal();
  return (
    <>
      <CameraCena>
        <Manchete veiculo="Rede 98" data="28 de julho de 2026" em={4} x={110} y={150} giro={-1.8} corpo={72}>
          Da carona ao transporte clandestino: caso BlaBlaCar expõe limites da legislação
        </Manchete>
        <Mapa vista={brasil} em={l(multa, -0.6)} x={1420} y={110} largura={400} destaques={[{chave: 'MG', em: l(multa)}]} />
        <Recorte img="texturas/papel-a.png" em={l(multa)} x={1200} y={560} giro={2.4} largura={620}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 40}}>
            <div style={{fontSize: 30, fontWeight: 600}}>Minas Gerais: multa por transporte clandestino</div>
            <div style={{...numero, fontSize: 104, marginTop: 14}}>
              <Marcado tipo="circulo" em={l(multa, 0.8)} material="canetao">R$ 5.789,90</Marcado>
            </div>
            <div style={{fontSize: 26, marginTop: 10}}>e remoção do veículo</div>
          </div>
        </Recorte>
      </CameraCena>
      <Fonte>Rede 98, 28/07/2026, com dado do DER-MG. Título original recomposto pelo canal. {CREDITO_MAPA}</Fonte>
    </>
  );
};

// ---------- cap. 6 ----------

const C6Lados: React.FC<{viacoes: number | null}> = ({viacoes}) => (
  <>
    {viacoes === null && <Celular img="003/app/taxa.png" em={0} x={1380} y={180} largura={420} giro={1.5} />}
    <Bloco top={300}>
      <div style={{display: 'flex', gap: 100}}>
        <Surge em={viacoes === null ? 4 : 0} style={{flex: 1, borderTop: `1px solid ${cores.linha}`, paddingTop: 30}}>
          <div style={rotulo}>Defesa do BlaBlaCar</div>
          <div style={{...titulo, fontSize: 64, marginTop: 16, maxWidth: viacoes === null ? 1000 : undefined}}>Carona é divisão de custo, sem lucro</div>
        </Surge>
        {viacoes !== null && (
          <Surge em={viacoes + 4} style={{flex: 1, borderTop: `1px solid ${cores.linha}`, paddingTop: 30}}>
            <div style={rotulo}>Empresas de ônibus</div>
            <div style={{...titulo, fontSize: 64, marginTop: 16}}>Transporte sem autorização</div>
          </Surge>
        )}
      </div>
    </Bloco>
    <Fonte>
      Processos no Paraná (Fepasc e Rodopar); posição da empresa (Tatiana Mattos).{viacoes === null && ' Reprodução: app do BlaBlaCar, 28/12/2026.'}
    </Fonte>
  </>
);

const C6Parana: React.FC<{abril26: number; final6: number}> = ({abril26, final6}) => {
  const l = useLocal();
  return (
    <>
      <Mapa
        vista={brasil} x={1230} y={170} largura={620}
        foco={{x: brasil.pontos['Paraná'][0], y: brasil.pontos['Paraná'][1] - 40, escala: 1.9, em: 0, dura: 60}}
        destaques={[{chave: 'PR', em: 6}]}
        pontos={[{nome: 'Curitiba', em: 22, lado: 'dir'}]}
      />
      <Bloco>
        <div style={{maxWidth: 1040}}>
          <Surge em={2} style={{...titulo, fontSize: 80, marginBottom: 40}}>Paraná</Surge>
          <Item em={2}>dez/2024: liminar proíbe as caronas pelo app (multa de R$ 50 mil por dia)</Item>
          <Item em={8}>30/12/2024 a 28/02/2025: app fora do ar no estado</Item>
          <Item em={l(abril26)}>07/04/2026: Tribunal de Justiça mantém a operação, por unanimidade</Item>
          <Surge em={l(final6)} style={{...titulo, fontSize: 54, marginTop: 40}}>Mérito ainda não julgado.</Surge>
          <Surge em={l(final6, 1)} style={{...nota, marginTop: 16}}>A liminar veio antes da assinatura do motorista (meados de 2025).</Surge>
        </div>
      </Bloco>
      <Fonte>Diário do Transporte (21/12/2024 e fev/2025); Gazeta do Povo (07/04/2026). {CREDITO_MAPA}</Fonte>
    </>
  );
};

// ---------- cap. 7 ----------

const C7Datas: React.FC<{hoje: number}> = ({hoje}) => {
  const l = useLocal();
  return (
    <>
      <Celular img="003/app/assinar.png" em={l(hoje, 0.8)} x={1060} y={580} largura={440} giro={-1.2} />
      <Bloco top={230}>
        <div style={{display: 'flex', gap: 120}}>
          <Surge em={4} style={{flex: 1, borderTop: `1px solid ${cores.linha}`, paddingTop: 30}}>
            <div style={rotulo}>dez/2024</div>
            <div style={{...titulo, fontSize: 60, marginTop: 14}}>Juíza de Curitiba proíbe as caronas</div>
          </Surge>
          <Surge em={l(hoje)} style={{flex: 1, borderTop: `1px solid ${cores.linha}`, paddingTop: 30}}>
            <div style={rotulo}>meados de 2025</div>
            <div style={{...titulo, fontSize: 60, marginTop: 14}}>Começa a assinatura do motorista</div>
          </Surge>
        </div>
      </Bloco>
      <Fonte>Diário do Transporte (21/12/2024); Le Ticket (11/01/2026). Reprodução: app do BlaBlaCar, 28/12/2026.</Fonte>
    </>
  );
};

const C7Citacao: React.FC = () => (
  <>
    <CameraCena>
      <Recorte img="texturas/papel-manchete.png" em={4} x={340} y={280} largura={1240} giro={-1.2}>
        <div style={{position: 'absolute', inset: '80px 100px'}}>
          <div style={{fontSize: 27, fontWeight: 600, borderBottom: `3px solid ${cores.tinta}`, paddingBottom: 16}}>Argumento da ação de Fepasc e Rodopar</div>
          <div style={{fontFamily: fontes.titulo, fontWeight: 500, fontSize: 96, lineHeight: 1.05, letterSpacing: -2.5, marginTop: 40}}>
            "<Marcado tipo="grifo" em={22} material="canetao">repetição</Marcado> de trajetos e motoristas"
          </div>
        </div>
      </Recorte>
    </CameraCena>
    <Fonte>Diário do Transporte.</Fonte>
  </>
);

const C7Delicada: React.FC<{ganhar: number; defender: number}> = ({ganhar, defender}) => {
  const l = useLocal();
  return (
    <Bloco top={200}>
      <Surge em={4} style={{fontSize: 40, color: cores.apoio, marginBottom: 70, maxWidth: 1400, lineHeight: 1.3}}>Viajar toda semana não prova lucro, mas a frequência é um dos pontos que a Justiça olha.</Surge>
      <Surge em={l(ganhar)} style={{fontSize: 30, color: cores.apoio}}>Para ganhar mais com a assinatura</Surge>
      <Surge em={l(ganhar, 0.4)} style={{...titulo, fontSize: 72, marginTop: 10}}>precisa de mais motoristas assinando</Surge>
      <Surge em={l(defender)} style={{fontSize: 30, color: cores.apoio, marginTop: 70}}>Para se defender na Justiça</Surge>
      <Surge em={l(defender, 0.4)} style={{...titulo, fontSize: 72, marginTop: 10}}>precisa mostrar que eles só dividem custo</Surge>
    </Bloco>
  );
};

const C7Passageiro: React.FC<{marca: number}> = ({marca}) => {
  const l = useLocal();
  return (
    <>
      <Bloco top={380}>
        <Surge em={l(marca)} style={{...titulo, fontSize: 96, maxWidth: 1500}}>
          O passageiro não precisa do app <Marcado tipo="sublinhado" em={l(marca, 1.2)} material="giz">por muito tempo</Marcado>
        </Surge>
        <Surge em={l(marca, 0.4)} style={{...rotulo, marginTop: 36}}>segundo a própria empresa, no segundo teste</Surge>
      </Bloco>
      <Fonte>Le Ticket, 11/01/2026 (relato de executivos do BlaBlaCar).</Fonte>
    </>
  );
};

const C7Busca: React.FC = () => (
  <>
    <CameraCena>
      <Celular video="003/app/busca-campinas.mp4" em={0} x={360} y={100} largura={370} giro={-1.5} />
      <Mapa
        vista={sudeste} x={1080} y={240} largura={760}
        foco={{x: 575, y: 521, escala: 3.2, em: 0, dura: 55}}
        pontos={[{nome: 'São Paulo', em: 10, lado: 'baixo'}, {nome: 'Campinas', em: 34, lado: 'cima'}]}
        rotas={[{de: 'São Paulo', ate: 'Campinas', em: 16, dura: 22, curva: -0.15}]}
      />
    </CameraCena>
    <Fonte>Reprodução: busca no app do BlaBlaCar, gravada pelo autor em 28/12/2026. Trajeto ilustrativo. {CREDITO_MAPA}</Fonte>
  </>
);

const C7Pergunta: React.FC<{fecho: number}> = ({fecho}) => {
  const f = useCurrentFrame();
  const l = useLocal();
  const dur = useDuracao();
  const some = interpolate(f, [l(fecho, 1), dur], [1, 0], lim);
  return (
    <Bloco top={380}>
      <Surge em={6} style={{...titulo, fontSize: 96, maxWidth: 1500, opacity: some}}>{PERGUNTA}</Surge>
    </Bloco>
  );
};

// ---------- composição ----------

export const Ep003: React.FC<Ep003Props> = ({narracao}) => {
  const n = narracao ?? estimada003();
  return (
    <AbsoluteFill style={{background: cores.fundo, color: cores.texto, fontFamily: fontes.texto, overflow: 'hidden'}}>
      <Cenas narracao={n} />
      <div style={{position: 'absolute', top: 44, right: 110, fontWeight: 700, fontSize: 26, lineHeight: 0.92, letterSpacing: -1}}>
        Negócios
        <br />
        Reais
      </div>
      {narracao ? (
        <>
          <div style={{position: 'absolute', bottom: 120, left: 160, right: 160, textAlign: 'center'}}>
            <Legenda palavras={narracao.palavras} porBloco={7} />
          </div>
          <AudioNarracao segmentos={narracao.segmentos} />
        </>
      ) : (
        <div style={{position: 'absolute', top: 44, left: '50%', transform: 'translateX(-50%)', fontSize: 22, color: cores.vermelho, border: `1px solid ${cores.vermelho}`, padding: '6px 14px'}}>
          Tempos estimados: sem narração
        </div>
      )}
      <Grao />
    </AbsoluteFill>
  );
};
