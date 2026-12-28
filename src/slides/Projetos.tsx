/**
 * Seção "Por projeto": dois projetos por slide, como os veículos no deck de
 * mídias contratadas. Cada cartão traz o valor, quanto dele tem entrega, a
 * leitura, o insight, os itens do plano (plano × entregue) e o selo.
 * Leitura, insight, custo, nota e rótulo do selo são editáveis.
 *
 * Com custo-benefício (2026), o selo do rodapé é o de custo-benefício, como no
 * outro deck; a situação da entrega fica numa pílula pequena ao lado da barra.
 * Sem ele (2025), o rodapé mostra a situação da entrega.
 *
 * Um projeto sozinho no slide ganha o cartão largo, em duas colunas, com
 * espaço para a nota. A ordem dos pares vem do levantamento do ano.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useAno } from '../data/anos'
import { eficiencia, origemCusto, textoCusto, type Eficiencia } from '../data/eficiencia'
import { FONTES, MEIOS, partesProjeto, situacaoProjeto, type Item, type Levantamento, type Projeto } from '../data/projetos'
import { Editavel, useTexto } from '../textos/Textos'
import { Assinatura, Eyebrow, LARGURA_UTIL, MARGEM, Palco } from './editorial'
import { SECAO } from './Abertura'
import { BarraPartes, brl, brlCheio, ITEM, juntar, LINHA, resumoPartes, SELO, SeloCusto, SeloSituacao, SITUACAO, TEXTO_FRACO, Tabela } from './ui'

const LARGURA = 520
const ALTURA = 580

/** Meios do projeto, na ordem em que aparecem nos itens. */
const meiosDe = (p: Projeto) => p.meios ?? juntar([...new Set(p.itens.map((i) => MEIOS[i.meio]))]).replace(/^./, (c) => c.toUpperCase())
const fontesDe = (p: Projeto) => juntar([...new Set(p.itens.map((i) => i.fonte).filter((f): f is NonNullable<Item['fonte']> => !!f))].map((f) => FONTES[f]))

/**
 * Quantas linhas do plano cabem no cartão. Começa por todas e, se o cartão
 * transborda (texto editado mais longo, fonte carregando), tira uma linha por
 * vez antes de pintar, mantendo pelo menos duas. As que saem viram um "e mais".
 */
function useLinhasQueCabem(p: Projeto) {
  const texto = useTexto(`projeto.${p.id}.texto`, p.texto)
  const insight = useTexto(`projeto.${p.id}.ouSeja`, p.insight)
  const e = eficiencia(p)
  const custo = useTexto(`projeto.${p.id}.custo`, e ? textoCusto(e) : '')
  const total = p.itens.length
  const [fontes, setFontes] = useState(0)
  const chave = `${texto}|${insight}|${custo}|${fontes}`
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

function Cabeca({ p }: { p: Projeto }) {
  const partes = partesProjeto(p)
  const e = eficiencia(p)
  // com custo-benefício, a situação da entrega vira pílula pequena ao lado da barra
  // (no jornal comprovado o selo de baixo já diz "Entrega comprovada")
  const situacao = e && e.selo !== 'comprovada' ? situacaoProjeto(p) : null
  return (
    <>
      <Eyebrow style={{ fontSize: 12.5 }}>
        {meiosDe(p)} · {p.agencia}
      </Eyebrow>
      <h2 style={{ flexShrink: 0, margin: '14px 0 0', fontSize: 38, lineHeight: 1.05, fontWeight: 300, letterSpacing: '-0.025em', color: 'var(--areia)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={p.nomeControle}>
        {p.nome}
      </h2>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 14 }}>
        <span title={brlCheio(p.valor)} style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--lima)', fontVariantNumeric: 'tabular-nums' }}>
          {brl(p.valor)}
        </span>
        <span style={{ fontSize: 14, color: 'rgb(245 240 226 / 62%)' }}>
          {p.praca} · {p.periodo}
        </span>
      </div>
      <BarraPartes partes={partes} altura={8} style={{ marginTop: 14, flexShrink: 0 }} />
      <div style={{ flexShrink: 0, marginTop: 7, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, fontSize: 12.5, color: TEXTO_FRACO }}>
        <span>{resumoPartes(partes)}</span>
        {situacao && (
          <SeloSituacao tipo={situacao} compacto>
            <Editavel id={`projeto.${p.id}.situacao`} campo={`Situação · ${p.nome}`} padrao={SITUACAO[situacao].rotulo} style={{ whiteSpace: 'nowrap' }} />
          </SeloSituacao>
        )}
      </div>
    </>
  )
}

/** Leitura técnica do custo contra a régua do deck Mídias contratadas. */
function LinhaCusto({ p, e, style }: { p: Projeto; e: Eficiencia; style?: CSSProperties }) {
  return (
    <p style={{ flexShrink: 0, margin: '12px 0 0', fontSize: 13.5, lineHeight: 1.45, fontWeight: 300, color: 'rgb(245 240 226 / 80%)', ...style }}>
      <span style={{ marginRight: 8, fontSize: 10.5, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--verde-neon)' }}>Custo</span>
      <Editavel id={`projeto.${p.id}.custo`} campo={`Custo · ${p.nome}`} padrao={textoCusto(e)} />
    </p>
  )
}

function Leitura({ p }: { p: Projeto }) {
  return (
    <>
      <Editavel
        as="p"
        id={`projeto.${p.id}.texto`}
        campo={`Leitura · ${p.nome}`}
        padrao={p.texto}
        style={{ margin: '16px 0 0', fontSize: 15, lineHeight: 1.5, fontWeight: 300, color: 'rgb(245 240 226 / 84%)' }}
      />
      {/* o id continua ".ouSeja" para não perder textos já editados */}
      <p style={{ flexShrink: 0, margin: '10px 0 0', paddingLeft: 12, borderLeft: '2px solid rgb(226 255 106 / 55%)', fontSize: 15, lineHeight: 1.45, fontWeight: 400, color: 'var(--areia)' }}>
        <span style={{ marginRight: 8, fontSize: 10.5, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--lima)' }}>Insight</span>
        <Editavel id={`projeto.${p.id}.ouSeja`} campo={`Insight · ${p.nome}`} padrao={p.insight} />
      </p>
    </>
  )
}

function Itens({ p, linhas, largura, alturaLinha = 40 }: { p: Projeto; linhas: number; largura: number; alturaLinha?: number }) {
  const visiveis = p.itens.slice(0, linhas)
  const resto = p.itens.length - visiveis.length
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
          { titulo: 'Valor', largura: '70px', alinhar: 'right', render: (i) => (i.valor > 0 ? brl(i.valor) : <span style={{ color: TEXTO_FRACO }}>{i.valorRotulo ?? 'bônus'}</span>) },
          { titulo: 'Contratado', largura: largura > 540 ? '180px' : '128px', quebra: true, render: (i) => <span style={{ color: 'rgb(245 240 226 / 72%)' }}>{i.plano}</span> },
          {
            titulo: 'Entregue',
            largura: largura > 540 ? '136px' : '132px',
            quebra: true,
            render: (i) => (
              <span style={{ color: ITEM[i.situacao].cor }} title={ITEM[i.situacao].rotulo}>
                <span aria-hidden="true" style={{ display: 'inline-block', width: 7, height: 7, borderRadius: 4, marginRight: 6, verticalAlign: 1, background: ITEM[i.situacao].marca }} />
                {i.entregue}
              </span>
            ),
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

function Rodape({ p, style }: { p: Projeto; style?: CSSProperties }) {
  const tipo = situacaoProjeto(p)
  const fontes = fontesDe(p)
  const e = eficiencia(p)
  if (e) {
    // quando as quantidades do custo vêm das mesmas fontes da entrega, uma linha basta;
    // senão, a linha do custo diz só o que a da entrega não disse
    const origens = [...new Set(e.leituras.map((l) => l.medida.origem))]
    const novas = origens.filter((o) => !fontes.includes(o))
    const mesmaFonte = !!fontes && origens.length > 0 && novas.length === 0
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, ...style }}>
        <span style={{ flexShrink: 0 }}>
          <SeloCusto tipo={e.selo}>
            <Editavel id={`projeto.${p.id}.selo`} campo={`Custo-benefício · ${p.nome}`} padrao={SELO[e.selo].rotulo} style={{ whiteSpace: 'nowrap' }} />
          </SeloCusto>
        </span>
        <span style={{ minWidth: 0, fontSize: 12, lineHeight: 1.35, color: TEXTO_FRACO, textAlign: 'right' }}>
          {mesmaFonte ? (
            `fonte: ${fontes}`
          ) : (
            <>
              entrega: {fontes || 'nenhuma fonte'}
              {e.leituras.length > 0 && (
                <>
                  <br />
                  custo: {novas.length < origens.length ? `também ${juntar(novas)}` : origemCusto(e)}
                </>
              )}
            </>
          )}
        </span>
      </div>
    )
  }
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, ...style }}>
      <span style={{ flexShrink: 0 }}>
        <SeloSituacao tipo={tipo}>
          <Editavel id={`projeto.${p.id}.situacao`} campo={`Situação · ${p.nome}`} padrao={SITUACAO[tipo].rotulo} style={{ whiteSpace: 'nowrap' }} />
        </SeloSituacao>
      </span>
      <span style={{ minWidth: 0, fontSize: 12, lineHeight: 1.35, color: TEXTO_FRACO, textAlign: 'right' }}>{fontes ? `fonte: ${fontes}` : 'nenhuma fonte de entrega'}</span>
    </div>
  )
}

function Cartao({ p, left }: { p: Projeto; left: number }) {
  const { ref, linhas } = useLinhasQueCabem(p)
  const e = eficiencia(p)
  return (
    <div ref={ref} style={{ position: 'absolute', left, top: 70, width: LARGURA, height: ALTURA, display: 'flex', flexDirection: 'column' }}>
      <Cabeca p={p} />
      <Leitura p={p} />
      {e && e.leituras.length > 0 && <LinhaCusto p={p} e={e} />}
      {/* empurra os itens para baixo, sem nunca encostar no texto */}
      <div style={{ flex: '1 0 14px' }} />
      <Itens p={p} linhas={linhas} largura={LARGURA} alturaLinha={e ? 36 : 40} />
      <Rodape p={p} style={{ marginTop: 14 }} />
    </div>
  )
}

/**
 * Um projeto só no slide: leitura à esquerda; plano × entregue e a nota à
 * direita.
 */
function CartaoLargo({ p }: { p: Projeto }) {
  const esquerda = 500
  const direita = LARGURA_UTIL - esquerda - 56
  const e = eficiencia(p)
  return (
    <>
      <div style={{ position: 'absolute', left: MARGEM, top: 70, width: esquerda, height: ALTURA, display: 'flex', flexDirection: 'column' }}>
        <Cabeca p={p} />
        <Leitura p={p} />
        <Rodape p={p} style={{ marginTop: 'auto' }} />
      </div>
      <div aria-hidden="true" style={{ position: 'absolute', left: MARGEM + esquerda + 28, top: 70, width: 1, height: 560, background: 'rgb(245 240 226 / 14%)' }} />
      <div style={{ position: 'absolute', left: MARGEM + esquerda + 56, top: 78, width: direita }}>
        <Itens p={p} linhas={p.itens.length} largura={direita} alturaLinha={52} />
        {e && e.leituras.length > 0 && <LinhaCusto p={p} e={e} style={{ margin: '18px 0 0', paddingTop: 14, borderTop: LINHA, fontSize: 14 }} />}
        {p.nota && (
          <Editavel
            as="p"
            id={`projeto.${p.id}.nota`}
            campo={`Nota · ${p.nome}`}
            padrao={p.nota}
            style={{ margin: '22px 0 0', paddingTop: 14, borderTop: LINHA, fontSize: 14, lineHeight: 1.5, fontWeight: 300, color: 'rgb(245 240 226 / 70%)' }}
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
          <div aria-hidden="true" style={{ position: 'absolute', left: 640, top: 70, width: 1, height: 560, background: 'rgb(245 240 226 / 14%)' }} />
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
