/**
 * Seção "Por projeto": dois projetos por slide. Cada cartão segue a ordem do
 * pedido do usuário (29/12/2026): veículo ou grupo; projeto, meses e campanha;
 * quanto foi investido (e o saldo, quando há); o que foi contratado e o que
 * foi entregue; a visibilidade trazida para o banco; o custo médio do veículo
 * contra a mediana do grupo; a leitura (insight); e o selo de recomendação.
 * Projeto em execução ganha a observação logo abaixo do valor.
 *
 * Insight, visibilidade, observação, saldo, nota e o rótulo do selo são
 * editáveis. Os ids são novos (29/12/2026): textos editados antes, com a
 * linguagem de "comprovado" e "informado", não voltam.
 *
 * Um projeto sozinho no slide ganha o cartão largo, em duas colunas. A ordem
 * dos pares vem do levantamento do ano.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useAno } from '../data/anos'
import { indiceCusto, leiturasCusto, relacao, textoSemComparacao } from '../data/custo'
import { MEIOS, situacaoItem, situacaoProjeto, type Item, type Levantamento, type Projeto } from '../data/projetos'
import { Editavel, useTexto } from '../textos/Textos'
import { Assinatura, Eyebrow, LARGURA_UTIL, MARGEM, Palco } from './editorial'
import { SECAO } from './Abertura'
import { brl, brlCheio, ENTREGA, juntar, LegendaCusto, LinhaCusto, LINHA, pct, RECOMENDACAO, SeloEntrega, SeloRecomendacao, TEXTO_FRACO, Tabela } from './ui'

const LARGURA = 520
const ALTURA = 580

/** Comparações de custo que cabem no cartão do par; as outras viram uma linha. */
const LEITURAS_NO_PAR = 2

const meiosDe = (p: Projeto) => p.meios ?? juntar([...new Set(p.itens.map((i) => MEIOS[i.meio]))]).replace(/^./, (c) => c.toUpperCase())

/** Rótulo pequeno de bloco (VISIBILIDADE, INSIGHT...). */
function Rotulo({ children, cor = 'var(--verde-neon)', style }: { children: ReactNode; cor?: string; style?: CSSProperties }) {
  return <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: cor, ...style }}>{children}</span>
}

/**
 * Quantas linhas do plano cabem no cartão. Começa por todas e, se o cartão
 * transborda (texto editado mais longo, fonte carregando), tira uma linha por
 * vez antes de pintar, mantendo pelo menos duas. As que saem viram um "e mais".
 */
function useLinhasQueCabem(p: Projeto) {
  const textos = [
    useTexto(`projeto.${p.id}.insight`, p.insight),
    useTexto(`projeto.${p.id}.visibilidade`, p.visibilidade),
    useTexto(`projeto.${p.id}.execucao`, p.execucao ?? ''),
    useTexto(`projeto.${p.id}.saldo`, p.saldo?.texto ?? ''),
  ]
  const total = p.itens.length
  const [fontes, setFontes] = useState(0)
  const chave = `${textos.join('|')}|${fontes}`
  const [corte, setCorte] = useState({ chave, linhas: total })
  const linhas = corte.chave === chave ? corte.linhas : total
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    document.fonts?.ready.then(() => setFontes((n) => n + 1))
  }, [])
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || linhas <= 2) return
    if (el.scrollHeight > el.clientHeight + 1) setCorte({ chave, linhas: linhas - 1 })
  })
  return { ref, linhas }
}

/** Grupo, nome, praça · meses · campanha, valor investido, entrega, saldo e observação. */
function Cabeca({ p }: { p: Projeto }) {
  const situacao = situacaoProjeto(p)
  return (
    <>
      <Eyebrow style={{ fontSize: 12.5 }}>
        {p.grupo} · {p.agencia}
      </Eyebrow>
      <h2 style={{ flexShrink: 0, margin: '12px 0 0', fontSize: 34, lineHeight: 1.05, fontWeight: 300, letterSpacing: '-0.025em', color: 'var(--areia)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={p.nomeControle}>
        {p.nome}
      </h2>
      <div style={{ flexShrink: 0, marginTop: 6, fontSize: 13.5, color: 'rgb(245 240 226 / 66%)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={`${p.praca} · ${p.periodo} · ${p.campanha}`}>
        {p.praca} · {p.periodo} · <span style={{ color: 'var(--areia)' }}>{p.campanha}</span>
      </div>
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 10 }}>
        <span style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span title={brlCheio(p.valor)} style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--lima)', fontVariantNumeric: 'tabular-nums' }}>
            {brl(p.valor)}
          </span>
          <span style={{ fontSize: 13.5, color: 'rgb(245 240 226 / 62%)' }}>investidos · {meiosDe(p).toLowerCase()}</span>
        </span>
        <SeloEntrega tipo={situacao} compacto>
          <Editavel id={`projeto.${p.id}.entrega`} campo={`Entrega · ${p.nome}`} padrao={ENTREGA[situacao].rotulo} style={{ whiteSpace: 'nowrap' }} />
        </SeloEntrega>
      </div>
      {p.saldo && (
        <p style={{ flexShrink: 0, margin: '6px 0 0', fontSize: 13, lineHeight: 1.4, color: 'rgb(245 240 226 / 78%)' }}>
          <Rotulo cor="var(--lima)" style={{ marginRight: 8 }}>Saldo {brl(p.saldo.valor)}</Rotulo>
          <Editavel id={`projeto.${p.id}.saldo`} campo={`Saldo · ${p.nome}`} padrao={p.saldo.texto} />
        </p>
      )}
      {p.execucao && (
        <p style={{ flexShrink: 0, margin: '6px 0 0', fontSize: 13, lineHeight: 1.4, color: 'rgb(245 240 226 / 82%)' }}>
          <Rotulo style={{ marginRight: 8 }}>Observação</Rotulo>
          <Editavel id={`projeto.${p.id}.execucao`} campo={`Observação · ${p.nome}`} padrao={p.execucao} />
        </p>
      )}
    </>
  )
}

/** Contratado × entregue, item por item. */
function Itens({ p, linhas, largura, alturaLinha = 32 }: { p: Projeto; linhas: number; largura: number; alturaLinha?: number }) {
  const visiveis = p.itens.slice(0, linhas)
  const resto = p.itens.length - visiveis.length
  const largo = largura > 540
  return (
    <div style={{ flexShrink: 0 }}>
      <Tabela<Item>
        posicao="static"
        largura={largura}
        alturaLinha={alturaLinha}
        fonte={12.5}
        gap={10}
        linhas={visiveis}
        chave={(i) => i.rotulo}
        colunas={[
          { titulo: 'No plano', largura: '1fr', quebra: true, render: (i) => i.rotulo },
          { titulo: 'Valor', largura: '66px', alinhar: 'right', render: (i) => (i.valor > 0 ? brl(i.valor) : <span style={{ color: TEXTO_FRACO }}>{i.valorRotulo ?? 'bônus'}</span>) },
          { titulo: 'Contratado', largura: largo ? '168px' : '146px', quebra: true, render: (i) => <span style={{ color: 'rgb(245 240 226 / 72%)' }}>{i.plano}</span> },
          {
            titulo: 'Entregue',
            largura: largo ? '142px' : '124px',
            quebra: true,
            render: (i) => {
              const emExecucao = situacaoItem(i) === 'em-execucao'
              return (
                <span style={{ color: emExecucao ? 'var(--verde-neon)' : 'var(--areia)' }}>
                  <span aria-hidden="true" style={{ marginRight: 5, color: emExecucao ? 'var(--verde-neon)' : 'var(--lima)', fontWeight: 700 }}>
                    {emExecucao ? '◷' : '✓'}
                  </span>
                  {i.entregue ?? 'Entregue'}
                  {emExecucao && i.entregue && <span style={{ color: TEXTO_FRACO }}> · em execução</span>}
                </span>
              )
            },
          },
        ]}
      />
      {resto > 0 && (
        <div style={{ borderTop: LINHA, paddingTop: 6, fontSize: 12, color: TEXTO_FRACO }}>
          e mais {resto} {resto === 1 ? 'item' : 'itens'} no plano: {juntar(p.itens.slice(linhas).map((i) => i.rotulo))}
        </div>
      )}
    </div>
  )
}

function Visibilidade({ p, style }: { p: Projeto; style?: CSSProperties }) {
  return (
    <p style={{ flexShrink: 0, margin: '12px 0 0', fontSize: 13.5, lineHeight: 1.45, fontWeight: 300, color: 'rgb(245 240 226 / 86%)', ...style }}>
      <Rotulo style={{ marginRight: 8 }}>Visibilidade</Rotulo>
      <Editavel id={`projeto.${p.id}.visibilidade`} campo={`Visibilidade · ${p.nome}`} padrao={p.visibilidade} />
    </p>
  )
}

/** Custo médio do veículo × mediana do grupo: uma linha por quantidade comparada. */
function Custo({ p, largura, maximo, alturaLinha, style }: { p: Projeto; largura: number; maximo?: number; alturaLinha?: number; style?: CSSProperties }) {
  const ls = leiturasCusto(p)
  const sem = textoSemComparacao(p)
  const idx = indiceCusto(p)
  const visiveis = maximo ? ls.slice(0, maximo) : ls
  const resto = ls.slice(visiveis.length)
  const notas = [
    resto.length ? `Também: ${resto.map((l) => `${l.medida.rotulo}, ${relacao(l.razao)}`).join('; ')}.` : '',
    idx && idx.cobertura < 0.5 && !sem ? `Comparado em ${pct(idx.cobertura, 0)} do valor, a parte com quantidade.` : '',
    sem ?? '',
  ].filter(Boolean)
  return (
    <div style={{ flexShrink: 0, marginTop: 12, ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <Rotulo>Custo médio × mediana do grupo</Rotulo>
        {ls.length > 0 && <LegendaCusto />}
      </div>
      {visiveis.length > 0 && (
        <div style={{ marginTop: 4 }}>
          {visiveis.map((l) => (
            <LinhaCusto key={l.medida.rotulo} l={l} rotulo={l.medida.rotulo} largura={largura} altura={alturaLinha} />
          ))}
        </div>
      )}
      {notas.length > 0 && <div style={{ marginTop: visiveis.length ? 2 : 6, fontSize: 12, lineHeight: 1.4, color: TEXTO_FRACO }}>{notas.join(' ')}</div>}
    </div>
  )
}

function Insight({ p, style }: { p: Projeto; style?: CSSProperties }) {
  return (
    <p style={{ flexShrink: 0, margin: '12px 0 0', paddingLeft: 12, borderLeft: '2px solid rgb(226 255 106 / 55%)', fontSize: 14.5, lineHeight: 1.45, fontWeight: 400, color: 'var(--areia)', ...style }}>
      <Rotulo cor="var(--lima)" style={{ marginRight: 8 }}>Insight</Rotulo>
      <Editavel id={`projeto.${p.id}.insight`} campo={`Insight · ${p.nome}`} padrao={p.insight} />
    </p>
  )
}

/** Selo de recomendação e, à direita, de onde vêm as quantidades. */
function Rodape({ p, style }: { p: Projeto; style?: CSSProperties }) {
  const origens = [...new Set(leiturasCusto(p).map((l) => l.medida.origem))]
  return (
    <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, ...style }}>
      <span style={{ flexShrink: 0 }}>
        <SeloRecomendacao tipo={p.recomendacao}>
          <Editavel id={`projeto.${p.id}.recomendacao`} campo={`Recomendação · ${p.nome}`} padrao={RECOMENDACAO[p.recomendacao].rotulo} style={{ whiteSpace: 'nowrap' }} />
        </SeloRecomendacao>
      </span>
      {origens.length > 0 && <span style={{ minWidth: 0, fontSize: 11.5, lineHeight: 1.35, color: TEXTO_FRACO, textAlign: 'right' }}>quantidades: {juntar(origens)}</span>}
    </div>
  )
}

function Cartao({ p, left }: { p: Projeto; left: number }) {
  const { ref, linhas } = useLinhasQueCabem(p)
  return (
    <div ref={ref} style={{ position: 'absolute', left, top: 66, width: LARGURA, height: ALTURA, display: 'flex', flexDirection: 'column' }}>
      <Cabeca p={p} />
      {/* de cima para baixo; o que sobra fica acima do selo, que fecha o cartão */}
      <div style={{ flex: '0 1 26px', minHeight: 12 }} />
      <Itens p={p} linhas={linhas} largura={LARGURA} />
      <Visibilidade p={p} style={{ marginTop: 14 }} />
      <Custo p={p} largura={LARGURA} maximo={LEITURAS_NO_PAR} style={{ marginTop: 14 }} />
      <Insight p={p} style={{ marginTop: 14 }} />
      <div style={{ flex: '1 0 14px' }} />
      <Rodape p={p} />
    </div>
  )
}

/**
 * Um projeto só no slide: quem é, quanto custou, a visibilidade, o insight e a
 * recomendação à esquerda; contratado × entregue, o custo e a nota à direita.
 */
function CartaoLargo({ p }: { p: Projeto }) {
  const esquerda = 500
  const direita = LARGURA_UTIL - esquerda - 56
  return (
    <>
      <div style={{ position: 'absolute', left: MARGEM, top: 66, width: esquerda, height: ALTURA, display: 'flex', flexDirection: 'column' }}>
        <Cabeca p={p} />
        <Visibilidade p={p} style={{ marginTop: 26, fontSize: 16.5 }} />
        <Insight p={p} style={{ marginTop: 22, fontSize: 18.5 }} />
        <Rodape p={p} style={{ marginTop: 'auto' }} />
      </div>
      <div aria-hidden="true" style={{ position: 'absolute', left: MARGEM + esquerda + 28, top: 66, width: 1, height: 568, background: 'rgb(245 240 226 / 14%)' }} />
      <div style={{ position: 'absolute', left: MARGEM + esquerda + 56, top: 74, width: direita }}>
        <Itens p={p} linhas={p.itens.length} largura={direita} alturaLinha={46} />
        <Custo p={p} largura={direita} alturaLinha={40} style={{ marginTop: 24, paddingTop: 14, borderTop: LINHA }} />
        {p.nota && (
          <Editavel
            as="p"
            id={`projeto.${p.id}.observacao`}
            campo={`Nota · ${p.nome}`}
            padrao={p.nota}
            style={{ margin: '20px 0 0', paddingTop: 14, borderTop: LINHA, fontSize: 13.5, lineHeight: 1.5, fontWeight: 300, color: 'rgb(245 240 226 / 70%)' }}
          />
        )}
      </div>
    </>
  )
}

function Slide({ children }: { children: ReactNode }) {
  const { L } = useAno()
  return (
    <Palco veu="nenhum" textura="/assets/mosaico-5.jpg">
      {children}
      <Assinatura periodo={String(L.ano)} secao={`${SECAO} · Por projeto`} />
    </Palco>
  )
}

export function ParProjetos({ ids }: { ids: string[] }) {
  const { L } = useAno()
  const ps = ids.map((id) => L.projetos.find((p) => p.id === id)).filter((p): p is Projeto => !!p)
  if (ps.length === 1) {
    return (
      <Slide>
        <CartaoLargo p={ps[0]} />
      </Slide>
    )
  }
  return (
    <Slide>
      {ps[0] && <Cartao p={ps[0]} left={MARGEM} />}
      {ps[1] && (
        <>
          <div aria-hidden="true" style={{ position: 'absolute', left: 640, top: 66, width: 1, height: 568, background: 'rgb(245 240 226 / 14%)' }} />
          <Cartao p={ps[1]} left={1280 - MARGEM - LARGURA} />
        </>
      )}
    </Slide>
  )
}

/** Pares do deck na ordem do levantamento; projeto fora da ordem entra no fim, em pares. */
export function slidesDeProjetos(L: Levantamento): { ids: string[]; titulo: string }[] {
  const { projetos, ordem } = L
  const usados = new Set(ordem.flat())
  const extras = projetos.filter((p) => !usados.has(p.id)).map((p) => p.id)
  const grupos = [...ordem]
  for (let i = 0; i < extras.length; i += 2) grupos.push(extras.slice(i, i + 2))
  return grupos
    .map((ids) => ids.filter((id) => projetos.some((p) => p.id === id)))
    .filter((ids) => ids.length > 0)
    .map((ids) => ({ ids, titulo: ids.map((id) => projetos.find((p) => p.id === id)!.nome).join(' e ') }))
}
