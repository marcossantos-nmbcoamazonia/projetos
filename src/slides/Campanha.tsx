/**
 * Seção da campanha (decisão do usuário em 29/12/2026): o Fim de Ano ·
 * Manifesto entra no deck de 2026 com lâminas próprias, depois dos projetos e
 * fora dos totais deles. Um divisor, a visão geral (quanto, onde, quando, por
 * meio, a visibilidade e a leitura) e os veículos de cada meio.
 *
 * A campanha ainda está no ar: não tem custo × mediana nem selo de
 * recomendação, que dependem da entrega. A barra de cada meio usa a cor de
 * "em execução", a mesma do resto do deck.
 */
import type { CSSProperties, ReactNode } from 'react'
import { useAno } from '../data/anos'
import { MEIOS, valorCampanha, valorMeioCampanha, type Campanha, type MeioCampanha, type MeioId, type VeiculoCampanha } from '../data/projetos'
import { Editavel } from '../textos/Textos'
import { Assinatura, Eyebrow, LARGURA_UTIL, MARGEM, Nota, Palco } from './editorial'
import { SECAO } from './Abertura'
import { Divisor } from './Fechamento'
import { BarraEntrega, brl, brlCheio, Cabecalho, ENTREGA, juntar, LINHA, pct, SeloEntrega, TEXTO_FRACO } from './ui'

const SECAO_CAMPANHA = `${SECAO} · Campanha`

function Rotulo({ children, cor = 'var(--verde-neon)', style }: { children: ReactNode; cor?: string; style?: CSSProperties }) {
  return <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: cor, ...style }}>{children}</span>
}

const porValor = (c: Campanha) => [...c.meios].sort((a, b) => valorMeioCampanha(b) - valorMeioCampanha(a))

function useCampanha(id: string): Campanha | null {
  const { L } = useAno()
  return L.campanhas?.find((c) => c.id === id) ?? null
}

// ------------------------------------------------------------------ divisor

export function DivisorCampanha() {
  const { L } = useAno()
  const cs = L.campanhas ?? []
  return (
    <Divisor
      id="divisor.campanha"
      titulo="Campanha"
      subtitulo={`${juntar(cs.map((c) => c.nome))}: a campanha institucional das festas, em TV, mídia exterior e internet. É uma campanha, e não um projeto regional: tem lâminas próprias e fica fora dos totais dos projetos.`}
      foto="/assets/produtores.jpg"
      posicao="center 38%"
    >
      {cs.map((c) => (
        <div key={c.id} style={{ marginTop: 34, display: 'flex', alignItems: 'baseline', gap: 28, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 44, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--lima)', fontVariantNumeric: 'tabular-nums' }} title={brlCheio(valorCampanha(c))}>
            {brl(valorCampanha(c))}
          </span>
          <span style={{ fontSize: 17, color: 'rgb(245 240 226 / 78%)' }}>
            {c.veiculos} veículos · {c.periodo} · {juntar(c.agencias.map((a) => a.agencia))}
          </span>
          <SeloEntrega tipo="em-execucao" compacto />
        </div>
      ))}
    </Divisor>
  )
}

// ------------------------------------------------------------ visão geral

/** Uma linha por meio: nome, valor, a barra (em execução) e o que foi contratado. */
function LinhaMeio({ m, max, total }: { m: MeioCampanha; max: number; total: number }) {
  const v = valorMeioCampanha(m)
  const fatia = v / total
  return (
    <div style={{ padding: '8px 0 9px', borderTop: LINHA }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
        <span style={{ fontSize: 18, fontWeight: 500, color: 'var(--areia)' }}>{MEIOS[m.meio]}</span>
        <span style={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
          <span title={brlCheio(v)} style={{ fontSize: 20, fontWeight: 600, color: 'var(--lima)' }}>{brl(v)}</span>
          <span style={{ fontSize: 12.5, color: TEXTO_FRACO, marginLeft: 8 }}>{fatia < 0.01 ? 'menos de 1%' : pct(fatia, 0)}</span>
        </span>
      </div>
      <div style={{ width: `${(v / max) * 100}%`, minWidth: 3, marginTop: 6 }}>
        <BarraEntrega entrega={{ entregue: 0, emExecucao: v }} altura={10} />
      </div>
      <div style={{ marginTop: 5, fontSize: 12.5, color: 'rgb(245 240 226 / 66%)' }}>{m.resumo}</div>
    </div>
  )
}

export function CampanhaVisao({ id }: { id: string }) {
  const { L } = useAno()
  const c = useCampanha(id)
  if (!c) return null
  const k = `campanha.${c.id}`
  const total = valorCampanha(c)
  const meios = porValor(c)
  const somaMeios = meios.reduce((a, m) => a + valorMeioCampanha(m), 0)
  const max = Math.max(...meios.map(valorMeioCampanha), 1)
  const esquerda = 500
  const direita = LARGURA_UTIL - esquerda - 56
  return (
    <Palco veu="nenhum" textura="/assets/mosaico-5.jpg">
      <div style={{ position: 'absolute', left: MARGEM, top: 66, width: esquerda, height: 560, display: 'flex', flexDirection: 'column' }}>
        <Eyebrow style={{ fontSize: 12.5 }}>
          Campanha {c.rubrica.toLowerCase()} · {juntar(c.agencias.map((a) => a.agencia))}
        </Eyebrow>
        <h2 style={{ margin: '12px 0 0', fontSize: 40, lineHeight: 1.05, fontWeight: 300, letterSpacing: '-0.025em', color: 'var(--areia)' }} title={c.nomeControle}>
          {c.nome}
        </h2>
        <div style={{ marginTop: 6, fontSize: 13.5, color: 'rgb(245 240 226 / 66%)' }}>
          {c.praca} · {c.periodo}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 12 }}>
          <span style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span title={brlCheio(total)} style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--lima)', fontVariantNumeric: 'tabular-nums' }}>
              {brl(total)}
            </span>
            <span style={{ fontSize: 13.5, color: 'rgb(245 240 226 / 62%)' }}>investidos em {meios.length} meios</span>
          </span>
          <SeloEntrega tipo="em-execucao" compacto>
            <Editavel id={`${k}.entrega`} campo={`Entrega · ${c.nome}`} padrao={ENTREGA['em-execucao'].rotulo} style={{ whiteSpace: 'nowrap' }} />
          </SeloEntrega>
        </div>
        <div style={{ marginTop: 4, fontSize: 13, color: TEXTO_FRACO }}>
          {c.agencias.map((a) => `${a.agencia} ${brl(a.valor)}`).join(' · ')} · {c.veiculos} veículos
        </div>
        <p style={{ margin: '14px 0 0', fontSize: 13.5, lineHeight: 1.45, color: 'rgb(245 240 226 / 82%)' }}>
          <Rotulo style={{ marginRight: 8 }}>Observação</Rotulo>
          <Editavel id={`${k}.execucao`} campo={`Observação · ${c.nome}`} padrao={c.execucao} />
        </p>
        <p style={{ margin: '18px 0 0', fontSize: 15, lineHeight: 1.5, fontWeight: 300, color: 'rgb(245 240 226 / 88%)' }}>
          <Rotulo style={{ marginRight: 8 }}>Visibilidade</Rotulo>
          <Editavel id={`${k}.visibilidade`} campo={`Visibilidade · ${c.nome}`} padrao={c.visibilidade} />
        </p>
        <p style={{ margin: '18px 0 0', paddingLeft: 12, borderLeft: '2px solid rgb(226 255 106 / 55%)', fontSize: 16, lineHeight: 1.45, color: 'var(--areia)' }}>
          <Rotulo cor="var(--lima)" style={{ marginRight: 8 }}>Insight</Rotulo>
          <Editavel id={`${k}.insight`} campo={`Insight · ${c.nome}`} padrao={c.insight} />
        </p>
      </div>
      <div aria-hidden="true" style={{ position: 'absolute', left: MARGEM + esquerda + 28, top: 66, width: 1, height: 560, background: 'rgb(245 240 226 / 14%)' }} />
      <div style={{ position: 'absolute', left: MARGEM + esquerda + 56, top: 70, width: direita }}>
        <Rotulo>Investimento por meio</Rotulo>
        <div style={{ marginTop: 10 }}>
          {meios.map((m) => (
            <LinhaMeio key={m.meio} m={m} max={max} total={somaMeios} />
          ))}
        </div>
        <p style={{ margin: '10px 0 0', paddingTop: 12, borderTop: LINHA, fontSize: 12.5, lineHeight: 1.45, color: 'rgb(245 240 226 / 70%)' }}>
          <Rotulo cor="var(--lima)" style={{ marginRight: 8 }}>Bônus</Rotulo>
          <Editavel id={`${k}.bonus`} campo={`Bônus · ${c.nome}`} padrao={c.bonus} />
        </p>
        <p style={{ margin: '10px 0 0', fontSize: 12.5, lineHeight: 1.45, color: TEXTO_FRACO }}>
          <Editavel id={`${k}.junto`} campo={`Projetos junto · ${c.nome}`} padrao={`${c.junto.texto} Somam ${brl(c.junto.valor)}.`} />
        </p>
      </div>
      <Nota style={{ position: 'absolute', left: MARGEM, top: 640, width: LARGURA_UTIL }}>
        Valores: desembolso (94%) dos planos de rateio ({c.agencias.map((a) => `${a.agencia}, ${a.plano}`).join('; ')}), os mesmos do controle de investimentos. Quantidades: as contratadas nos planos.
      </Nota>
      <Assinatura periodo={String(L.ano)} secao={SECAO_CAMPANHA} />
    </Palco>
  )
}

// ----------------------------------------------------------------- veículos

/**
 * TV com jornal e rádio, mídia exterior e internet. A internet tem o dobro de
 * veículos: ganha a coluna mais larga, dividida em duas (do maior valor para
 * o menor, de cima para baixo e da esquerda para a direita).
 */
const COLUNAS: { meios: MeioId[]; largura: number; partes: number }[] = [
  { meios: ['tv', 'jornal', 'radio'], largura: 250, partes: 1 },
  { meios: ['ooh'], largura: 300, partes: 1 },
  { meios: ['internet'], largura: 502, partes: 2 },
]

function LinhaVeiculo({ v }: { v: VeiculoCampanha }) {
  return (
    <div style={{ padding: '4px 0 5px', borderTop: LINHA }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
        <span style={{ fontSize: 13.5, color: 'var(--areia)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={v.rotulo}>
          {v.rotulo}
        </span>
        <span title={brlCheio(v.valor)} style={{ fontSize: 13.5, color: 'rgb(245 240 226 / 86%)', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
          {brl(v.valor)}
        </span>
      </div>
      <div style={{ marginTop: 1, fontSize: 11.5, color: TEXTO_FRACO, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={v.detalhe}>
        {v.detalhe}
      </div>
    </div>
  )
}

function BlocoMeio({ m, partes }: { m: MeioCampanha; partes: number }) {
  const porParte = Math.ceil(m.veiculos.length / partes)
  const grupos = Array.from({ length: partes }, (_, n) => m.veiculos.slice(n * porParte, (n + 1) * porParte)).filter((g) => g.length > 0)
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', paddingBottom: 6 }}>
        <Rotulo>{MEIOS[m.meio]}</Rotulo>
        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--lima)', fontVariantNumeric: 'tabular-nums' }}>{brl(valorMeioCampanha(m))}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${grupos.length}, 1fr)`, columnGap: 24 }}>
        {grupos.map((g, n) => (
          <div key={n}>
            {g.map((v) => (
              <LinhaVeiculo key={v.rotulo} v={v} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function CampanhaVeiculos({ id }: { id: string }) {
  const { L } = useAno()
  const c = useCampanha(id)
  if (!c) return null
  const k = `campanha.${c.id}`
  const colunas = COLUNAS.map((col) => ({ ...col, ms: col.meios.map((meio) => c.meios.find((m) => m.meio === meio)).filter((m): m is MeioCampanha => !!m) })).filter((col) => col.ms.length > 0)
  const vao = (LARGURA_UTIL - colunas.reduce((a, col) => a + col.largura, 0)) / Math.max(colunas.length - 1, 1)
  return (
    <Palco veu="nenhum" textura="/assets/mosaico-1.jpg">
      <Cabecalho
        secao={`Campanha · ${c.nome}`}
        largura={1112}
        titulo={<Editavel id={`${k}.veiculos.titulo`} campo="Título" padrao={`*${c.veiculos} veículos* em TV, mídia exterior e internet`} />}
      />
      <div style={{ position: 'absolute', left: MARGEM, top: 150, width: LARGURA_UTIL, display: 'flex', gap: vao }}>
        {colunas.map((col) => (
          <div key={col.ms[0].meio} style={{ width: col.largura }}>
            {col.ms.map((m) => (
              <BlocoMeio key={m.meio} m={m} partes={col.partes} />
            ))}
          </div>
        ))}
      </div>
      <Nota style={{ position: 'absolute', left: MARGEM, top: 622, width: LARGURA_UTIL }}>
        Valores: desembolso (94%) de cada veículo nos planos de rateio; quantidades contratadas, sem os bônus. Portais regionais: 20 sites, um a um no plano, somados numa linha.
      </Nota>
      <Assinatura periodo={String(L.ano)} secao={SECAO_CAMPANHA} />
    </Palco>
  )
}

/** As lâminas de cada campanha do ano, na ordem: visão geral e veículos. */
export function slidesDeCampanhas(cs: Campanha[] | undefined): { id: string; tipo: 'visao' | 'veiculos'; titulo: string }[] {
  return (cs ?? []).flatMap((c) => [
    { id: c.id, tipo: 'visao' as const, titulo: c.nome },
    { id: c.id, tipo: 'veiculos' as const, titulo: `${c.nome} · veículos` },
  ])
}
