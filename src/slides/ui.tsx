/**
 * Peças comuns dos slides: formatação pt-BR, selos de entrega e de recomendação, cabeçalho,
 * faixa de números, tabela em grade, a barra de entrega e o gráfico de custo × mediana.
 *
 * Mesma gramática do deck "Mídias contratadas 2026". As tabelas são grades
 * absolutas (não <table>) porque o canvas é fixo em 1280×720.
 */
import type { CSSProperties, ReactNode } from 'react'
import { brlUnidade, relacaoCurta, type LeituraCusto } from '../data/custo'
import type { Entrega, Recomendacao, SituacaoProjeto } from '../data/projetos'
import { Eyebrow, MARGEM, TituloDisplay } from './editorial'

// ---------------------------------------------------------------- números

const nf = (min: number, max = min) => new Intl.NumberFormat('pt-BR', { minimumFractionDigits: min, maximumFractionDigits: max })

/** R$ 2,58 Mi · R$ 194 Mil · R$ 9.833 */
export function brl(v: number | null | undefined): string {
  if (v == null || !Number.isFinite(v)) return '—'
  const a = Math.abs(v)
  if (a >= 1e6) return `R$\u00a0${nf(2).format(v / 1e6)}\u00a0Mi`
  if (a >= 1e4) return `R$\u00a0${nf(0).format(v / 1e3)}\u00a0Mil`
  return `R$\u00a0${nf(0).format(v)}`
}

/** Valor cheio: R$ 1.762.791 */
export function brlCheio(v: number | null | undefined): string {
  if (v == null || !Number.isFinite(v)) return '—'
  return `R$\u00a0${nf(0).format(v)}`
}

export const inteiro = (v: number | null | undefined) => (v == null ? '—' : nf(0).format(v))

/** Fração → "73,5%". */
export function pct(v: number | null | undefined, casas = 1): string {
  if (v == null || !Number.isFinite(v)) return '—'
  return `${nf(casas).format(v * 100)}%`
}

export function dataCurta(iso: string | null | undefined): string {
  if (!iso) return '—'
  const [a, m, d] = iso.slice(0, 10).split('-')
  return `${d}/${m}/${a}`
}

/** "a, b e c" */
export const juntar = (l: string[]) => (l.length <= 1 ? l.join('') : `${l.slice(0, -1).join(', ')} e ${l[l.length - 1]}`)

// ---------------------------------------------------------------- cores

export const COR_PIOR = '#ffb59e'
export const TEXTO_FRACO = 'rgb(245 240 226 / 50%)'
export const LINHA = '1px solid rgb(245 240 226 / 12%)'

/** Cores da entrega, na barra por meio e nas legendas. */
export const COR_ENTREGA: Record<SituacaoProjeto, string> = {
  entregue: 'var(--lima)',
  'em-execucao': 'var(--verde-neon)',
}

interface EstiloSelo {
  rotulo: string
  cor: string
  fundo: string
  borda?: string
  regra: string
}

/** Situação do projeto: entregue ou em execução (decisão do usuário em 29/12/2026). */
export const ENTREGA: Record<SituacaoProjeto, EstiloSelo> = {
  entregue: {
    rotulo: 'Entregue',
    cor: 'var(--lima)',
    fundo: 'transparent',
    borda: '1px solid rgb(226 255 106 / 60%)',
    regra: 'projeto faturado, com todas as entregas contratadas',
  },
  'em-execucao': {
    rotulo: 'Em execução',
    cor: 'var(--verde-neon)',
    fundo: 'transparent',
    borda: '1px solid rgb(0 224 45 / 55%)',
    regra: 'ainda no período de veiculação; o cartão traz a observação',
  },
}

/** Selo de recomendação. Todos os veículos saíram recomendados (29/12/2026). */
export const RECOMENDACAO: Record<Recomendacao, EstiloSelo & { curto: string }> = {
  recomendado: {
    rotulo: 'Recomendamos a recontratação',
    curto: 'Recomendado',
    cor: 'var(--verde-noite)',
    fundo: 'var(--lima)',
    regra: 'cumpriu o contratado; os ajustes, quando há, estão no cartão',
  },
}

function Pilula({ r, compacto, children }: { r: EstiloSelo; compacto: boolean; children?: ReactNode }) {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: compacto ? '3px 10px' : '7px 16px',
        borderRadius: 999,
        fontSize: compacto ? 10.5 : 12.5,
        fontWeight: 700,
        letterSpacing: compacto ? '0.06em' : '0.08em',
        textTransform: 'uppercase',
        color: r.cor,
        background: r.fundo,
        border: r.borda,
        whiteSpace: 'nowrap',
      }}
    >
      {children ?? r.rotulo}
    </span>
  )
}

/** Pílula da entrega; o texto pode vir de fora (editável). */
export const SeloEntrega = ({ tipo, compacto = false, children }: { tipo: SituacaoProjeto; compacto?: boolean; children?: ReactNode }) => (
  <Pilula r={ENTREGA[tipo]} compacto={compacto}>{children}</Pilula>
)

/** Pílula da recomendação; compacta, mostra a forma curta ("Recomendado"). */
export const SeloRecomendacao = ({ tipo, compacto = false, children }: { tipo: Recomendacao; compacto?: boolean; children?: ReactNode }) => (
  <Pilula r={RECOMENDACAO[tipo]} compacto={compacto}>{children ?? (compacto ? RECOMENDACAO[tipo].curto : undefined)}</Pilula>
)

/** Cor de um rótulo de selo escrito sem pílula (legendas). */
export const corRotuloSelo = (r: { cor: string; fundo: string }) => (r.cor === 'var(--verde-noite)' ? r.fundo : r.cor)

// ---------------------------------------------------------------- cabeçalho

export function Cabecalho({ secao, titulo, tamanho = 36, largura = 900 }: { secao: string; titulo: ReactNode; tamanho?: number; largura?: number }) {
  return (
    <div style={{ position: 'absolute', left: MARGEM, top: 48, width: largura }}>
      <Eyebrow>{secao}</Eyebrow>
      <TituloDisplay tamanho={tamanho} style={{ marginTop: 12 }}>
        {titulo}
      </TituloDisplay>
    </div>
  )
}

/** Faixa de números-chave: rótulo pequeno em cima, número embaixo. */
export function FaixaKpis({
  itens,
  top,
  left = MARGEM,
  largura,
  tamanho = 26,
}: {
  itens: { rotulo: string; valor: string; detalhe?: string; cor?: string; marca?: string }[]
  top: number
  left?: number
  largura?: number
  tamanho?: number
}) {
  return (
    <div style={{ position: 'absolute', left, top, width: largura, display: 'flex' }}>
      {itens.map((k, i) => (
        <div
          key={k.rotulo}
          style={{
            flex: largura ? 1 : undefined,
            paddingLeft: i === 0 ? 0 : 26,
            paddingRight: 26,
            borderLeft: i === 0 ? undefined : '1px solid rgb(245 240 226 / 16%)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--verde-neon)' }}>
            {k.marca && <span aria-hidden="true" style={{ width: 14, height: 8, borderRadius: 2, background: k.marca }} />}
            {k.rotulo}
          </div>
          <div style={{ fontSize: tamanho, fontWeight: 600, letterSpacing: '-0.02em', color: k.cor ?? 'var(--areia)', marginTop: 6, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
            {k.valor}
          </div>
          {k.detalhe && <div style={{ fontSize: 12, color: TEXTO_FRACO, marginTop: 3, whiteSpace: 'nowrap' }}>{k.detalhe}</div>}
        </div>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------- tabela

export interface Coluna<T> {
  titulo: string
  largura: string
  alinhar?: 'left' | 'right' | 'center'
  render: (linha: T) => ReactNode
  destaque?: boolean
  /** texto que quebra em até duas linhas em vez de cortar com reticências */
  quebra?: boolean
}

export function Tabela<T>({
  colunas,
  linhas,
  top,
  alturaLinha,
  left = MARGEM,
  largura = 1280 - MARGEM * 2,
  fonte = 14,
  chave,
  estiloLinha,
  posicao = 'absolute',
  gap = 16,
}: {
  colunas: Coluna<T>[]
  linhas: T[]
  top?: number
  alturaLinha: number
  left?: number
  largura?: number
  fonte?: number
  chave: (l: T, i: number) => string
  estiloLinha?: (l: T) => CSSProperties | undefined
  /** 'static' para a tabela dentro de um cartão em coluna */
  posicao?: 'absolute' | 'static'
  gap?: number
}) {
  const grade = colunas.map((c) => c.largura).join(' ')
  const caixa: CSSProperties = posicao === 'absolute' ? { position: 'absolute', left, top, width: largura } : { width: largura }
  return (
    <div style={caixa}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: grade,
          columnGap: gap,
          alignItems: 'end',
          paddingBottom: 7,
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: TEXTO_FRACO,
        }}
      >
        {colunas.map((c) => (
          <span key={c.titulo} style={{ textAlign: c.alinhar ?? 'left', color: c.destaque ? 'var(--verde-neon)' : undefined, whiteSpace: 'nowrap' }}>
            {c.titulo}
          </span>
        ))}
      </div>
      {linhas.map((l, i) => (
        <div
          key={chave(l, i)}
          style={{
            display: 'grid',
            gridTemplateColumns: grade,
            columnGap: gap,
            alignItems: 'center',
            height: alturaLinha,
            borderTop: LINHA,
            fontSize: fonte,
            color: 'var(--areia)',
            ...estiloLinha?.(l),
          }}
        >
          {colunas.map((c) => (
            <div
              key={c.titulo}
              style={
                c.quebra
                  ? { textAlign: c.alinhar ?? 'left', minWidth: 0, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: 1.25 }
                  : { textAlign: c.alinhar ?? 'left', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }
              }
            >
              {c.render(l)}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

// ---------------------------------------------------------- barra de entrega

/** Barra do valor: entregue (lima) e em execução (verde). */
export function BarraEntrega({ entrega, altura = 10, style }: { entrega: Entrega; altura?: number; style?: CSSProperties }) {
  const total = entrega.entregue + entrega.emExecucao || 1
  return (
    <div aria-hidden="true" style={{ display: 'flex', gap: entrega.emExecucao > 0 && entrega.entregue > 0 ? 2 : 0, height: altura, ...style }}>
      {entrega.entregue > 0 && <div style={{ width: `${(entrega.entregue / total) * 100}%`, background: COR_ENTREGA.entregue, borderRadius: 2 }} />}
      {entrega.emExecucao > 0 && <div style={{ width: `${(entrega.emExecucao / total) * 100}%`, background: COR_ENTREGA['em-execucao'], borderRadius: 2 }} />}
    </div>
  )
}

/** Legenda da barra de entrega (só aparece quando há valor em execução). */
export function LegendaEntrega({ style }: { style?: CSSProperties }) {
  return (
    <div style={{ display: 'flex', gap: 22, alignItems: 'center', fontSize: 12.5, color: TEXTO_FRACO, ...style }}>
      {(Object.keys(ENTREGA) as SituacaoProjeto[]).map((k) => (
        <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 18, height: 8, borderRadius: 2, background: COR_ENTREGA[k] }} />
          {ENTREGA[k].rotulo.toLowerCase()}
        </span>
      ))}
    </div>
  )
}

// ------------------------------------------------ custo médio × mediana do grupo

const COR_REFERENCIA = 'rgb(245 240 226 / 72%)'

/** Linha tracejada da mediana: 1,5px, cor de texto secundário (nunca a cor da série). */
function Referencia({ x, altura, top }: { x: number; altura: number; top: number }) {
  return <div aria-hidden="true" style={{ position: 'absolute', left: `calc(${x * 100}% - 0.75px)`, top, height: altura, borderLeft: `1.5px dashed ${COR_REFERENCIA}` }} />
}

/**
 * Uma linha do gráfico do cartão: a barra é o custo médio do veículo, a linha
 * tracejada é a mediana do grupo. Cada linha tem a própria escala (unidades
 * diferentes), por isso os dois números vão escritos ao lado.
 */
export function LinhaCusto({ l, rotulo, largura, altura = 32 }: { l: LeituraCusto; rotulo: string; largura: number; altura?: number }) {
  const max = Math.max(l.custo, l.mediana) * 1.06
  // a coluna dos números tem de caber "mediana R$ 2.110 · 1,2× a mediana"
  const colRotulo = largura > 560 ? 170 : 104
  const colValor = largura > 560 ? 214 : 200
  return (
    <div
      title={`${rotulo}: ${brlUnidade(l.custo)} por ${l.unidade}; ${l.referencia}: ${brlUnidade(l.mediana)} (${relacaoCurta(l.razao)})`}
      style={{ display: 'grid', gridTemplateColumns: `${colRotulo}px 1fr ${colValor}px`, columnGap: 12, alignItems: 'center', height: altura }}
    >
      <span style={{ fontSize: 12, color: 'rgb(245 240 226 / 72%)', lineHeight: 1.2, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{rotulo}</span>
      <div style={{ position: 'relative', height: 18 }}>
        <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, top: 8, height: 2, background: 'rgb(245 240 226 / 10%)' }} />
        <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 5, height: 8, width: `${(l.custo / max) * 100}%`, minWidth: 3, background: 'var(--lima)', borderRadius: '0 4px 4px 0' }} />
        <Referencia x={l.mediana / max} altura={18} top={0} />
      </div>
      <div style={{ fontVariantNumeric: 'tabular-nums', lineHeight: 1.25, whiteSpace: 'nowrap' }}>
        <div style={{ fontSize: 12.5 }}>
          <span style={{ fontWeight: 600, color: 'var(--areia)' }}>{brlUnidade(l.custo)}</span>
          <span style={{ color: TEXTO_FRACO }}> por {l.unidade}</span>
        </div>
        <div style={{ fontSize: 11.5, color: TEXTO_FRACO }}>
          mediana {brlUnidade(l.mediana)} · {relacaoCurta(l.razao)}
        </div>
      </div>
    </div>
  )
}

/** Legenda do gráfico: barra = veículo, tracejado = mediana do grupo. */
export function LegendaCusto({ style }: { style?: CSSProperties }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14, fontSize: 11, color: TEXTO_FRACO, letterSpacing: 0, textTransform: 'none', fontWeight: 400, ...style }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <span aria-hidden="true" style={{ width: 16, height: 8, background: 'var(--lima)', borderRadius: '0 4px 4px 0' }} />
        custo do veículo
      </span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <span aria-hidden="true" style={{ height: 12, borderLeft: `1.5px dashed ${COR_REFERENCIA}` }} />
        mediana do grupo
      </span>
    </span>
  )
}

/** Escala do índice no slide de resumo: de 0 a 3× a mediana; acima disso, a barra vai até o fim com o número. */
export const INDICE_MAX = 3

/**
 * Barra do índice (custo do projeto ÷ custo na mediana), com a mediana (1×)
 * tracejada. Todas as linhas dividem a mesma escala.
 */
export function BarraIndice({ razao, altura = 8 }: { razao: number; altura?: number }) {
  const passa = razao > INDICE_MAX
  const x = Math.min(razao, INDICE_MAX) / INDICE_MAX
  return (
    <div style={{ position: 'relative', height: altura + 10 }}>
      <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, top: 4 + altura / 2 - 1, height: 2, background: 'rgb(245 240 226 / 10%)' }} />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', left: 0, top: 5, height: altura, width: `${x * 100}%`, minWidth: 3, borderRadius: '0 4px 4px 0',
          background: passa ? 'repeating-linear-gradient(90deg, var(--lima) 0 88%, transparent 88% 92%, var(--lima) 92% 100%)' : 'var(--lima)',
        }}
      />
      <Referencia x={1 / INDICE_MAX} altura={altura + 10} top={0} />
    </div>
  )
}
