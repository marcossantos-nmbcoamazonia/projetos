/**
 * Peças comuns dos slides: formatação pt-BR, selos de situação, cabeçalho,
 * faixa de números, tabela em grade e a barra de entrega.
 *
 * Mesma gramática do deck "Mídias contratadas 2026". As tabelas são grades
 * absolutas (não <table>) porque o canvas é fixo em 1280×720.
 */
import type { CSSProperties, ReactNode } from 'react'
import type { Selo } from '../data/eficiencia'
import type { Partes, SituacaoItem, SituacaoProjeto } from '../data/projetos'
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

/** Cores das partes do valor, na barra e nas legendas. */
export const COR_PARTE: Record<keyof Partes, string> = {
  comprovado: 'var(--lima)',
  informado: 'rgb(226 255 106 / 42%)',
  noAr: 'var(--verde-neon)',
  sem: 'rgb(245 240 226 / 12%)',
}

export const ROTULO_PARTE: Record<keyof Partes, string> = {
  comprovado: 'comprovado',
  informado: 'informado',
  noAr: 'em veiculação',
  sem: 'sem registro',
}

/** Selo do projeto. É leitura da prova de entrega, não juízo sobre a compra. */
export const SITUACAO: Record<SituacaoProjeto, { rotulo: string; cor: string; fundo: string; borda?: string; regra: string }> = {
  comprovada: {
    rotulo: 'Entrega comprovada',
    cor: 'var(--verde-noite)',
    fundo: 'var(--lima)',
    regra: 'o que foi pago tem foto, comprovante de publicação ou medição',
  },
  informada: {
    rotulo: 'Entrega informada',
    cor: 'var(--lima)',
    fundo: 'transparent',
    borda: '1px solid rgb(226 255 106 / 60%)',
    regra: 'a agência ou o veículo informa a entrega, sem comprovante anexado',
  },
  'em-veiculacao': {
    rotulo: 'Em veiculação',
    cor: 'var(--verde-neon)',
    fundo: 'transparent',
    borda: '1px solid rgb(0 224 45 / 55%)',
    regra: 'parte do plano ainda está no ar',
  },
  parcial: {
    rotulo: 'Comprovação parcial',
    cor: 'var(--areia)',
    fundo: 'rgb(245 240 226 / 10%)',
    borda: '1px solid rgb(245 240 226 / 30%)',
    regra: 'parte do valor tem registro de entrega, parte não tem',
  },
  sem: {
    rotulo: 'Sem comprovação',
    cor: '#3a0f05',
    fundo: COR_PIOR,
    regra: 'nenhum registro de entrega',
  },
}

/** Pílula da situação do projeto; o texto vem de fora porque é editável. */
export function SeloSituacao({ tipo, compacto = false, children }: { tipo: SituacaoProjeto; compacto?: boolean; children?: ReactNode }) {
  const r = SITUACAO[tipo]
  return (
    <span
      style={{
        display: 'inline-block',
        padding: compacto ? '3px 10px' : '7px 16px',
        borderRadius: 999,
        fontSize: compacto ? 10.5 : 13,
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

/**
 * Selo de custo-benefício: mesmos nomes e cores do deck "Mídias contratadas
 * 2026". É leitura de eficiência, não indicação de compra.
 */
export const SELO: Record<Selo, { rotulo: string; cor: string; fundo: string; borda?: string; regra: string }> = {
  bom: {
    rotulo: 'Bom custo-benefício',
    cor: 'var(--verde-noite)',
    fundo: 'var(--lima)',
    regra: 'custo até a metade da mediana, ou portal com dois sinais bons e nenhum ruim',
  },
  medio: {
    rotulo: 'Custo-benefício médio',
    cor: 'var(--areia)',
    fundo: 'rgb(245 240 226 / 10%)',
    borda: '1px solid rgb(245 240 226 / 30%)',
    regra: 'custo na faixa dos fornecedores; TV e rádio, sem dado de audiência, ficam aqui',
  },
  baixo: {
    rotulo: 'Baixo custo-benefício',
    cor: '#3a0f05',
    fundo: COR_PIOR,
    regra: 'custo no dobro da mediana ou mais, ou portal visto e clicado bem abaixo da referência',
  },
  solicitar: {
    rotulo: 'Necessário solicitar métricas',
    cor: 'rgb(245 240 226 / 85%)',
    fundo: 'transparent',
    borda: '1px dashed rgb(245 240 226 / 50%)',
    regra: 'menos de um quarto do valor tem quantidade para comparar o custo',
  },
  comprovada: {
    rotulo: 'Entrega comprovada',
    cor: 'var(--lima)',
    fundo: 'transparent',
    borda: '1px solid rgb(226 255 106 / 60%)',
    regra: 'só jornal, com comprovante: não há tiragem para comparar o custo',
  },
}

/** Pílula do custo-benefício; o texto vem de fora porque é editável. */
export function SeloCusto({ tipo, compacto = false, children }: { tipo: Selo; compacto?: boolean; children?: ReactNode }) {
  const r = SELO[tipo]
  return (
    <span
      style={{
        display: 'inline-block',
        padding: compacto ? '3px 10px' : '7px 16px',
        borderRadius: 999,
        fontSize: compacto ? 10.5 : 13,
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

/** Cor de um rótulo de selo escrito sem pílula (legendas). */
export const corRotuloSelo = (r: { cor: string; fundo: string }) => (r.cor === 'var(--verde-noite)' || r.cor === '#3a0f05' ? r.fundo : r.cor)

/** Situação de um item do plano: marca e cor do texto "entregue". */
export const ITEM: Record<SituacaoItem, { rotulo: string; cor: string; marca: string }> = {
  comprovado: { rotulo: 'Comprovado', cor: 'var(--lima)', marca: 'var(--lima)' },
  informado: { rotulo: 'Informado', cor: 'var(--areia)', marca: 'rgb(226 255 106 / 42%)' },
  parcial: { rotulo: 'Em parte', cor: 'var(--areia)', marca: 'rgb(226 255 106 / 42%)' },
  'no-ar': { rotulo: 'No ar', cor: 'var(--verde-neon)', marca: 'var(--verde-neon)' },
  sem: { rotulo: 'Sem registro', cor: COR_PIOR, marca: COR_PIOR },
}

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
            {k.marca && <span aria-hidden="true" style={{ width: 14, height: 8, borderRadius: 2, background: k.marca, border: k.marca === COR_PARTE.sem ? '1px solid rgb(245 240 226 / 30%)' : undefined }} />}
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

const ORDEM: (keyof Partes)[] = ['comprovado', 'informado', 'noAr', 'sem']

/** Barra empilhada do valor: comprovado, informado, em veiculação, sem registro. */
export function BarraPartes({ partes, altura = 10, style }: { partes: Partes; altura?: number; style?: CSSProperties }) {
  const total = ORDEM.reduce((a, k) => a + partes[k], 0) || 1
  return (
    <div aria-hidden="true" style={{ display: 'flex', height: altura, borderRadius: 2, overflow: 'hidden', background: COR_PARTE.sem, ...style }}>
      {ORDEM.filter((k) => k !== 'sem' && partes[k] > 0).map((k) => (
        <div key={k} style={{ width: `${(partes[k] / total) * 100}%`, background: COR_PARTE[k] }} />
      ))}
    </div>
  )
}

/** "75% comprovado · 25% sem registro" (só as partes que existem). */
export function resumoPartes(partes: Partes): string {
  const total = ORDEM.reduce((a, k) => a + partes[k], 0) || 1
  return ORDEM.filter((k) => partes[k] / total >= 0.005)
    .map((k) => `${pct(partes[k] / total, 0)} ${ROTULO_PARTE[k]}`)
    .join(' · ')
}

/** Legenda das partes do valor. */
export function LegendaPartes({ partes, style }: { partes?: (keyof Partes)[]; style?: CSSProperties }) {
  return (
    <div style={{ display: 'flex', gap: 22, alignItems: 'center', fontSize: 12.5, color: TEXTO_FRACO, ...style }}>
      {(partes ?? ORDEM).map((k) => (
        <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 18, height: 8, borderRadius: 2, background: COR_PARTE[k], border: k === 'sem' ? '1px solid rgb(245 240 226 / 30%)' : undefined }} />
          {ROTULO_PARTE[k]}
        </span>
      ))}
    </div>
  )
}
