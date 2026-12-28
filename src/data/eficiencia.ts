/**
 * Custo-benefício dos projetos, com a mesma régua e os mesmos selos do deck
 * "Mídias contratadas 2026" (decisão do usuário em 28/12/2026). O selo é uma
 * leitura de eficiência, não uma indicação de compra.
 *
 * Régua: medianas e referências do snapshot daquele deck (gerado em
 * 28/12/2026, dados até 14/12/2026). O número de um projeto é julgado contra
 * elas, mas não as move.
 *
 * Regras, iguais às do outro deck:
 *   mídia exterior  custo por mil impactos ou por inserção contra a mediana dos
 *                   fornecedores na mesma unidade: até a metade = destaque; o
 *                   dobro ou mais = atenção; no meio = no esperado.
 *   TV e rádio      custo por inserção contra a mediana; sem dado de audiência,
 *                   ficam sempre no esperado.
 *   portais         custo por mil impressões contra a mediana do grupo, mais
 *                   viewability e cliques contra a referência e a entrega contra
 *                   o contratado. Atenção: entrega abaixo de 90%, custo acima de
 *                   3× a mediana ou dois sinais ruins. Destaque: dois sinais bons
 *                   e nenhum ruim.
 *   jornal          sem tiragem para comparar: fica fora da conta. Projeto só de
 *                   jornal comprovado ganha "Entrega comprovada".
 *   projeto         tudo destaque = destaque; alguma atenção sem destaque =
 *                   atenção; o resto, no esperado.
 *   valor medido    as quantidades dos planos contam como medidas em mídia
 *                   exterior, TV e rádio; nos portais, a medição ou o relatório
 *                   de entrega. Com menos de 1/4 do valor medido, o selo é
 *                   "Necessário solicitar métricas"; com menos da metade, não
 *                   pode ser "Bom custo-benefício".
 */
import type { Medida, Projeto } from './projetos'

export const REGUA = {
  origem: 'deck Mídias contratadas 2026',
  dadosAte: '2026-12-14',
  /** custo por mil impactos, mediana dos fornecedores de mídia exterior */
  oohImpactos: 20.813271,
  /** custo por inserção, mediana dos fornecedores de mídia exterior */
  oohInsercao: 2.84899,
  /** custo médio por inserção, mediana dos canais de TV */
  tv: 426.00085,
  /** custo por inserção, mediana das emissoras de rádio */
  radio: 225.6,
  /** custo por mil impressões (mediana), viewability e taxa de clique de referência (AdServer 2025) */
  portais: {
    nacional: { cpm: 28.677633, va: 0.796142, ctr: 0.001598 },
    regional: { cpm: 19.534937, va: 0.205484, ctr: 0.001441 },
  },
} as const

export type Status = 'destaque' | 'regular' | 'atencao'
export type Selo = 'bom' | 'medio' | 'baixo' | 'solicitar' | 'comprovada'

export interface Sinal {
  lado: 'pos' | 'neg'
  texto: string
  /** "pouco visto", "pouco clicado": para a tabela do resumo */
  curto: string
}

export interface LeituraCusto {
  medida: Medida
  /** R$ por inserção ou por mil impactos/impressões */
  custo: number
  mediana: number
  razao: number
  status: Status
  /** "custo por inserção na TV" */
  rotulo: string
  /** "mediana dos canais" */
  referencia: string
  sinais: Sinal[]
}

export interface Eficiencia {
  selo: Selo
  status: Status | null
  leituras: LeituraCusto[]
  /** parte do valor comparável (sem jornal) com quantidade medida */
  cobertura: number
  /** valor comparável: o do projeto menos o jornal */
  base: number
  temJornal: boolean
}

/** R$ 2,22 · R$ 29,52 · R$ 426 · R$ 1.091 (centavos só abaixo de R$ 100). */
export function brlUnidade(v: number): string {
  const casas = v < 100 ? 2 : 0
  return `R$\u00a0${new Intl.NumberFormat('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }).format(v)}`
}
const pct0 = (v: number) => `${Math.round(v * 100)}%`
const pct2 = (v: number) => `${new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v * 100)}%`
const vezes = (r: number) => `${new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(r)}×`

/** "63% abaixo da mediana dos canais" · "na mediana" · "2,6× a mediana". */
export function relacao(r: number, de: string): string {
  if (r < 0.95) return `${pct0(1 - r)} abaixo da ${de}`
  if (r <= 1.05) return `na ${de}`
  return `${vezes(r)} a ${de}`
}

function lerMedida(m: Medida): LeituraCusto | null {
  if (!(m.quantidade > 0) || !(m.valor > 0)) return null
  const sinais: Sinal[] = []
  if (m.meio === 'ooh') {
    const impactos = m.unidade === 'impactos'
    const custo = impactos ? (m.valor / m.quantidade) * 1000 : m.valor / m.quantidade
    const mediana = impactos ? REGUA.oohImpactos : REGUA.oohInsercao
    const razao = custo / mediana
    return {
      medida: m, custo, mediana, razao,
      status: razao <= 0.5 ? 'destaque' : razao >= 2 ? 'atencao' : 'regular',
      rotulo: impactos ? 'custo por mil impactos' : 'custo por inserção',
      referencia: 'mediana dos fornecedores',
      sinais,
    }
  }
  if (m.meio === 'tv' || m.meio === 'radio') {
    const custo = m.valor / m.quantidade
    const mediana = m.meio === 'tv' ? REGUA.tv : REGUA.radio
    const razao = custo / mediana
    // rádio: o outro deck só sinaliza o que passa do dobro da mediana
    if (m.meio === 'radio' && razao > 2) sinais.push({ lado: 'neg', texto: `acima do dobro da mediana das emissoras`, curto: 'caro' })
    return {
      medida: m, custo, mediana, razao, status: 'regular',
      rotulo: m.meio === 'tv' ? 'por inserção na TV' : 'por inserção no rádio',
      referencia: m.meio === 'tv' ? 'mediana dos canais' : 'mediana das emissoras',
      sinais,
    }
  }
  if (m.meio === 'internet') {
    const ref = REGUA.portais[m.grupo ?? 'regional']
    const custo = (m.valor / m.quantidade) * 1000
    const razao = custo / ref.cpm
    let grave = false
    let pos = 0
    let neg = 0
    if (m.contratado && m.quantidade < 0.9 * m.contratado) {
      sinais.push({ lado: 'neg', texto: `entregou ${pct0(m.quantidade / m.contratado)} do contratado`, curto: 'entrega abaixo do contratado' })
      neg++
      grave = true
    }
    if (razao > 2) neg++
    if (razao > 3) grave = true
    if (razao <= 1) pos++
    if (m.quantidade >= 50_000 && m.va != null) {
      if (m.va < 0.6 * ref.va) {
        sinais.push({ lado: 'neg', texto: `viewability de ${pct0(m.va)} (referência ${pct0(ref.va)})`, curto: 'pouco visto' })
        neg++
      } else if (m.va >= ref.va) {
        sinais.push({ lado: 'pos', texto: `viewability de ${pct0(m.va)} (referência ${pct0(ref.va)})`, curto: 'bem visto' })
        pos++
      }
    }
    if (m.quantidade >= 50_000 && m.ctr != null) {
      if (m.ctr < 0.5 * ref.ctr) {
        sinais.push({ lado: 'neg', texto: `cliques em ${pct2(m.ctr)} das exibições (referência ${pct2(ref.ctr)})`, curto: 'pouco clicado' })
        neg++
      } else if (m.ctr >= ref.ctr) {
        sinais.push({ lado: 'pos', texto: `cliques em ${pct2(m.ctr)} das exibições (referência ${pct2(ref.ctr)})`, curto: 'bem clicado' })
        pos++
      }
    }
    return {
      medida: m, custo, mediana: ref.cpm, razao,
      status: grave || neg >= 2 ? 'atencao' : pos >= 2 && !neg ? 'destaque' : 'regular',
      rotulo: 'custo por mil impressões',
      referencia: `mediana dos portais ${m.grupo === 'nacional' ? 'nacionais' : 'regionais'}`,
      sinais,
    }
  }
  return null
}

/** Todos destaque → destaque; alguma atenção sem destaque → atenção; o resto, no esperado. */
function combinar(ss: Status[]): Status | null {
  if (!ss.length) return null
  if (ss.every((s) => s === 'destaque')) return 'destaque'
  if (ss.includes('atencao') && !ss.includes('destaque')) return 'atencao'
  return 'regular'
}

const SELO_DO_STATUS: Record<Status, Selo> = { destaque: 'bom', regular: 'medio', atencao: 'baixo' }

/** Custo-benefício do projeto; null quando o ano não tem essa leitura (2025). */
export function eficiencia(p: Projeto): Eficiencia | null {
  if (!p.medidas) return null
  const jornal = p.itens.filter((i) => i.meio === 'jornal')
  const temJornal = jornal.some((i) => i.valor > 0)
  const valorJornal = jornal.reduce((a, i) => a + i.valor, 0)
  const base = Math.max(p.valor - valorJornal, 0)
  const leituras = p.medidas.map(lerMedida).filter((l): l is LeituraCusto => !!l).sort((a, b) => b.medida.valor - a.medida.valor)
  if (base < 1) {
    // só jornal (e bônus): sem tiragem para comparar
    const comprovado = jornal.filter((i) => i.valor > 0).every((i) => i.situacao === 'comprovado')
    return { selo: comprovado ? 'comprovada' : 'solicitar', status: null, leituras, cobertura: 0, base: 0, temJornal }
  }
  const medido = leituras.reduce((a, l) => a + l.medida.valor, 0)
  const cobertura = Math.min(medido / base, 1)
  let status = combinar(leituras.map((l) => l.status))
  if (!status || cobertura < 0.25) return { selo: 'solicitar', status, leituras, cobertura, base, temJornal }
  if (status === 'destaque' && cobertura < 0.5) status = 'regular'
  return { selo: SELO_DO_STATUS[status], status, leituras, cobertura, base, temJornal }
}

/** Leitura técnica do custo, uma frase (até duas comparações). */
export function textoCusto(e: Eficiencia): string {
  if (!e.leituras.length) return e.temJornal ? 'Jornal fica fora da comparação de custo: não há tiragem para comparar.' : 'Nenhuma quantidade para comparar o custo.'
  const partes = e.leituras.slice(0, 2).map((l) => {
    const valor = brlUnidade(l.custo)
    const base = l.rotulo.startsWith('por ') ? `${valor} ${l.rotulo}` : `${l.rotulo} de ${valor}`
    const extra = l.sinais.map((s) => s.texto)
    return [`${base}, ${relacao(l.razao, l.referencia)} (${brlUnidade(l.mediana)})`, ...extra].join(', ')
  })
  let txt = partes.join('; ')
  if (e.cobertura < 0.5) txt += `; só ${Math.round(e.cobertura * 100) === 50 ? 'metade' : pct0(e.cobertura)} do valor tem quantidade para comparar`
  return `${txt.charAt(0).toUpperCase()}${txt.slice(1)}.`
}

/** "pouco visto e clicado": os sinais ruins de uma leitura, curtos. */
export function sinaisCurtos(l: LeituraCusto): string {
  const ns = l.sinais.filter((s) => s.lado === 'neg').map((s) => s.curto)
  if (ns.includes('pouco visto') && ns.includes('pouco clicado')) return ['pouco visto e clicado', ...ns.filter((n) => n !== 'pouco visto' && n !== 'pouco clicado')].join(', ')
  return ns.join(', ')
}

/** De onde vêm as quantidades usadas no custo. */
export function origemCusto(e: Eficiencia): string {
  const os = [...new Set(e.leituras.map((l) => l.medida.origem))]
  return os.length ? os.join(' e ') : 'sem quantidade'
}
