import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import resultado from '../../episodios/001-cdb-ou-negocio/resultado.json';
import {AudioNarracao} from '../componentes/AudioNarracao';
import {Legenda} from '../componentes/Legenda';
import {inicioDaFrase, type NarracaoMontada} from '../narracao';
import {cores, fontes} from '../tema';

export type Ep001Props = {narracaoId: string; narracao: NarracaoMontada | null};

const reais = (n: number, passo = 1) => `R$ ${(Math.round(n / passo) * passo).toLocaleString('pt-BR')}`;
const [base, menor, meio] = resultado.empate;
const [, metade, nada] = resultado.saida;

const useSegundos = () => useCurrentFrame() / useVideoConfig().fps;

/** Entra com um leve deslocamento no segundo `t` do vídeo. */
const Surge: React.FC<{t: number; children: React.ReactNode; style?: React.CSSProperties}> = ({t, children, style}) => {
  const p = interpolate(useSegundos(), [t, t + 0.4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <div style={{...style, opacity: p, translate: `0px ${(1 - p) * 18}px`}}>{children}</div>;
};

const Cena: React.FC<{de: number; ate: number; children: React.ReactNode}> = ({de, ate, children}) => {
  const s = useSegundos();
  if (s < de || s >= ate) return null;
  return <AbsoluteFill style={{padding: '150px 130px 260px', justifyContent: 'center'}}>{children}</AbsoluteFill>;
};

const titulo: React.CSSProperties = {fontFamily: fontes.titulo, fontWeight: 400, lineHeight: 1.1, letterSpacing: -1};
const rotulo: React.CSSProperties = {fontSize: 40, color: cores.apoio};
const numero: React.CSSProperties = {fontSize: 150, fontWeight: 700, letterSpacing: -4, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums'};
const centro: React.CSSProperties = {textAlign: 'center'};
const colunas: React.CSSProperties = {display: 'flex', gap: 100};
const coluna: React.CSSProperties = {flex: 1, borderTop: `1px solid ${cores.linha}`, paddingTop: 36};
const nota: React.CSSProperties = {fontSize: 28, color: cores.cinza, marginTop: 40};

/** Valor com o nome à esquerda, separado por linha fina. */
const Linha: React.FC<{t: number; nome: string; valor: string; cor?: string}> = ({t, nome, valor, cor}) => (
  <Surge t={t} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: `1px solid ${cores.linha}`, padding: '26px 0'}}>
    <span style={{fontSize: 46}}>{nome}</span>
    <span style={{fontSize: 72, fontWeight: 700, color: cor ?? cores.texto, fontVariantNumeric: 'tabular-nums'}}>{valor}</span>
  </Surge>
);

const Cenas: React.FC<{narracao: NarracaoMontada}> = ({narracao}) => {
  const em = (frase: string) => inicioDaFrase(narracao.palavras, frase);
  const c = {
    cdb: em('Deixando no CDB'), mil: em('Aí você pensa'), falta: em('Só que nessa'),
    horas: em('Quem trabalha'), renda: em('e ganha cerca'), hora: em('que dá uns'), mal: em('Se o negócio não paga'),
    empatar: em('Então pra empatar'), lucro: em('E aqui lucro'), peso: em('O curioso'),
    meio: em('Dá pra pensar'), fora: em('mas o negócio vai'), juros: em('Com os juros'), ponto: em('Um ponto a menos'),
    inflacao: em('O CDB também'), errado: em('Agora o que pesa'), metade: em('a empresa precisaria'), nada: em('E sem recuperar'), ibge: em('E fechar acontece'),
    porque: em('Com tudo isso'), teto: em('O CDB paga a taxa'), cresce: em('enquanto um bom'),
    frase: em('No fim o CDB'), frase2: em('o negócio precisa te'),
    perguntas: em('Por isso antes'), p2: em('se o que sobra'), p3: em('e se você aguenta'),
    aviso: em('Tudo isso são'), planilha: em('A planilha'), gancho: em('E tem um'), girar: em('Quantas vezes'),
  };
  const fim = narracao.duracaoSegundos + 3;
  const total = base.lucroEmpate;
  const partes = [
    {nome: 'Seu trabalho', valor: base.trabalho, cor: cores.texto},
    {nome: 'O que o CDB daria', valor: base.cdbMes, cor: cores.cinza},
  ];

  return (
    <>
      <Cena de={0} ate={c.cdb}>
        <Surge t={0.2} style={{...centro, ...titulo, fontSize: 230}}>R$ 50 mil</Surge>
      </Cena>

      <Cena de={c.cdb} ate={c.horas}>
        <div style={colunas}>
          <Surge t={c.cdb} style={coluna}>
            <div style={rotulo}>CDB</div>
            <div style={{...numero, color: cores.verde}}>{reais(base.cdbMes, 10)}</div>
            <div style={rotulo}>por mês, já sem o imposto</div>
          </Surge>
          <Surge t={c.mil} style={coluna}>
            <div style={rotulo}>Negócio</div>
            <Surge t={c.mil} style={{...numero, position: 'relative', alignSelf: 'flex-start', display: 'inline-block'}}>
              R$ 1.000
              <Surge t={c.falta} style={{position: 'absolute', left: -10, right: -10, top: '52%', height: 10, background: cores.vermelho}}>{null}</Surge>
            </Surge>
            <div style={rotulo}>de lucro por mês</div>
          </Surge>
        </div>
        <Surge t={c.falta} style={{...centro, ...titulo, fontSize: 84, marginTop: 70}}>Falta uma pessoa nessa conta: você.</Surge>
      </Cena>

      <Cena de={c.horas} ate={c.empatar}>
        <div style={colunas}>
          <Surge t={c.horas} style={coluna}>
            <div style={numero}>{base.horas} h</div>
            <div style={rotulo}>por semana, média do conta própria</div>
          </Surge>
          <Surge t={c.renda} style={coluna}>
            <div style={numero}>{reais(base.trabalho)}</div>
            <div style={rotulo}>por mês</div>
          </Surge>
        </div>
        <Surge t={c.hora} style={{...titulo, fontSize: 84, marginTop: 70}}>Cerca de {reais(resultado.valorHora)} por hora.</Surge>
        <Surge t={c.mal} style={{...rotulo, fontSize: 48, marginTop: 24}}>Abaixo disso, são {reais(resultado.investimento)} por um emprego que paga mal.</Surge>
        <Surge t={c.hora} style={nota}>Fontes: IBGE, PNAD Contínua, 1º e 3º trimestres de 2026</Surge>
      </Cena>

      <Cena de={c.empatar} ate={c.meio}>
        <Surge t={c.empatar} style={rotulo}>Lucro mensal para empatar</Surge>
        <Surge t={c.empatar + 0.4} style={numero}>{reais(total, 100)}</Surge>
        <Surge t={c.empatar + 1} style={{display: 'flex', height: 120, marginTop: 40, gap: 4}}>
          {partes.map((p) => (
            <div key={p.nome} style={{width: `${(p.valor / total) * 100}%`, background: p.cor}} />
          ))}
        </Surge>
        <Surge t={c.empatar + 1} style={{display: 'flex', justifyContent: 'space-between', marginTop: 24, fontSize: 40}}>
          {partes.map((p) => (
            <span key={p.nome}>{p.nome}: {reais(p.valor, 10)}</span>
          ))}
        </Surge>
        <Surge t={c.lucro} style={{...rotulo, marginTop: 60}}>Lucro = depois de aluguel, fornecedor, imposto e depreciação</Surge>
        <Surge t={c.peso} style={{...titulo, fontSize: 72, marginTop: 40}}>Quase 9 de cada 10 reais são o seu tempo.</Surge>
      </Cena>

      <Cena de={c.meio} ate={c.errado}>
        <Surge t={c.meio} style={{...rotulo, marginBottom: 20}}>E se mudar uma premissa? Lucro mensal para empatar</Surge>
        <Linha t={c.meio} nome="Tempo integral" valor={reais(base.lucroEmpate, 100)} />
        <Linha t={c.meio + 3} nome="Meio período" valor={reais(meio.lucroEmpate, 100)} />
        <Linha t={c.ponto} nome="Juros um ponto menores" valor={`${reais(base.lucroEmpate - menor.lucroEmpate, 5)} a menos`} />
        <Surge t={c.fora} style={{...rotulo, marginTop: 36}}>Na outra metade, alguém precisa tocar o negócio.</Surge>
        <Surge t={c.inflacao} style={{...titulo, fontSize: 60, marginTop: 50}}>
          Dos {reais(base.cdbMes, 10)} do CDB, cerca de {reais(resultado.inflacaoMes, 10)} só repõem a inflação.
        </Surge>
        <Surge t={c.juros} style={nota}>Fontes: Banco Central e Boletim Focus de 21/12/2026 (estimativas para 2027)</Surge>
      </Cena>

      <Cena de={c.errado} ate={c.porque}>
        <Surge t={c.errado} style={{...titulo, fontSize: 100}}>E se der errado?</Surge>
        <Surge t={c.errado + 1} style={{...rotulo, margin: '16px 0 30px'}}>Fechando depois de 1 ano: lucro mensal para ter empatado (hipótese)</Surge>
        <Linha t={c.metade} nome="Recupera metade" valor={reais(metade.lucroMensal, 100)} cor={cores.vermelho} />
        <Linha t={c.nada} nome="Não recupera nada" valor={reais(nada.lucroMensal, 100)} cor={cores.vermelho} />
        <Surge t={c.ibge} style={{marginTop: 50}}>
          <div style={{display: 'flex', gap: 14}}>
            {Array.from({length: 10}, (_, i) => (
              <div key={i} style={{flex: 1, height: 70, background: i < Math.round(resultado.sobrevivencia5Anos * 10) ? cores.texto : cores.linha}} />
            ))}
          </div>
          <div style={{...rotulo, marginTop: 20}}>De cada 10 empresas com empregados abertas em 2017, menos de 4 funcionavam em 2022.</div>
          <div style={{...nota, marginTop: 10}}>Fonte: IBGE</div>
        </Surge>
      </Cena>

      <Cena de={c.porque} ate={c.frase}>
        <Surge t={c.porque} style={{...titulo, fontSize: 100, marginBottom: 60}}>Então por que abrir uma empresa?</Surge>
        <div style={colunas}>
          <Surge t={c.teto} style={coluna}>
            <div style={{fontSize: 64, fontWeight: 700}}>CDB</div>
            <div style={rotulo}>Paga a taxa combinada e para aí.</div>
          </Surge>
          <Surge t={c.cresce} style={coluna}>
            <div style={{fontSize: 64, fontWeight: 700}}>Negócio</div>
            <div style={rotulo}>Pode crescer. Sem garantia.</div>
          </Surge>
        </div>
      </Cena>

      <Cena de={c.frase} ate={c.perguntas}>
        <Surge t={c.frase} style={{...titulo, ...centro, fontSize: 92}}>O CDB paga sem você fazer nada.</Surge>
        <Surge t={c.frase2} style={{...titulo, ...centro, fontSize: 92, marginTop: 40}}>O negócio precisa te pagar e ainda sobrar um lucro.</Surge>
      </Cena>

      <Cena de={c.perguntas} ate={c.aviso}>
        <Surge t={c.perguntas} style={{...rotulo, marginBottom: 20}}>Antes de decidir</Surge>
        {[
          {t: c.perguntas + 2, q: 'O negócio paga o seu trabalho?'},
          {t: c.p2, q: 'O que sobra passa do CDB?'},
          {t: c.p3, q: 'Você aguenta o tombo se precisar fechar?'},
        ].map((x) => (
          <Surge key={x.q} t={x.t} style={{...titulo, fontSize: 72, borderBottom: `1px solid ${cores.linha}`, padding: '32px 0'}}>{x.q}</Surge>
        ))}
      </Cena>

      <Cena de={c.aviso} ate={c.planilha}>
        <Surge t={c.aviso} style={{...centro, ...titulo, fontSize: 72}}>Médias e estimativas. Mudam de cidade para cidade.</Surge>
        <Surge t={c.aviso + 0.5} style={{...centro, ...rotulo, marginTop: 30}}>Nada aqui é recomendação para o seu caso.</Surge>
      </Cena>

      <Cena de={c.planilha} ate={c.gancho}>
        <Surge t={c.planilha} style={{...centro, ...titulo, fontSize: 96}}>A planilha está na descrição.</Surge>
        <Surge t={c.planilha + 1} style={{...centro, ...rotulo, marginTop: 30}}>Teste com os seus números.</Surge>
      </Cena>

      <Cena de={c.gancho} ate={fim}>
        <Surge t={c.gancho} style={{...centro, ...rotulo}}>Próximo vídeo</Surge>
        <Surge t={c.gancho + 0.3} style={{...centro, ...titulo, fontSize: 130}}>Lavanderia self-service</Surge>
        <Surge t={c.girar} style={{...centro, fontSize: 56, marginTop: 50}}>Quantas vezes a máquina precisa girar?</Surge>
      </Cena>
    </>
  );
};

export const Ep001: React.FC<Ep001Props> = ({narracao}) => (
  <AbsoluteFill style={{background: cores.fundo, color: cores.texto, fontFamily: fontes.texto}}>
    {narracao && <Cenas narracao={narracao} />}
    <div style={{position: 'absolute', top: 44, right: 110, fontWeight: 700, fontSize: 26, lineHeight: 0.92, letterSpacing: -1}}>
      Negócios
      <br />
      Reais
    </div>
    {narracao && (
      <>
        <div style={{position: 'absolute', bottom: 80, left: 160, right: 160, textAlign: 'center'}}>
          <Legenda palavras={narracao.palavras} porBloco={7} />
        </div>
        <AudioNarracao segmentos={narracao.segmentos} />
      </>
    )}
  </AbsoluteFill>
);
